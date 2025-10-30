import { MedicalHistoryState } from './types';

export interface CompletenessScore {
  overall: number; // 0-1 score
  bySection: Record<string, number>;
  criticalGaps: string[];
  canTransition: boolean;
  transitionType: 'full' | 'partial' | 'emergency' | 'insufficient';
  missingCritical: string[];
  recommendation: string;
}

export class CompletenessScorer {
  // Define critical information needed for each condition type
  private readonly criticalFields: Record<string, string[]> = {
    pain: ['location', 'severity', 'duration', 'character'],
    emergency: ['severity', 'duration', 'red_flags'],
    general: ['chief_complaint', 'duration', 'severity', 'associated_symptoms'],
    chronic: ['duration', 'frequency', 'triggers', 'impact'],
    acute: ['onset', 'severity', 'progression']
  };
  
  // Define section weights based on importance
  private readonly sectionWeights: Record<string, number> = {
    PC: 1.0,      // Presenting complaint - highest weight
    HPC: 0.9,     // History of presenting complaint
    PMH: 0.6,     // Past medical history
    DH: 0.5,      // Drug history
    FH: 0.4,      // Family history
    SH: 0.4,      // Social history
    ALLERGIES: 0.7, // Allergies - important for safety
    SR: 0.5,      // Systems review
    ICE: 0.3      // Ideas, concerns, expectations
  };
  
  /**
   * Calculate comprehensive completeness score
   */
  calculateCompleteness(state: MedicalHistoryState): CompletenessScore {
    const sectionScores = this.calculateSectionScores(state);
    const overallScore = this.calculateOverallScore(sectionScores);
    const criticalGaps = this.identifyCriticalGaps(state);
    const missingCritical = this.identifyMissingCritical(state);
    
    // Determine transition readiness
    const transitionAnalysis = this.analyzeTransitionReadiness(
      state,
      overallScore,
      criticalGaps,
      missingCritical
    );
    
    return {
      overall: overallScore,
      bySection: sectionScores,
      criticalGaps,
      canTransition: transitionAnalysis.canTransition,
      transitionType: transitionAnalysis.type,
      missingCritical,
      recommendation: transitionAnalysis.recommendation
    };
  }
  
  /**
   * Calculate scores for each section
   */
  private calculateSectionScores(state: MedicalHistoryState): Record<string, number> {
    const scores: Record<string, number> = {};
    
    // Presenting Complaint
    scores.PC = state.chiefComplaint ? 1.0 : 0.0;
    
    // History of Presenting Complaint
    scores.HPC = this.calculateHPCScore(state);
    
    // Past Medical History
    scores.PMH = this.calculatePMHScore(state);
    
    // Drug History
    scores.DH = this.calculateDHScore(state);
    
    // Family History
    scores.FH = state.familyHistory ? 1.0 : 0.0;
    
    // Social History
    scores.SH = this.calculateSHScore(state);
    
    // Allergies
    scores.ALLERGIES = state.medicalHistory?.allergies ? 1.0 : 0.0;
    
    // Systems Review
    scores.SR = this.calculateSRScore(state);
    
    // ICE
    scores.ICE = this.calculateICEScore(state);
    
    return scores;
  }
  
  /**
   * Calculate HPC completeness
   */
  private calculateHPCScore(state: MedicalHistoryState): number {
    const hpcFields = ['duration', 'onset', 'character', 'severity', 'timing', 
                       'aggravating', 'relieving', 'associated'];
    
    let completed = 0;
    let total = hpcFields.length;
    
    // Check answered questions
    hpcFields.forEach(field => {
      if (state.answeredQuestions[field]) {
        completed++;
      }
    });
    
    // Additional credit for severity
    if (state.severity) completed += 0.5;
    if (state.duration) completed += 0.5;
    
    return Math.min(completed / total, 1.0);
  }
  
  /**
   * Calculate PMH completeness
   */
  private calculatePMHScore(state: MedicalHistoryState): number {
    let score = 0;
    
    if (state.medicalHistory?.conditions?.length) score += 0.4;
    if (state.medicalHistory?.surgeries?.length) score += 0.3;
    if (state.answeredQuestions.hospitalizations) score += 0.3;
    
    return score;
  }
  
  /**
   * Calculate Drug History score
   */
  private calculateDHScore(state: MedicalHistoryState): number {
    let score = 0;
    
    if (state.medicalHistory?.medications?.length) score += 0.6;
    if (state.answeredQuestions.supplements) score += 0.4;
    
    return score;
  }
  
