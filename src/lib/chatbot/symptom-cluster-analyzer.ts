import { MedicalHistoryState, TrackedSymptom } from './types';

export interface SymptomCluster {
  id: string;
  name: string;
  symptoms: string[];
  possibleConditions: string[];
  priorityQuestions: string[];
  urgencyLevel: 'low' | 'medium' | 'high' | 'critical';
  specialConsiderations?: string[];
}

export interface ClusterAnalysis {
  identifiedClusters: SymptomCluster[];
  primaryCluster: SymptomCluster | null;
  urgencyLevel: 'low' | 'medium' | 'high' | 'critical';
  focusAreas: string[];
  suggestedQuestions: string[];
  riskFactors: string[];
}

export class SymptomClusterAnalyzer {
  // Define common symptom clusters
  private readonly clusters: SymptomCluster[] = [
    {
      id: 'neurological',
      name: 'Neurological Pattern',
      symptoms: ['headache', 'dizziness', 'nausea', 'confusion', 'vision changes', 
                 'numbness', 'tingling', 'weakness', 'balance problems'],
      possibleConditions: ['migraine', 'tension headache', 'vertigo', 'stroke', 
                           'brain tumor', 'meningitis'],
      priorityQuestions: ['vision_changes', 'confusion_level', 'weakness_location', 
                          'speech_difficulty', 'worst_headache_ever'],
      urgencyLevel: 'high',
      specialConsiderations: ['Previous clot history increases stroke risk']
    },
    {
      id: 'cardiovascular',
      name: 'Cardiovascular Pattern',
      symptoms: ['chest pain', 'breathlessness', 'palpitations', 'dizziness', 
                 'fatigue', 'swelling', 'jaw pain', 'arm pain'],
      possibleConditions: ['heart attack', 'angina', 'heart failure', 'arrhythmia', 
                           'pulmonary embolism'],
      priorityQuestions: ['chest_pain_character', 'exertion_related', 'radiation', 
                          'associated_sweating', 'previous_heart_problems'],
      urgencyLevel: 'critical'
    },
    {
      id: 'respiratory',
      name: 'Respiratory Pattern',
      symptoms: ['cough', 'breathlessness', 'chest pain', 'wheezing', 'fever', 
                 'sputum', 'hemoptysis'],
      possibleConditions: ['pneumonia', 'asthma', 'COPD', 'pulmonary embolism', 
                           'lung cancer'],
      priorityQuestions: ['cough_duration', 'sputum_color', 'blood_in_sputum', 
                          'night_sweats', 'weight_loss'],
      urgencyLevel: 'medium'
    },
    {
      id: 'gastrointestinal',
      name: 'Gastrointestinal Pattern',
      symptoms: ['nausea', 'vomiting', 'diarrhea', 'constipation', 'abdominal pain', 
                 'bloating', 'blood in stool', 'weight loss'],
      possibleConditions: ['gastroenteritis', 'IBS', 'IBD', 'peptic ulcer', 
                           'bowel obstruction', 'cancer'],
      priorityQuestions: ['pain_location', 'blood_presence', 'weight_loss_amount', 
                          'bowel_changes', 'food_triggers'],
      urgencyLevel: 'medium'
    },
    {
      id: 'infectious',
      name: 'Infectious Pattern',
      symptoms: ['fever', 'chills', 'fatigue', 'muscle aches', 'headache', 
                 'sore throat', 'cough', 'rash'],
      possibleConditions: ['viral infection', 'bacterial infection', 'COVID-19', 
                           'influenza', 'sepsis'],
      priorityQuestions: ['fever_height', 'exposure_history', 'travel_history', 
                          'vaccination_status', 'immunocompromised'],
      urgencyLevel: 'medium'
    },
    {
      id: 'musculoskeletal',
      name: 'Musculoskeletal Pattern',
      symptoms: ['joint pain', 'muscle pain', 'stiffness', 'swelling', 'weakness', 
                 'limited movement', 'back pain'],
      possibleConditions: ['arthritis', 'fibromyalgia', 'muscle strain', 'fracture', 
                           'disc herniation'],
      priorityQuestions: ['injury_history', 'pain_pattern', 'morning_stiffness', 
                          'joint_swelling', 'movement_limitation'],
      urgencyLevel: 'low'
    },
    {
      id: 'psychological',
      name: 'Psychological Pattern',
      symptoms: ['anxiety', 'depression', 'insomnia', 'fatigue', 'concentration problems', 
                 'panic', 'mood changes'],
      possibleConditions: ['anxiety disorder', 'depression', 'panic disorder', 
                           'bipolar disorder', 'PTSD'],
      priorityQuestions: ['mood_timeline', 'triggers', 'suicidal_thoughts', 
                          'functional_impact', 'previous_episodes'],
      urgencyLevel: 'medium',
      specialConsiderations: ['Screen for suicide risk']
    },
    {
      id: 'migraine_specific',
      name: 'Migraine Pattern',
      symptoms: ['headache', 'nausea', 'light sensitivity', 'sound sensitivity', 
                 'visual aura', 'vomiting'],
      possibleConditions: ['migraine with aura', 'migraine without aura', 
                           'hemiplegic migraine', 'vestibular migraine'],
      priorityQuestions: ['aura_presence', 'trigger_identification', 'frequency', 
                          'medication_response', 'family_history'],
      urgencyLevel: 'medium'
    },
    {
      id: 'vascular_emergency',
      name: 'Vascular Emergency Pattern',
      symptoms: ['sudden severe headache', 'confusion', 'vision loss', 'weakness', 
                 'speech difficulty', 'balance problems', 'chest pain'],
      possibleConditions: ['stroke', 'TIA', 'subarachnoid hemorrhage', 'aortic dissection'],
      priorityQuestions: ['symptom_onset_time', 'progression_speed', 'consciousness_level', 
                          'blood_pressure', 'previous_clot'],
      urgencyLevel: 'critical',
      specialConsiderations: ['Time-critical - needs immediate evaluation']
    }
  ];
  
