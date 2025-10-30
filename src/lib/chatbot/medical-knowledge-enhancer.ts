import { getRAGManager } from '@/lib/rag/rag-manager';
import { DifferentialDiagnosis } from '@/components/ai-doctor/DifferentialDiagnosisModal';
import { ClinicalSuggestion } from '@/components/ai-doctor/ClinicalSuggestionsPanel';

export interface MedicalInsights {
  differentialDiagnoses: DifferentialDiagnosis[];
  clinicalSuggestions: ClinicalSuggestion[];
  primarySymptoms: string[];
  urgencyLevel: 'emergency' | 'urgent' | 'routine' | 'elective';
}

export class MedicalKnowledgeEnhancer {
  private ragManager: any;

  constructor() {
    this.ragManager = getRAGManager();
  }

  /**
   * Extract symptoms from user message and conversation history
   */
  extractSymptoms(message: string, conversationHistory: string[]): string[] {
    const symptoms: Set<string> = new Set();
    
    // Common symptom keywords
    const symptomKeywords = [
      'pain', 'ache', 'fever', 'cough', 'fatigue', 'tired', 'nausea', 'vomiting',
      'dizziness', 'headache', 'chest', 'shortness of breath', 'swelling', 'rash',
      'itching', 'burning', 'numbness', 'tingling', 'weakness', 'confusion',
      'diarrhea', 'constipation', 'bleeding', 'discharge', 'lump', 'mass',
      'weight loss', 'weight gain', 'appetite', 'thirst', 'urination',
      'palpitations', 'anxiety', 'depression', 'insomnia', 'tremor'
    ];

    // Extract from current message
    const messageLower = message.toLowerCase();
    symptomKeywords.forEach(keyword => {
      if (messageLower.includes(keyword)) {
        symptoms.add(keyword);
      }
    });

    // Extract from conversation history
    conversationHistory.forEach(msg => {
      const msgLower = msg.toLowerCase();
      symptomKeywords.forEach(keyword => {
        if (msgLower.includes(keyword)) {
          symptoms.add(keyword);
        }
      });
    });

    return Array.from(symptoms);
  }

  /**
   * Generate differential diagnoses based on symptoms and RAG knowledge
   */
  async generateDifferentialDiagnoses(
    symptoms: string[],
    patientContext: string
  ): Promise<DifferentialDiagnosis[]> {
    try {
      // Query RAG for conditions matching symptoms
      const query = `conditions with symptoms: ${symptoms.join(', ')} ${patientContext}`;
      const relevantDocs = await this.ragManager.query(query, { 
        category: 'conditions',
        topK: 10 
      });

      // Process and rank conditions
      const diagnoses: DifferentialDiagnosis[] = [];
      const conditionMap = new Map<string, any>();

      relevantDocs.forEach((doc: any) => {
        const condition = doc.metadata?.name || doc.metadata?.title;
        if (condition && !conditionMap.has(condition)) {
          conditionMap.set(condition, doc);
        }
      });

      // Convert to differential diagnoses format
      Array.from(conditionMap.entries()).forEach(([condition, doc], index) => {
        const likelihood = index < 2 ? 'high' : index < 5 ? 'moderate' : 'low';
        
        diagnoses.push({
          condition,
          likelihood: likelihood as 'high' | 'moderate' | 'low',
          description: doc.metadata?.description || doc.content?.substring(0, 200) || '',
          distinguishingFeatures: this.extractDistinguishingFeatures(doc),
          redFlags: this.extractRedFlags(doc),
          examinations: this.extractExaminations(doc),
          investigations: this.extractInvestigations(doc)
        });
      });

      return diagnoses.slice(0, 6); // Return top 6 diagnoses
    } catch (error) {
      console.error('Error generating differential diagnoses:', error);
      return this.getFallbackDifferentialDiagnoses(symptoms);
    }
  }