  /**
   * Calculate Social History score
   */
  private calculateSHScore(state: MedicalHistoryState): number {
    let score = 0;
    
    if (state.smokingHistory) score += 0.25;
    if (state.alcoholHistory) score += 0.25;
    if (state.occupation) score += 0.25;
    if (state.answeredQuestions.exercise) score += 0.25;
    
    return score;
  }
  
  /**
   * Calculate Systems Review score
   */
  private calculateSRScore(state: MedicalHistoryState): number {
    // Basic check - improve this based on actual systems reviewed
    return state.answeredQuestions.systems_review ? 0.7 : 0.0;
  }
  
  /**
   * Calculate ICE score
   */
  private calculateICEScore(state: MedicalHistoryState): number {
    let score = 0;
    
    if (state.answeredQuestions.ideas) score += 0.33;
    if (state.answeredQuestions.concerns) score += 0.34;
    if (state.answeredQuestions.expectations) score += 0.33;
    
    return score;
  }
  
  /**
   * Calculate weighted overall score
   */
  private calculateOverallScore(sectionScores: Record<string, number>): number {
    let weightedSum = 0;
    let totalWeight = 0;
    
    Object.entries(sectionScores).forEach(([section, score]) => {
      const weight = this.sectionWeights[section] || 0.5;
      weightedSum += score * weight;
      totalWeight += weight;
    });
    
    return totalWeight > 0 ? weightedSum / totalWeight : 0;
  }
  
  /**
   * Identify critical missing information
   */
  private identifyCriticalGaps(state: MedicalHistoryState): string[] {
    const gaps: string[] = [];
    
    // Always need chief complaint
    if (!state.chiefComplaint) {
      gaps.push('Chief complaint not identified');
    }
    
    // For high severity, need urgent info
    if (state.severity) {
      const severity = typeof state.severity === 'string' ? parseInt(state.severity) : state.severity;
      if (severity >= 8) {
        if (!state.duration) gaps.push('Duration of severe symptoms unknown');
        if (!state.answeredQuestions.progression) gaps.push('Symptom progression not assessed');
        if (!state.answeredQuestions.red_flags) gaps.push('Red flags not checked');
      }
    }
    
    // For pain complaints
    if (state.chiefComplaint?.toLowerCase().includes('pain')) {
      if (!state.answeredQuestions.location) gaps.push('Pain location not specified');
      if (!state.answeredQuestions.character) gaps.push('Pain character not described');
    }
    
    // Medication safety
    if (state.medicalHistory?.medications?.length && !state.medicalHistory?.allergies) {
      gaps.push('Allergies not checked despite medications');
    }
    
    return gaps;
  }
  
  /**
   * Identify missing critical fields for the condition
   */
  private identifyMissingCritical(state: MedicalHistoryState): string[] {
    const conditionType = this.determineConditionType(state);
    const requiredFields = this.criticalFields[conditionType] || this.criticalFields.general;
    
    const missing: string[] = [];
    
    requiredFields.forEach(field => {
      if (!state.answeredQuestions[field] && !this.hasFieldInfo(state, field)) {
        missing.push(field);
      }
    });
    
    return missing;
  }
  
  /**
   * Determine the type of condition based on complaint
   */
  private determineConditionType(state: MedicalHistoryState): string {
    const complaint = state.chiefComplaint?.toLowerCase() || '';
    
    if (complaint.includes('pain')) return 'pain';
    if (state.severity) {
      const severity = typeof state.severity === 'string' ? parseInt(state.severity) : state.severity;
      if (severity >= 9) return 'emergency';
    }
    if (state.duration && this.isDurationChronic(state.duration)) return 'chronic';
    if (state.answeredQuestions.onset?.includes('sudden')) return 'acute';
    
    return 'general';
  }
  
  /**
   * Check if we have information for a field
   */
  private hasFieldInfo(state: MedicalHistoryState, field: string): boolean {
    switch (field) {
      case 'severity':
        return !!state.severity;
      case 'duration':
        return !!state.duration;
      case 'location':
        return !!state.answeredQuestions.location || 
               !!state.answeredQuestions.site;
      case 'red_flags':
        return !!state.answeredQuestions.red_flags ||
               (state.symptomStack?.some(s => s.priority === 'critical') ?? false);
      default:
        return !!state.answeredQuestions[field];
    }
  }
  
  /**
   * Determine if duration indicates chronic condition
   */
  private isDurationChronic(duration: string): boolean {
    const lower = duration.toLowerCase();
    return lower.includes('month') || lower.includes('year') || 
           lower.includes('chronic') || lower.includes('long');
  }
  
