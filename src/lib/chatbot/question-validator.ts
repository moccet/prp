import { MedicalHistoryState } from './types';

export interface ValidationResult {
  isValid: boolean;
  isDuplicate: boolean;
  reason?: string;
  extractedInfo?: any;
  normalizedAnswer?: string;
}

interface ValidationRule {
  type: 'range' | 'format' | 'minLength' | 'custom';
  min?: number;
  max?: number;
  pattern?: RegExp;
  validator?: (answer: string) => boolean;
}

interface QuestionMetadata {
  id: string;
  expectedAnswerType: 'numeric' | 'yes/no' | 'descriptive' | 'duration' | 'list';
  minLength?: number;
  validationRules?: ValidationRule[];
}

export class QuestionValidator {
  // Define question types that expect specific answer formats
  private readonly questionTypes: Record<string, string> = {
    // Numeric questions
    'severity': 'numeric',
    'pain_scale': 'numeric',
    'rating': 'numeric',
    'score': 'numeric',
    
    // Yes/No questions
    'smoking': 'yes/no',
    'alcohol_use': 'yes/no',
    'allergies_yn': 'yes/no',
    'previous_episodes': 'yes/no',
    'has_fever': 'yes/no',
    'has_allergies': 'yes/no',
    'taking_medications': 'yes/no',
    
    // Duration questions
    'duration': 'duration',
    'onset': 'descriptive', // Changed from 'duration' to 'descriptive'
    'timing': 'duration',
    
    // List questions
    'medications': 'list',
    'supplements': 'list',
    'allergies': 'list',
    'conditions': 'list',
    'associated_symptoms': 'list',
    'other_symptoms': 'list'
  };
  /**
   * Validate and filter user answers to prevent duplicates and ensure appropriateness
   */
  validateAnswer(
    answer: string,
    questionId: string,
    state: MedicalHistoryState
  ): ValidationResult {
    // Normalize the answer for comparison
    const normalizedAnswer = this.normalizeText(answer);
    const questionType = this.questionTypes[questionId] || 'descriptive';
    
    // For numeric questions, handle special cases first
    if (questionType === 'numeric') {
      // Check if it's a valid numeric answer (including fuzzy matching)
      const severity = this.extractSeverityFromAnswer(answer);
      if (severity !== null) {
        // Skip non-informative check for valid numeric answers
        if (severity < 1 || severity > 10) {
          return {
            isValid: false,
            isDuplicate: false,
            reason: 'Please provide a number between 1 and 10'
          };
        }
        // Valid numeric answer - continue with other validations
      }
    }
    
    // Check if answer is too short or non-informative (context-aware)
    if (this.isNonInformativeAnswer(normalizedAnswer, questionId)) {
      return {
        isValid: false,
        isDuplicate: false,
        reason: this.getContextualErrorMessage(questionId, questionType)
      };
    }
    
    // Check for duplicates based on question type
    const duplicateCheck = this.checkForDuplicates(normalizedAnswer, questionId, state);
    if (duplicateCheck.isDuplicate) {
      return duplicateCheck;
    }
    
    // Validate answer appropriateness for question type
    const appropriatenessCheck = this.validateAppropriateness(answer, questionId, state);
    if (!appropriatenessCheck.isValid) {
      return appropriatenessCheck;
    }
    
    // Extract and validate information
    const extractedInfo = this.extractInformation(answer, questionId, state);
    
    return {
      isValid: true,
      isDuplicate: false,
      extractedInfo,
      normalizedAnswer
    };
  }
  
  /**
   * Check if the answer contains duplicate information
   */
  private checkForDuplicates(
    answer: string,
    questionId: string,
    state: MedicalHistoryState
  ): ValidationResult {
    // Check if asking about other symptoms
    if (questionId === 'associated_symptoms' || questionId === 'other_symptoms') {
      const existingSymptoms = this.extractAllMentionedSymptoms(state);
      const newSymptoms = this.extractSymptomsFromAnswer(answer);
      
      // Filter out already mentioned symptoms
      const duplicateSymptoms = newSymptoms.filter(symptom =>
        existingSymptoms.some(existing => 
          this.areSimilarSymptoms(symptom, existing)
        )
      );
      
      if (duplicateSymptoms.length > 0 && duplicateSymptoms.length === newSymptoms.length) {
        return {
          isValid: false,
          isDuplicate: true,
          reason: `You've already mentioned ${duplicateSymptoms.join(', ')}. Are there any other symptoms you haven't told me about?`
        };
      }
    }
    
    // Check for duplicate medications
    if (questionId === 'medications' || questionId === 'supplements') {
      const existingMeds = this.extractAllMentionedMedications(state);
      const newMeds = this.extractMedicationsFromAnswer(answer);
      
      const duplicateMeds = newMeds.filter(med =>
        existingMeds.some(existing => 
          this.areSimilarMedications(med, existing)
        )
      );
      
      if (duplicateMeds.length > 0) {
        return {
          isValid: true, // Still valid but note the duplicate
          isDuplicate: true,
          reason: `I see you've already mentioned ${duplicateMeds.join(', ')}.`,
          extractedInfo: {
            newMedications: newMeds.filter(med => !duplicateMeds.includes(med))
          }
        };
      }
    }
    
    return { isValid: true, isDuplicate: false };
  }
  