  /**
   * Generate clinical suggestions for examinations and investigations
   */
  async generateClinicalSuggestions(
    symptoms: string[],
    differentialDiagnoses: DifferentialDiagnosis[]
  ): Promise<ClinicalSuggestion[]> {
    const suggestions: ClinicalSuggestion[] = [];

    // Physical Examination suggestions
    const examinations = new Set<string>();
    differentialDiagnoses.forEach(dx => {
      dx.examinations?.forEach(exam => examinations.add(exam));
    });

    if (examinations.size > 0) {
      suggestions.push({
        category: 'examination',
        items: Array.from(examinations).slice(0, 5).map(exam => ({
          name: exam,
          description: this.getExaminationDescription(exam),
          priority: this.getExaminationPriority(exam, symptoms) as 'essential' | 'recommended' | 'optional',
          reasoning: this.getExaminationReasoning(exam, symptoms)
        }))
      });
    }

    // Laboratory Test suggestions
    const labTests = this.suggestLaboratoryTests(symptoms, differentialDiagnoses);
    if (labTests.length > 0) {
      suggestions.push({
        category: 'laboratory',
        items: labTests
      });
    }

    // Imaging suggestions
    const imagingTests = this.suggestImagingStudies(symptoms, differentialDiagnoses);
    if (imagingTests.length > 0) {
      suggestions.push({
        category: 'imaging',
        items: imagingTests
      });
    }

    // Specialist referral suggestions
    const specialists = this.suggestSpecialistReferrals(symptoms, differentialDiagnoses);
    if (specialists.length > 0) {
      suggestions.push({
        category: 'specialist',
        items: specialists
      });
    }

    return suggestions;
  }

  /**
   * Determine urgency level based on symptoms and red flags
   */
  determineUrgencyLevel(symptoms: string[], redFlags: string[]): 'emergency' | 'urgent' | 'routine' | 'elective' {
    // Emergency keywords
    const emergencyKeywords = [
      'chest pain', 'difficulty breathing', 'unconscious', 'severe bleeding',
      'stroke', 'heart attack', 'anaphylaxis', 'seizure'
    ];

    // Check for emergency conditions
    const hasEmergency = emergencyKeywords.some(keyword => 
      symptoms.some(s => s.toLowerCase().includes(keyword)) ||
      redFlags.some(rf => rf.toLowerCase().includes(keyword))
    );

    if (hasEmergency) return 'emergency';

    // Urgent keywords
    const urgentKeywords = [
      'severe pain', 'high fever', 'persistent vomiting', 'dehydration',
      'sudden onset', 'rapidly worsening'
    ];

    const hasUrgent = urgentKeywords.some(keyword => 
      symptoms.some(s => s.toLowerCase().includes(keyword))
    );

    if (hasUrgent) return 'urgent';

    // Check if symptoms are chronic or acute
    const chronicKeywords = ['chronic', 'long-term', 'months', 'years'];
    const hasChronic = chronicKeywords.some(keyword => 
      symptoms.some(s => s.toLowerCase().includes(keyword))
    );

    return hasChronic ? 'elective' : 'routine';
  }

  // Helper methods
  private extractDistinguishingFeatures(doc: any): string[] {
    const features: string[] = [];
    const content = doc.content || '';
    
    // Extract from metadata if available
    if (doc.metadata?.distinguishingFeatures) {
      return doc.metadata.distinguishingFeatures;
    }

    // Extract from content using patterns
    const featurePatterns = [
      /characteristic(?:s)?\s*:?\s*([^.]+)/i,
      /typical(?:ly)?\s*presents?\s*with\s*([^.]+)/i,
      /distinguish(?:ing)?\s*features?\s*:?\s*([^.]+)/i
    ];

    featurePatterns.forEach(pattern => {
      const match = content.match(pattern);
      if (match && match[1]) {
        features.push(match[1].trim());
      }
    });

    return features.length > 0 ? features : ['Specific clinical presentation varies'];
  }