  /**
   * Analyze readiness to transition to recommendations
   */
  private analyzeTransitionReadiness(
    state: MedicalHistoryState,
    overallScore: number,
    criticalGaps: string[],
    missingCritical: string[]
  ): {
    canTransition: boolean;
    type: 'full' | 'partial' | 'emergency' | 'insufficient';
    recommendation: string;
  } {
    // Calculate minimum questions answered
    const answeredCount = Object.keys(state.answeredQuestions || {}).length;
    const MIN_QUESTIONS_FOR_BASIC = 10; // At least 10 questions before any recommendations
    const MIN_QUESTIONS_FOR_FULL = 15; // At least 15 for comprehensive
    
    // Check if we have critical safety information
    const hasAllergies = state.answeredQuestions?.['dh_allergies'] || state.medicalHistory?.allergies !== undefined;
    const hasMedications = state.answeredQuestions?.['dh_current_medications'] || state.medicalHistory?.medications !== undefined;
    const hasPMH = state.answeredQuestions?.['pmh_conditions'] || state.medicalHistory?.conditions !== undefined;
    
    // Emergency transition - only for TRUE emergencies with safety info
    if (state.severity && state.chiefComplaint && state.duration) {
      const severity = typeof state.severity === 'string' ? parseInt(state.severity) : state.severity;
      if (severity >= 9 && answeredCount >= MIN_QUESTIONS_FOR_BASIC && hasAllergies && hasMedications) {
        return {
          canTransition: true,
          type: 'emergency',
          recommendation: 'Emergency assessment with safety information obtained'
        };
      }
    }
    
    // Full transition - comprehensive history
    if (overallScore >= 0.8 && criticalGaps.length === 0 && answeredCount >= MIN_QUESTIONS_FOR_FULL) {
      return {
        canTransition: true,
        type: 'full',
        recommendation: 'Comprehensive history obtained - ready for full recommendations'
      };
    }
    
    // Partial transition - enough info for basic recommendations
    if (overallScore >= 0.6 && missingCritical.length <= 2 && answeredCount >= MIN_QUESTIONS_FOR_BASIC && 
        hasAllergies && hasMedications && hasPMH) {
      return {
        canTransition: true,
        type: 'partial',
        recommendation: 'Sufficient information for initial recommendations - some gaps remain'
      };
    }
    
    // Check if user seems done despite gaps - but still enforce minimums
    if (state.completedSections && state.completedSections.length >= 4 && overallScore >= 0.5 && 
        answeredCount >= MIN_QUESTIONS_FOR_BASIC && hasAllergies && hasMedications) {
      return {
        canTransition: true,
        type: 'partial',
        recommendation: 'User appears ready to conclude - provide recommendations with caveats'
      };
    }
    
    // Insufficient information
    return {
      canTransition: false,
      type: 'insufficient',
      recommendation: `Need more information: ${missingCritical.slice(0, 3).join(', ')}`
    };
  }
  
  /**
   * Get a human-readable summary of completeness
   */
  getSummary(score: CompletenessScore): string {
    const percentage = Math.round(score.overall * 100);
    let summary = `History ${percentage}% complete. `;
    
    if (score.canTransition) {
      switch (score.transitionType) {
        case 'emergency':
          summary += 'Urgent symptoms identified - immediate recommendations available.';
          break;
        case 'full':
          summary += 'Comprehensive history obtained.';
          break;
        case 'partial':
          summary += 'Sufficient information for recommendations.';
          break;
      }
    } else {
      summary += `Still need: ${score.missingCritical.slice(0, 2).join(', ')}.`;
    }
    
    return summary;
  }
  
  /**
   * Check if we should offer to conclude the history
   */
  shouldOfferConclusion(state: MedicalHistoryState, score: CompletenessScore): boolean {
    // High severity - offer early conclusion
    if (state.severity && score.overall >= 0.5) {
      const severity = typeof state.severity === 'string' ? parseInt(state.severity) : state.severity;
      if (severity >= 8) {
        return true;
      }
    }
    
    // Good completeness
    if (score.overall >= 0.7) {
      return true;
    }
    
    // User fatigue - many questions answered
    if (Object.keys(state.answeredQuestions).length >= 15) {
      return true;
    }
    
    // Critical sections complete
    if (score.bySection.PC === 1.0 && score.bySection.HPC >= 0.7) {
      return true;
    }
    
    return false;
  }
}