  /**
   * Analyze symptoms to identify clusters
   */
  analyzeSymptoms(state: MedicalHistoryState): ClusterAnalysis {
    const allSymptoms = this.extractAllSymptoms(state);
    const identifiedClusters = this.identifyClusters(allSymptoms, state);
    const primaryCluster = this.selectPrimaryCluster(identifiedClusters, state);
    const urgencyLevel = this.calculateUrgencyLevel(identifiedClusters, state);
    const riskFactors = this.identifyRiskFactors(state, identifiedClusters);
    
    return {
      identifiedClusters,
      primaryCluster,
      urgencyLevel,
      focusAreas: this.determineFocusAreas(identifiedClusters, state),
      suggestedQuestions: this.generateSuggestedQuestions(primaryCluster, state),
      riskFactors
    };
  }
  
  /**
   * Extract all symptoms from various sources
   */
  private extractAllSymptoms(state: MedicalHistoryState): string[] {
    const symptoms: string[] = [];
    
    // From chief complaint
    if (state.chiefComplaint) {
      symptoms.push(...this.extractSymptomsFromText(state.chiefComplaint));
    }
    
    // From associated symptoms
    if (state.associatedSymptoms) {
      symptoms.push(...state.associatedSymptoms);
    }
    
    // From symptom stack
    if (state.symptomStack) {
      symptoms.push(...state.symptomStack.map(s => s.symptom));
    }
    
    // From answered questions
    Object.entries(state.answeredQuestions).forEach(([key, value]) => {
      if (value && typeof value === 'string') {
        symptoms.push(...this.extractSymptomsFromText(value));
      }
    });
    
    // Normalize and deduplicate
    return [...new Set(symptoms.map(s => s.toLowerCase()))];
  }
  
  /**
   * Extract symptoms from text
   */
  private extractSymptomsFromText(text: string): string[] {
    const symptoms: string[] = [];
    const lowerText = text.toLowerCase();
    
    // Check against all known symptoms in clusters
    this.clusters.forEach(cluster => {
      cluster.symptoms.forEach(symptom => {
        if (lowerText.includes(symptom)) {
          symptoms.push(symptom);
        }
      });
    });
    
    return symptoms;
  }
  
  /**
   * Identify which clusters match the symptoms
   */
  private identifyClusters(symptoms: string[], state: MedicalHistoryState): SymptomCluster[] {
    const matches: Array<{cluster: SymptomCluster; score: number}> = [];
    
    this.clusters.forEach(cluster => {
      const matchingSymptoms = symptoms.filter(s => 
        cluster.symptoms.includes(s)
      );
      
      if (matchingSymptoms.length > 0) {
        // Calculate match score
        const score = this.calculateClusterScore(
          cluster,
          matchingSymptoms,
          symptoms.length,
          state
        );
        
        if (score > 0.3) { // Threshold for relevance
          matches.push({ cluster, score });
        }
      }
    });
    
    // Sort by score and return clusters
    return matches
      .sort((a, b) => b.score - a.score)
      .map(m => m.cluster);
  }
  