  /**
   * Validate if the answer is appropriate for the question type
   */
  private validateAppropriateness(
    answer: string,
    questionId: string,
    state: MedicalHistoryState
  ): ValidationResult {
    // Severity questions should have numeric values (already validated above for numeric type)
    if (questionId === 'severity' || questionId === 'pain_scale') {
      const severity = this.extractSeverityFromAnswer(answer);
      if (severity === null) {
        return {
          isValid: false,
          isDuplicate: false,
          reason: this.getContextualErrorMessage(questionId, 'numeric')
        };
      }
      
      if (severity < 1 || severity > 10) {
        return {
          isValid: false,
          isDuplicate: false,
          reason: 'Please provide a number between 1 and 10'
        };
      }
    }
    
    // Duration questions should have time information
    if (questionId === 'duration') {
      if (!this.containsTimeInformation(answer)) {
        return {
          isValid: false,
          isDuplicate: false,
          reason: 'Please include how long this has been going on (e.g., "3 days", "2 weeks")'
        };
      }
    }
    
    // Onset questions should have descriptive information about how it started
    if (questionId === 'onset') {
      const onsetKeywords = ['sudden', 'gradual', 'slowly', 'quickly', 'overnight', 'woke up with', 'started', 'began'];
      const hasOnsetInfo = onsetKeywords.some(keyword => answer.toLowerCase().includes(keyword));
      if (!hasOnsetInfo && answer.length < 10) {
        return {
          isValid: false,
          isDuplicate: false,
          reason: 'Please describe how it started (e.g., "suddenly", "gradually over a few days")'
        };
      }
    }
    
    // Yes/No questions
    if (this.isYesNoQuestion(questionId)) {
      const normalized = answer.toLowerCase().trim();
      if (!['yes', 'no', 'yeah', 'nope', 'yep', 'y', 'n'].includes(normalized) && 
          normalized.length < 10) {
        return {
          isValid: false,
          isDuplicate: false,
          reason: 'Please answer yes or no, and feel free to provide additional details'
        };
      }
    }
    
    return { isValid: true, isDuplicate: false };
  }
  
  /**
   * Extract relevant information from the answer
   */
  private extractInformation(
    answer: string,
    questionId: string,
    state: MedicalHistoryState
  ): any {
    const info: any = {};
    
    // Extract severity
    if (questionId === 'severity' || answer.includes('/10')) {
      const severityMatch = answer.match(/(\d+)\s*(?:\/\s*10)?/);
      if (severityMatch) {
        info.severity = parseInt(severityMatch[1]);
      }
    }
    
    // Extract duration
    if (questionId === 'duration' || this.containsTimeInformation(answer)) {
      info.duration = this.extractDuration(answer);
    }
    
    // Extract symptoms
    if (this.containsSymptoms(answer)) {
      info.symptoms = this.extractSymptomsFromAnswer(answer);
    }
    
    // Extract medications
    if (this.containsMedications(answer)) {
      info.medications = this.extractMedicationsFromAnswer(answer);
    }
    
    // Extract location
    if (questionId === 'location' || this.containsBodyParts(answer)) {
      info.location = this.extractLocation(answer);
    }
    
    return Object.keys(info).length > 0 ? info : null;
  }
  
  /**
   * Helper methods
   */
  private normalizeText(text: string): string {
    return text.toLowerCase().trim().replace(/[^\w\s]/g, '');
  }
  
  /**
   * Extract severity value from various answer formats
   */
  private extractSeverityFromAnswer(answer: string): number | null {
    const normalized = answer.toLowerCase().trim();
    
    // Direct number
    if (/^\d+$/.test(normalized)) {
      return parseInt(normalized);
    }
    
    // Number with /10
    const withScale = answer.match(/(\d+)\s*(?:\/\s*10)?/);
    if (withScale) {
      return parseInt(withScale[1]);
    }
    
    // Written numbers
    const writtenNumbers: Record<string, number> = {
      'zero': 0, 'one': 1, 'two': 2, 'three': 3, 'four': 4, 
      'five': 5, 'six': 6, 'seven': 7, 'eight': 8, 'nine': 9, 'ten': 10
    };
    
    for (const [word, num] of Object.entries(writtenNumbers)) {
      if (normalized.includes(word)) return num;
    }
    
    // Descriptive severity
    if (/very mild|minimal|barely/.test(normalized)) return 2;
    if (/mild|slight|minor|little|low/.test(normalized)) return 3;
    if (/moderate|medium|average|middle/.test(normalized)) return 5;
    if (/quite|pretty|fairly/.test(normalized) && /bad|severe/.test(normalized)) return 7;
    if (/severe|bad|terrible|awful|high/.test(normalized)) return 8;
    if (/very severe|really bad|extremely/.test(normalized)) return 9;
    if (/worst|unbearable|extreme|excruciating|agony/.test(normalized)) return 10;
    
    return null;
  }
  
