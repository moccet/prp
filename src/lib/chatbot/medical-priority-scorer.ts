import { MedicalHistoryState } from './types';
import { medicalPriorities } from './config';

export interface UrgencyScore {
  level: 'emergency' | 'urgent' | 'routine' | 'low';
  score: number; // 0-100
  factors: string[];
  recommendedAction: string;
  timeframe: string;
  shouldFastTrack: boolean;
}

export class MedicalPriorityScorer {
  /**
   * Calculate urgency score based on multiple factors
   */
  calculateUrgency(state: MedicalHistoryState): UrgencyScore {
    let score = 0;
    const factors: string[] = [];
    
    // Factor 1: Severity (max 40 points)
    const severityScore = this.scoreSeverity(state);
    score += severityScore.points;
    if (severityScore.factor) factors.push(severityScore.factor);
    
    // Factor 2: Symptom patterns (max 30 points)
    const symptomScore = this.scoreSymptomPatterns(state);
    score += symptomScore.points;
    if (symptomScore.factor) factors.push(symptomScore.factor);
    
    // Factor 3: Medical history (max 20 points)
    const historyScore = this.scoreMedicalHistory(state);
    score += historyScore.points;
    if (historyScore.factor) factors.push(historyScore.factor);
    
    // Factor 4: Duration and progression (max 10 points)
    const progressionScore = this.scoreProgression(state);
    score += progressionScore.points;
    if (progressionScore.factor) factors.push(progressionScore.factor);
    
    // Determine urgency level
    const urgencyLevel = this.determineUrgencyLevel(score, state);
    
    return {
      level: urgencyLevel.level,
      score,
      factors,
      recommendedAction: urgencyLevel.action,
      timeframe: urgencyLevel.timeframe,
      shouldFastTrack: urgencyLevel.shouldFastTrack
    };
  }
  
  /**
   * Score based on severity
   */
  private scoreSeverity(state: MedicalHistoryState): { points: number; factor?: string } {
    if (!state.severity) return { points: 0 };
    
    const severity = typeof state.severity === 'string' 
      ? parseInt(state.severity) 
      : state.severity;
    
    if (severity >= medicalPriorities.severityThresholds.emergency) {
      return { 
        points: 40, 
        factor: `Severity ${severity}/10 - Emergency level` 
      };
    } else if (severity >= medicalPriorities.severityThresholds.urgent) {
      return { 
        points: 30, 
        factor: `Severity ${severity}/10 - Urgent level` 
      };
    } else if (severity >= medicalPriorities.severityThresholds.routine) {
      return { 
        points: 15, 
        factor: `Severity ${severity}/10 - Moderate level` 
      };
    }
    
    return { points: 5 };
  }
  
  /**
   * Score based on symptom patterns
   */
  private scoreSymptomPatterns(state: MedicalHistoryState): { points: number; factor?: string } {
    let points = 0;
    const factors: string[] = [];
    
    // Check for red flag symptoms
    const redFlagSymptoms = [
      'chest pain', 'difficulty breathing', 'severe headache', 
      'confusion', 'loss of consciousness', 'weakness'
    ];
    
    const allSymptoms = this.extractAllSymptoms(state);
    
    const hasRedFlags = allSymptoms.some(symptom => 
      redFlagSymptoms.some(flag => symptom.toLowerCase().includes(flag))
    );
    
    if (hasRedFlags) {
      points += 25;
      factors.push('Red flag symptoms present');
    }
    
    // Check for symptom clustering
    if (allSymptoms.length >= 3) {
      const isNeurological = this.hasNeurologicalCluster(allSymptoms);
      const isCardiovascular = this.hasCardiovascularCluster(allSymptoms);
      
      if (isNeurological) {
        points += 15;
        factors.push('Neurological symptom cluster');
      }
      if (isCardiovascular) {
        points += 20;
        factors.push('Cardiovascular symptom cluster');
      }
    }
    
    // Multiple system involvement
    if (allSymptoms.length >= 5) {
      points += 10;
      factors.push('Multiple symptoms affecting different systems');
    }
    
    return { 
      points: Math.min(points, 30), 
      factor: factors.join(', ') || undefined 
    };
  }
  
  /**
   * Score based on medical history
   */
  private scoreMedicalHistory(state: MedicalHistoryState): { points: number; factor?: string } {
    let points = 0;
    const factors: string[] = [];
    
    // High-risk conditions
    const highRiskConditions = [
      'clot', 'thrombosis', 'heart', 'cardiac', 'diabetes', 
      'cancer', 'immunocompromised'
    ];
    
    if (state.medicalHistory?.conditions) {
      const hasHighRisk = state.medicalHistory.conditions.some(condition =>
        highRiskConditions.some(risk => 
          condition.toLowerCase().includes(risk)
        )
      );
      
      if (hasHighRisk) {
        points += 15;
        factors.push('High-risk medical history');
      }
    }
    
    // Multiple medications (polypharmacy risk)
    if (state.medicalHistory?.medications && state.medicalHistory.medications.length >= 5) {
      points += 5;
      factors.push('Multiple medications');
    }
    
    // Recent surgery or hospitalization
    if (state.answeredQuestions.hospitalizations?.toLowerCase().includes('recent') ||
        state.answeredQuestions.hospitalizations?.toLowerCase().includes('week')) {
      points += 10;
      factors.push('Recent hospitalization');
    }
    
    return { 
      points: Math.min(points, 20), 
      factor: factors.join(', ') || undefined 
    };
  }
  