  /**
   * Calculate how well a cluster matches
   */
  private calculateClusterScore(
    cluster: SymptomCluster,
    matchingSymptoms: string[],
    totalSymptoms: number,
    state: MedicalHistoryState
  ): number {
    let score = matchingSymptoms.length / cluster.symptoms.length;
    
    // Boost score for severity
    if (state.severity) {
      const severity = typeof state.severity === 'string' ? parseInt(state.severity) : state.severity;
      if (severity >= 8) {
        if (cluster.urgencyLevel === 'critical' || cluster.urgencyLevel === 'high') {
          score *= 1.5;
        }
      }
    }
    
    // Boost for specific patterns
    if (cluster.id === 'neurological' && state.medicalHistory?.conditions?.includes('clot')) {
      score *= 1.3; // History of clot increases neurological concern
    }
    
    // Boost for symptom combinations
    if (cluster.id === 'neurological' && 
        matchingSymptoms.includes('headache') && 
        matchingSymptoms.includes('nausea') && 
        matchingSymptoms.includes('dizziness')) {
      score *= 1.4; // Classic triad
    }
    
    return Math.min(score, 1.0);
  }
  
  /**
   * Select the most relevant cluster
   */
  private selectPrimaryCluster(
    clusters: SymptomCluster[],
    state: MedicalHistoryState
  ): SymptomCluster | null {
    if (clusters.length === 0) return null;
    
    // Prioritize critical clusters
    const criticalCluster = clusters.find(c => c.urgencyLevel === 'critical');
    if (criticalCluster && state.severity) {
      const severity = typeof state.severity === 'string' ? parseInt(state.severity) : state.severity;
      if (severity >= 7) {
        return criticalCluster;
      }
    }
    
    // Return highest urgency cluster
    const urgencyOrder = ['critical', 'high', 'medium', 'low'];
    for (const urgency of urgencyOrder) {
      const cluster = clusters.find(c => c.urgencyLevel === urgency);
      if (cluster) return cluster;
    }
    
    return clusters[0];
  }
  
  /**
   * Calculate overall urgency level
   */
  private calculateUrgencyLevel(
    clusters: SymptomCluster[],
    state: MedicalHistoryState
  ): 'low' | 'medium' | 'high' | 'critical' {
    // Check for critical clusters
    if (clusters.some(c => c.urgencyLevel === 'critical')) {
      return 'critical';
    }
    
    // High severity automatically increases urgency
    if (state.severity) {
      const severity = typeof state.severity === 'string' ? parseInt(state.severity) : state.severity;
      if (severity >= 9) {
        return 'critical';
      }
      if (severity >= 7) {
        return 'high';
      }
    }
    
    // Check cluster urgency levels
    if (clusters.some(c => c.urgencyLevel === 'high')) {
      return 'high';
    }
    
    if (clusters.some(c => c.urgencyLevel === 'medium')) {
      return 'medium';
    }
    
    return 'low';
  }
  
  /**
   * Identify risk factors based on history and clusters
   */
  private identifyRiskFactors(
    state: MedicalHistoryState,
    clusters: SymptomCluster[]
  ): string[] {
    const riskFactors: string[] = [];
    
    // Medical history risks
    if (state.medicalHistory?.conditions?.includes('clot') || 
        state.medicalHistory?.conditions?.includes('thrombosis')) {
      riskFactors.push('Previous clot/thrombosis - increased vascular risk');
    }
    
    // Age-related risks (if we had age)
    // Medication risks
    if (state.medicalHistory?.medications?.some(m => 
        m.toLowerCase().includes('warfarin') || 
        m.toLowerCase().includes('aspirin'))) {
      riskFactors.push('On anticoagulation - bleeding risk');
    }
    
    // Cluster-specific risks
    if (clusters.some(c => c.id === 'neurological') && state.severity) {
      const severity = typeof state.severity === 'string' ? parseInt(state.severity) : state.severity;
      if (severity >= 8) {
        riskFactors.push('Severe neurological symptoms - needs urgent evaluation');
      }
    }
    
    if (clusters.some(c => c.id === 'cardiovascular')) {
      riskFactors.push('Cardiovascular symptoms - time-critical');
    }
    
    // Social history risks
    if (state.smokingHistory === 'current') {
      riskFactors.push('Current smoker - increased cardiovascular/respiratory risk');
    }
    
    return riskFactors;
  }
  