  /**
   * Get contextual error message based on question type
   */
  private getContextualErrorMessage(questionId: string, questionType: string): string {
    const errorMessages: Record<string, string> = {
      // Specific question IDs
      'severity': "Please rate your symptoms from 1 to 10 (1 = mild, 10 = severe). You can say a number or describe it (e.g., 'moderate', 'severe')",
      'pain_scale': "Please rate your pain from 1 to 10",
      'duration': "Please specify how long (e.g., '3 days', '2 weeks', 'since yesterday')",
      'onset': "Please describe how this started (e.g., 'suddenly', 'gradually', 'woke up with it')",
      'medications': "Please list your medications or say 'none' if not taking any",
      'supplements': "Please list any supplements or say 'none'",
      'allergies': "Please list any allergies or say 'none'",
      'associated_symptoms': "Please describe any other symptoms or say 'none'",
      
      // Question types (generic fallbacks)
      'type_numeric': "Please provide a number between 1 and 10",
      'type_yes/no': "Please answer yes or no",
      'type_duration': "Please include time information (e.g., days, weeks, hours)",
      'type_list': "Please provide a list or say 'none'",
      'type_descriptive': "Could you provide a bit more detail?",
      
      // Default
      'default': "Could you please provide more information?"
    };
    
    return errorMessages[questionId] || errorMessages[`type_${questionType}`] || errorMessages.default;
  }

  private isNonInformativeAnswer(answer: string, questionId?: string): boolean {
    const questionType = questionId ? this.questionTypes[questionId] : 'descriptive';
    
    // Numeric questions - allow single digits and numeric words
    if (questionType === 'numeric') {
      // Check if it's a valid number (digit or word)
      if (/^\d+$/.test(answer)) return false; // Single digits are fine
      const severity = this.extractSeverityFromAnswer(answer);
      return severity === null; // Non-informative if we can't extract a number
    }
    
    // Yes/No questions - allow short answers
    if (questionType === 'yes/no') {
      const validYesNo = ['yes', 'no', 'y', 'n', 'yeah', 'yep', 'nope', 'yup'];
      return !validYesNo.includes(answer.toLowerCase());
    }
    
    // Duration questions - need time information
    if (questionType === 'duration') {
      return !this.containsTimeInformation(answer) && answer.length < 5;
    }
    
    // List questions - "none" is valid
    if (questionType === 'list' && ['none', 'no', 'nothing'].includes(answer.toLowerCase())) {
      return false;
    }
    
    // Standard checks for descriptive questions
    const nonInformative = ['ok', 'okay', 'sure', 'idk', 'dont know', 'not sure', 'maybe', 'um', 'uh'];
    return answer.length < 3 || nonInformative.includes(answer);
  }
  
  private extractAllMentionedSymptoms(state: MedicalHistoryState): string[] {
    const symptoms: string[] = [];
    
    // From chief complaint
    if (state.chiefComplaint) {
      symptoms.push(...this.extractSymptomsFromAnswer(state.chiefComplaint));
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
      if (key.includes('symptom') && value) {
        symptoms.push(...this.extractSymptomsFromAnswer(value));
      }
    });
    