  /**
   * Score based on duration and progression
   */
  private scoreProgression(state: MedicalHistoryState): { points: number; factor?: string } {
    let points = 0;
    const factors: string[] = [];
    
    // Sudden onset
    if (state.answeredQuestions.onset?.toLowerCase().includes('sudden')) {
      points += 5;
      factors.push('Sudden onset');
    }
    
    // Rapid progression
    if (state.answeredQuestions.progression?.toLowerCase().includes('worse') ||
        state.answeredQuestions.progression?.toLowerCase().includes('rapidly')) {
      points += 5;
      factors.push('Symptoms worsening');
    }
    
    // Very recent onset (within 24 hours)
    if (state.duration && state.severity) {
      const isRecent = this.isRecentOnset(state.duration);
      const severity = typeof state.severity === 'string' ? parseInt(state.severity) : state.severity;
      if (isRecent && severity >= 7) {
        points += 5;
        factors.push('Recent onset with high severity');
      }
    }
    
    return { 
      points: Math.min(points, 10), 
      factor: factors.join(', ') || undefined 
    };
  }
  
  /**
   * Extract all symptoms from state
   */
  private extractAllSymptoms(state: MedicalHistoryState): string[] {
    const symptoms: string[] = [];
    
    if (state.chiefComplaint) symptoms.push(state.chiefComplaint);
    if (state.associatedSymptoms) symptoms.push(...state.associatedSymptoms);
    if (state.symptomStack) {
      symptoms.push(...state.symptomStack.map(s => s.symptom));
    }
    
    // Extract from answers
    Object.values(state.answeredQuestions).forEach(answer => {
      if (answer && typeof answer === 'string' && answer.length > 10) {
        // Simple symptom extraction
        const symptomKeywords = [
          'pain', 'ache', 'nausea', 'dizziness', 'fever', 
          'cough', 'breathless', 'tired', 'weak'
        ];
        symptomKeywords.forEach(keyword => {
          if (answer.toLowerCase().includes(keyword)) {
            symptoms.push(keyword);
          }
        });
      }
    });
    
    return [...new Set(symptoms)];
  }
  
  /**
   * Check for neurological cluster
   */
  private hasNeurologicalCluster(symptoms: string[]): boolean {
    const neurologicalKeywords = ['headache', 'dizz', 'nausea', 'confusion', 'vision'];
    const matches = symptoms.filter(s => 
      neurologicalKeywords.some(keyword => s.toLowerCase().includes(keyword))
    );
    return matches.length >= 2;
  }
  
  /**
   * Check for cardiovascular cluster
   */
  private hasCardiovascularCluster(symptoms: string[]): boolean {
    const cardiovascularKeywords = ['chest', 'breath', 'palpitation', 'heart'];
    const matches = symptoms.filter(s => 
      cardiovascularKeywords.some(keyword => s.toLowerCase().includes(keyword))
    );
    return matches.length >= 2;
  }
  
  /**
   * Check if onset is recent
   */
  private isRecentOnset(duration: string): boolean {
    const lower = duration.toLowerCase();
    return lower.includes('hour') || 
           lower.includes('today') || 
           lower.includes('morning') ||
           lower.includes('sudden');
  }
  
  /**
   * Determine urgency level based on score
   */
  private determineUrgencyLevel(
    score: number, 
    state: MedicalHistoryState
  ): {
    level: 'emergency' | 'urgent' | 'routine' | 'low';
    action: string;
    timeframe: string;
    shouldFastTrack: boolean;
  } {
    // Override for critical symptoms
    if (state.phase === 'red_flag_detected') {
      return {
        level: 'emergency',
        action: 'Immediate medical attention required',
        timeframe: 'Immediately',
        shouldFastTrack: true
      };
    }
    
    if (score >= 80) {
      return {
        level: 'emergency',
        action: 'Seek emergency care immediately',
        timeframe: 'Within the hour',
        shouldFastTrack: true
      };
    } else if (score >= 60) {
      return {
        level: 'urgent',
        action: 'Book urgent appointment or visit urgent care',
        timeframe: 'Within 24 hours',
        shouldFastTrack: true
      };
    } else if (score >= 40) {
      return {
        level: 'routine',
        action: 'Schedule appointment with healthcare provider',
        timeframe: 'Within 1-2 weeks',
        shouldFastTrack: false
      };
    } else {
      return {
        level: 'low',
        action: 'Monitor symptoms and book routine appointment if needed',
        timeframe: 'As convenient',
        shouldFastTrack: false
      };
    }
  }
  
  /**
   * Get routing configuration based on urgency
   */
  getRoutingConfig(urgency: UrgencyScore): {
    skipSections: string[];
    prioritySections: string[];
    maxQuestions: number;
  } {
    switch (urgency.level) {
      case 'emergency':
        return {
          skipSections: ['FH', 'SH', 'ICE'],
          prioritySections: ['HPC', 'PMH', 'DH'],
          maxQuestions: 8
        };
      
      case 'urgent':
        return {
          skipSections: ['FH', 'SH'],
          prioritySections: ['HPC', 'PMH', 'DH', 'ALLERGIES'],
          maxQuestions: 12
        };
      
      case 'routine':
        return {
          skipSections: [],
          prioritySections: ['HPC', 'PMH'],
          maxQuestions: 20
        };
      
      default:
        return {
          skipSections: [],
          prioritySections: ['HPC'],
          maxQuestions: 25
        };
    }
  }
}