  /**
   * Determine which areas to focus on
   */
  private determineFocusAreas(
    clusters: SymptomCluster[],
    state: MedicalHistoryState
  ): string[] {
    const areas: string[] = [];
    
    clusters.slice(0, 2).forEach(cluster => { // Top 2 clusters
      switch (cluster.id) {
        case 'neurological':
          areas.push('Neurological assessment', 'Cognitive function');
          break;
        case 'cardiovascular':
          areas.push('Cardiac evaluation', 'Vascular assessment');
          break;
        case 'respiratory':
          areas.push('Respiratory function', 'Oxygen saturation');
          break;
        case 'gastrointestinal':
          areas.push('Abdominal examination', 'Nutritional status');
          break;
        case 'psychological':
          areas.push('Mental health screening', 'Risk assessment');
          break;
      }
    });
    
    // Add based on severity
    if (state.severity) {
      const severity = typeof state.severity === 'string' ? parseInt(state.severity) : state.severity;
      if (severity >= 8) {
        areas.push('Urgent symptom management');
      }
    }
    
    return [...new Set(areas)];
  }
  
  /**
   * Generate questions based on identified clusters
   */
  private generateSuggestedQuestions(
    primaryCluster: SymptomCluster | null,
    state: MedicalHistoryState
  ): string[] {
    if (!primaryCluster) {
      return this.getGeneralQuestions(state);
    }
    
    const questions: string[] = [];
    
    // Add cluster-specific priority questions
    primaryCluster.priorityQuestions.forEach(qId => {
      if (!state.answeredQuestions[qId]) {
        questions.push(this.getQuestionText(qId, primaryCluster));
      }
    });
    
    // Add urgency-based questions
    if (primaryCluster.urgencyLevel === 'critical') {
      questions.unshift('When exactly did these symptoms start?');
      questions.unshift('Are the symptoms getting worse?');
    }
    
    return questions.slice(0, 5); // Limit to 5 questions
  }
  
  /**
   * Get general questions when no specific cluster identified
   */
  private getGeneralQuestions(state: MedicalHistoryState): string[] {
    const questions: string[] = [];
    
    if (!state.duration) questions.push('How long have you been experiencing these symptoms?');
    if (!state.severity) questions.push('On a scale of 1-10, how severe are your symptoms?');
    if (!state.answeredQuestions.progression) questions.push('Are your symptoms getting better, worse, or staying the same?');
    
    return questions;
  }
  
  /**
   * Convert question ID to actual question text
   */
  private getQuestionText(questionId: string, cluster: SymptomCluster): string {
    const questionMap: Record<string, string> = {
      // Neurological
      'vision_changes': 'Have you noticed any changes in your vision?',
      'confusion_level': 'Have you experienced any confusion or difficulty thinking clearly?',
      'weakness_location': 'Do you have weakness anywhere? Which side of your body?',
      'speech_difficulty': 'Any difficulty speaking or slurred speech?',
      'worst_headache_ever': 'Is this the worst headache you\'ve ever experienced?',
      
      // Cardiovascular
      'chest_pain_character': 'Can you describe your chest pain? (crushing, sharp, burning)',
      'exertion_related': 'Does the pain come on with physical activity?',
      'radiation': 'Does the pain spread to your arm, jaw, or back?',
      'associated_sweating': 'Have you been sweating or feeling clammy?',
      'previous_heart_problems': 'Do you have any history of heart problems?',
      
      // Respiratory
      'cough_duration': 'How long have you had this cough?',
      'sputum_color': 'Are you coughing up anything? What color is it?',
      'blood_in_sputum': 'Have you noticed any blood when you cough?',
      'night_sweats': 'Have you been experiencing night sweats?',
      'weight_loss': 'Have you lost weight without trying?',
      
      // General
      'symptom_onset_time': 'What time did your symptoms start today?',
      'progression_speed': 'How quickly did your symptoms develop?',
      'consciousness_level': 'Have you felt faint or lost consciousness?'
    };
    
    return questionMap[questionId] || `Tell me more about your ${questionId.replace(/_/g, ' ')}`;
  }
  
  /**
   * Get recommended question flow for a cluster
   */
  getClusterQuestionFlow(clusterId: string): string[] {
    const cluster = this.clusters.find(c => c.id === clusterId);
    if (!cluster) return [];
    
    return cluster.priorityQuestions.map(qId => this.getQuestionText(qId, cluster));
  }
  
  /**
   * Check if symptoms suggest immediate medical attention
   */
  requiresImmediateAttention(analysis: ClusterAnalysis): boolean {
    return analysis.urgencyLevel === 'critical' ||
           analysis.riskFactors.some(rf => rf.includes('urgent')) ||
           analysis.identifiedClusters.some(c => 
             c.id === 'vascular_emergency' || 
             c.id === 'cardiovascular'
           );
  }
}