    return [...new Set(symptoms.map(s => s.toLowerCase()))];
  }
  
  private extractSymptomsFromAnswer(answer: string): string[] {
    const symptomPatterns = [
      'headache', 'nausea', 'dizziness', 'pain', 'ache', 'fever', 'cough',
      'fatigue', 'tired', 'weakness', 'vomiting', 'diarrhea', 'constipation',
      'rash', 'itching', 'swelling', 'numbness', 'tingling', 'shortness of breath',
      'chest pain', 'palpitations', 'anxiety', 'depression', 'insomnia'
    ];
    
    const found: string[] = [];
    const lowerAnswer = answer.toLowerCase();
    
    symptomPatterns.forEach(symptom => {
      if (lowerAnswer.includes(symptom)) {
        found.push(symptom);
      }
    });
    
    return found;
  }
  
  private areSimilarSymptoms(symptom1: string, symptom2: string): boolean {
    const s1 = symptom1.toLowerCase();
    const s2 = symptom2.toLowerCase();
    
    // Exact match
    if (s1 === s2) return true;
    
    // Common variations
    const variations: Record<string, string[]> = {
      'headache': ['head pain', 'migraine', 'head ache'],
      'nausea': ['queasy', 'sick to stomach', 'nauseous'],
      'fatigue': ['tired', 'exhausted', 'worn out'],
      'dizziness': ['dizzy', 'vertigo', 'lightheaded', 'light headed']
    };
    
    for (const [key, values] of Object.entries(variations)) {
      if ((s1.includes(key) || values.some(v => s1.includes(v))) &&
          (s2.includes(key) || values.some(v => s2.includes(v)))) {
        return true;
      }
    }
    
    return false;
  }
  
  private extractAllMentionedMedications(state: MedicalHistoryState): string[] {
    const medications: string[] = [];
    
    if (state.medicalHistory?.medications) {
      medications.push(...state.medicalHistory.medications);
    }
    
    Object.entries(state.answeredQuestions).forEach(([key, value]) => {
      if ((key.includes('medication') || key.includes('supplement')) && value) {
        medications.push(...this.extractMedicationsFromAnswer(value));
      }
    });
    
    return [...new Set(medications.map(m => m.toLowerCase()))];
  }
  
  private extractMedicationsFromAnswer(answer: string): string[] {
    // Simple extraction - in production, use a medical NER model
    const words = answer.split(/\s+/);
    const medications: string[] = [];
    
    words.forEach(word => {
      // Check if it looks like a medication (capitalized, ends in common suffixes)
      if (/^[A-Z]/.test(word) || /(?:in|ol|am|ine|ate)$/.test(word)) {
        medications.push(word);
      }
    });
    
    return medications;
  }
  
  private areSimilarMedications(med1: string, med2: string): boolean {
    return med1.toLowerCase() === med2.toLowerCase();
  }
  
  private containsTimeInformation(answer: string): boolean {
    const timePatterns = [
      /\d+\s*(day|week|month|year|hour|minute)s?/i, // Simple duration like "3 days"
      /\d+\s*(day|week|month|year|hour|minute)s?\s*ago/i,
      /(?:since|for)\s*\d+\s*(day|week|month|year|hour)/i,
      /(?:yesterday|today|this morning|last night)/i,
      /\d+(?:am|pm|AM|PM)/,
      /(?:january|february|march|april|may|june|july|august|september|october|november|december)/i
    ];
    
    return timePatterns.some(pattern => pattern.test(answer));
  }
  
  private extractDuration(answer: string): string {
    // Extract the first time-related phrase
    const match = answer.match(/(\d+\s*(?:day|week|month|year|hour|minute)s?(?:\s*ago)?)/i);
    return match ? match[1] : answer;
  }
  
  private containsSymptoms(answer: string): boolean {
    return this.extractSymptomsFromAnswer(answer).length > 0;
  }
  
  private containsMedications(answer: string): boolean {
    return this.extractMedicationsFromAnswer(answer).length > 0;
  }
  
  private containsBodyParts(answer: string): boolean {
    const bodyParts = [
      'head', 'neck', 'chest', 'back', 'stomach', 'abdomen', 'arm', 'leg',
      'foot', 'hand', 'shoulder', 'knee', 'ankle', 'wrist', 'hip'
    ];
    
    const lowerAnswer = answer.toLowerCase();
    return bodyParts.some(part => lowerAnswer.includes(part));
  }
  
  private extractLocation(answer: string): string {
    // Simple extraction - return the answer for now
    return answer;
  }
  
  private isYesNoQuestion(questionId: string): boolean {
    const yesNoQuestions = [
      'has_fever', 'has_allergies', 'taking_medications', 'previous_episodes'
    ];
    
    return yesNoQuestions.includes(questionId);
  }
  
  /**
   * Check if we should skip a question based on current state
   */
  shouldSkipQuestion(questionId: string, state: MedicalHistoryState): boolean {
    // Skip "other symptoms" if no new symptoms provided in last answer
    if (questionId === 'other_symptoms' || questionId === 'associated_symptoms') {
      const lastAnswer = this.getLastAnswer(state);
      if (lastAnswer) {
        const validation = this.validateAnswer(lastAnswer, questionId, state);
        if (validation.isDuplicate || !validation.extractedInfo?.symptoms?.length) {
          return true;
        }
      }
    }
    
    // Skip medication questions if already answered
    if (questionId === 'medications' && state.medicalHistory?.medications?.length) {
      return true;
    }
    
    // Skip allergy questions if already answered
    if (questionId === 'allergies' && state.medicalHistory?.allergies?.length) {
      return true;
    }
    
    return false;
  }
  
  private getLastAnswer(state: MedicalHistoryState): string | null {
    const answers = Object.values(state.answeredQuestions);
    return answers.length > 0 ? answers[answers.length - 1] : null;
  }
}