  private extractRedFlags(doc: any): string[] {
    const redFlags: string[] = [];
    const content = doc.content || '';

    // Extract from metadata if available
    if (doc.metadata?.redFlags) {
      return doc.metadata.redFlags;
    }

    // Common red flag patterns
    const redFlagPatterns = [
      /red flags?\s*:?\s*([^.]+)/i,
      /warning signs?\s*:?\s*([^.]+)/i,
      /seek immediate\s*(?:medical)?\s*(?:attention|care)\s*if\s*([^.]+)/i,
      /emergency\s*(?:symptoms?)?\s*:?\s*([^.]+)/i
    ];

    redFlagPatterns.forEach(pattern => {
      const match = content.match(pattern);
      if (match && match[1]) {
        redFlags.push(match[1].trim());
      }
    });

    return redFlags;
  }

  private extractExaminations(doc: any): string[] {
    if (doc.metadata?.physicalExamination) {
      return doc.metadata.physicalExamination;
    }

    // Default examinations based on condition category
    const category = doc.metadata?.category || '';
    switch (category) {
      case 'cardiovascular':
        return ['Blood pressure measurement', 'Heart auscultation', 'Peripheral pulse examination'];
      case 'respiratory':
        return ['Chest auscultation', 'Respiratory rate assessment', 'Oxygen saturation'];
      case 'gastrointestinal':
        return ['Abdominal palpation', 'Bowel sounds auscultation', 'Liver and spleen examination'];
      case 'neurological':
        return ['Neurological examination', 'Reflexes testing', 'Coordination assessment'];
      default:
        return ['General physical examination', 'Vital signs assessment'];
    }
  }

  private extractInvestigations(doc: any): string[] {
    if (doc.metadata?.investigations) {
      const inv = doc.metadata.investigations;
      return [
        ...(inv.laboratory || []),
        ...(inv.imaging || []),
        ...(inv.other || [])
      ];
    }

    // Extract from diagnostic tests if available
    if (doc.metadata?.diagnosticTests) {
      return doc.metadata.diagnosticTests;
    }

    return ['Complete blood count', 'Basic metabolic panel'];
  }

  private getExaminationDescription(exam: string): string {
    const descriptions: Record<string, string> = {
      'Blood pressure measurement': 'Assessment of systolic and diastolic blood pressure',
      'Heart auscultation': 'Listening to heart sounds for murmurs, rhythm abnormalities',
      'Chest auscultation': 'Listening to lung sounds for wheezes, crackles, or diminished breath sounds',
      'Abdominal palpation': 'Feeling the abdomen for tenderness, masses, or organ enlargement',
      'Neurological examination': 'Comprehensive assessment of nervous system function',
      'General physical examination': 'Overall assessment of physical health and vital signs'
    };

    return descriptions[exam] || 'Clinical examination to assess relevant body systems';
  }

  private getExaminationPriority(exam: string, symptoms: string[]): string {
    // Essential examinations for certain symptoms
    if (symptoms.includes('chest') && exam.includes('Heart')) return 'essential';
    if (symptoms.includes('breathing') && exam.includes('Chest')) return 'essential';
    if (symptoms.includes('abdominal') && exam.includes('Abdominal')) return 'essential';
    
    // General examinations are recommended
    if (exam.includes('General') || exam.includes('Vital')) return 'recommended';
    
    return 'optional';
  }

  private getExaminationReasoning(exam: string, symptoms: string[]): string {
    const symptomsStr = symptoms.join(', ');
    return `Based on reported symptoms (${symptomsStr}), this examination helps identify physical signs that can narrow the differential diagnosis and guide further investigation.`;
  }

  private suggestLaboratoryTests(symptoms: string[], diagnoses: DifferentialDiagnosis[]): any[] {
    const tests: any[] = [];
    const suggestedTests = new Set<string>();

    // Basic tests for most conditions
    suggestedTests.add('Complete Blood Count (CBC)');
    suggestedTests.add('Basic Metabolic Panel');

    // Symptom-specific tests
    if (symptoms.some(s => s.includes('fever'))) {
      suggestedTests.add('C-Reactive Protein (CRP)');
      suggestedTests.add('Blood Culture');
    }

    if (symptoms.some(s => s.includes('chest') || s.includes('heart'))) {
      suggestedTests.add('Troponin');
      suggestedTests.add('ECG');
      suggestedTests.add('D-Dimer');
    }

    if (symptoms.some(s => s.includes('fatigue') || s.includes('tired'))) {
      suggestedTests.add('Thyroid Function Tests');
      suggestedTests.add('Vitamin B12 Level');
      suggestedTests.add('Iron Studies');
    }

    // Convert to items format
    Array.from(suggestedTests).slice(0, 5).forEach(test => {
      tests.push({
        name: test,
        description: this.getTestDescription(test),
        priority: this.getTestPriority(test) as 'essential' | 'recommended' | 'optional',
        reasoning: `Helps evaluate potential underlying causes and rule out serious conditions`
      });
    });

    return tests;
  }

  private suggestImagingStudies(symptoms: string[], diagnoses: DifferentialDiagnosis[]): any[] {
    const imaging: any[] = [];
    const suggestedImaging = new Set<string>();

    // Symptom-specific imaging
    if (symptoms.some(s => s.includes('chest'))) {
      suggestedImaging.add('Chest X-ray');
      suggestedImaging.add('CT Chest (if indicated)');
    }

    if (symptoms.some(s => s.includes('headache'))) {
      suggestedImaging.add('Head CT or MRI');
    }

    if (symptoms.some(s => s.includes('abdominal'))) {
      suggestedImaging.add('Abdominal Ultrasound');
      suggestedImaging.add('CT Abdomen (if indicated)');
    }

    // Convert to items format
    Array.from(suggestedImaging).slice(0, 3).forEach(study => {
      imaging.push({
        name: study,
        description: this.getImagingDescription(study),
        priority: study.includes('if indicated') ? 'optional' : 'recommended' as 'essential' | 'recommended' | 'optional',
        reasoning: `Provides visualization of internal structures to identify abnormalities`
      });
    });

    return imaging;
  }

  private suggestSpecialistReferrals(symptoms: string[], diagnoses: DifferentialDiagnosis[]): any[] {
    const specialists: any[] = [];
    const suggestedSpecialists = new Set<string>();

    // Map symptoms to specialists
    const symptomSpecialistMap: Record<string, string> = {
      'chest': 'Cardiologist',
      'heart': 'Cardiologist',
      'breathing': 'Pulmonologist',
      'cough': 'Pulmonologist',
      'abdominal': 'Gastroenterologist',
      'headache': 'Neurologist',
      'dizziness': 'Neurologist',
      'joint': 'Rheumatologist',
      'skin': 'Dermatologist',
      'anxiety': 'Psychiatrist',
      'depression': 'Psychiatrist'
    };

    symptoms.forEach(symptom => {
      Object.entries(symptomSpecialistMap).forEach(([key, specialist]) => {
        if (symptom.includes(key)) {
          suggestedSpecialists.add(specialist);
        }
      });
    });

    // Convert to items format
    Array.from(suggestedSpecialists).slice(0, 3).forEach(specialist => {
      specialists.push({
        name: specialist,
        description: this.getSpecialistDescription(specialist),
        priority: 'optional' as 'essential' | 'recommended' | 'optional',
        reasoning: `Specialized evaluation may be needed for complex or persistent symptoms`
      });
    });

    return specialists;
  }

  private getTestDescription(test: string): string {
    const descriptions: Record<string, string> = {
      'Complete Blood Count (CBC)': 'Evaluates red cells, white cells, and platelets',
      'Basic Metabolic Panel': 'Checks kidney function, glucose, and electrolytes',
      'C-Reactive Protein (CRP)': 'Inflammatory marker that rises with infection or inflammation',
      'Blood Culture': 'Identifies bacteria in the bloodstream',
      'Troponin': 'Cardiac enzyme that rises with heart muscle damage',
      'ECG': 'Records electrical activity of the heart',
      'D-Dimer': 'Helps rule out blood clots',
      'Thyroid Function Tests': 'Evaluates thyroid hormone levels',
      'Vitamin B12 Level': 'Checks for B12 deficiency',
      'Iron Studies': 'Evaluates iron levels and storage'
    };

    return descriptions[test] || 'Laboratory test to evaluate specific body functions';
  }

  private getTestPriority(test: string): string {
    const essentialTests = ['Complete Blood Count (CBC)', 'Basic Metabolic Panel', 'ECG', 'Troponin'];
    return essentialTests.includes(test) ? 'essential' : 'recommended';
  }

  private getImagingDescription(study: string): string {
    const descriptions: Record<string, string> = {
      'Chest X-ray': 'Basic imaging of lungs, heart, and chest structures',
      'CT Chest (if indicated)': 'Detailed cross-sectional imaging of chest organs',
      'Head CT or MRI': 'Brain imaging to evaluate structural abnormalities',
      'Abdominal Ultrasound': 'Non-invasive imaging of abdominal organs',
      'CT Abdomen (if indicated)': 'Detailed imaging of abdominal and pelvic organs'
    };

    return descriptions[study] || 'Medical imaging to visualize internal structures';
  }

  private getSpecialistDescription(specialist: string): string {
    const descriptions: Record<string, string> = {
      'Cardiologist': 'Heart and cardiovascular system specialist',
      'Pulmonologist': 'Lung and respiratory system specialist',
      'Gastroenterologist': 'Digestive system specialist',
      'Neurologist': 'Brain and nervous system specialist',
      'Rheumatologist': 'Joint, muscle, and autoimmune disease specialist',
      'Dermatologist': 'Skin condition specialist',
      'Psychiatrist': 'Mental health specialist'
    };

    return descriptions[specialist] || 'Medical specialist for specific conditions';
  }

  private getFallbackDifferentialDiagnoses(symptoms: string[]): DifferentialDiagnosis[] {
    // Provide generic differential diagnoses based on common symptom patterns
    const genericDiagnoses: DifferentialDiagnosis[] = [
      {
        condition: 'Viral Infection',
        likelihood: 'high',
        description: 'Common viral infections can cause a variety of symptoms including fever, fatigue, and body aches',
        distinguishingFeatures: ['Gradual onset', 'Associated with upper respiratory symptoms', 'Self-limiting course'],
        redFlags: ['Persistent high fever', 'Difficulty breathing', 'Severe dehydration'],
        examinations: ['Temperature measurement', 'Throat examination', 'Lymph node palpation'],
        investigations: ['Complete blood count', 'Viral panel if severe']
      },
      {
        condition: 'Stress/Anxiety Related',
        likelihood: 'moderate',
        description: 'Physical symptoms can manifest from psychological stress and anxiety',
        distinguishingFeatures: ['Symptoms worsen with stress', 'Associated with life stressors', 'Variable symptom pattern'],
        examinations: ['Mental health assessment', 'Physical examination to rule out organic causes'],
        investigations: ['Basic blood tests to rule out medical causes']
      },
      {
        condition: 'Requires Further Evaluation',
        likelihood: 'low',
        description: 'Symptoms may indicate various conditions that require professional medical assessment',
        distinguishingFeatures: ['Non-specific presentation', 'Multiple possible causes'],
        redFlags: ['Any concerning or worsening symptoms'],
        examinations: ['Comprehensive physical examination'],
        investigations: ['Guided by clinical findings']
      }
    ];

    return genericDiagnoses;
  }

  /**
   * Main method to enhance medical response with insights
   */
  async enhanceMedicalResponse(
    message: string,
    conversationHistory: string[],
    aiResponse: string
  ): Promise<MedicalInsights> {
    // Extract symptoms
    const symptoms = this.extractSymptoms(message, conversationHistory);
    
    // Generate differential diagnoses
    const differentialDiagnoses = await this.generateDifferentialDiagnoses(symptoms, message);
    
    // Generate clinical suggestions
    const clinicalSuggestions = await this.generateClinicalSuggestions(symptoms, differentialDiagnoses);
    
    // Determine urgency
    const allRedFlags = differentialDiagnoses.flatMap(d => d.redFlags || []);
    const urgencyLevel = this.determineUrgencyLevel(symptoms, allRedFlags);

    return {
      differentialDiagnoses,
      clinicalSuggestions,
      primarySymptoms: symptoms,
      urgencyLevel
    };
  }
}

// Export singleton instance
export const medicalKnowledgeEnhancer = new MedicalKnowledgeEnhancer();