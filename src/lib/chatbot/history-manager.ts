import { 
  MedicalHistoryState, 
  HistoryQuestion, 
  HistoryTemplate,
  ConversationPhase,
  ChatMessage 
} from './types';
import { RedFlagDetector } from './red-flags';

export class HistoryTakingManager {
  private templates: Map<string, HistoryTemplate> = new Map();
  private acknowledgments = [
    "I understand. ",
    "Thank you for sharing that. ",
    "I see. ",
    "Got it. ",
    "Okay, thank you. ",
    "I appreciate you telling me that. ",
    "Thank you for that information. ",
    "That's helpful to know. "
  ];

  constructor() {
    this.loadTemplates();
  }

  /**
   * Initialize a new history-taking session
   */
  initializeHistory(chiefComplaint?: string): MedicalHistoryState {
    const templateId = this.selectTemplate(chiefComplaint);
    const template = this.templates.get(templateId);
    
    return {
      phase: 'history_taking',
      answeredQuestions: {},
      remainingQuestions: template ? template.questions.map(q => q.id) : this.getDefaultQuestions(),
      chiefComplaint,
      completedCategories: [],
      currentQuestionId: template?.questions[0]?.id
    };
  }

  /**
   * Process user's answer and determine next question
   */
  async processAnswer(
    message: string, 
    state: MedicalHistoryState
  ): Promise<{
    acknowledgment: string;
    nextQuestion: string | null;
    updatedState: MedicalHistoryState;
    isComplete: boolean;
  }> {
    // Check for red flags in the answer
    const redFlags = RedFlagDetector.detect(message);
    if (redFlags.length > 0 && redFlags[0].severity === 'critical') {
      return {
        acknowledgment: '',
        nextQuestion: RedFlagDetector.generateResponse(redFlags),
        updatedState: {
          ...state,
          phase: 'red_flag_detected'
        },
        isComplete: true
      };
    }

    // Store the answer
    if (state.currentQuestionId) {
      state.answeredQuestions[state.currentQuestionId] = message;
      
      // Remove the answered question from remaining questions
      state.remainingQuestions = state.remainingQuestions.filter(q => q !== state.currentQuestionId);
      
      // Extract information from answer
      const question = this.getQuestionById(state.currentQuestionId);
      if (question?.extractInfo) {
        const extracted = question.extractInfo(message);
        state = { ...state, ...extracted };
      }
      
      // Special handling for chief complaint
      if (state.currentQuestionId === 'chief_complaint' && !state.chiefComplaint) {
        state.chiefComplaint = message;
      }
    }

    // Generate acknowledgment
    const acknowledgment = this.generateAcknowledgment(message, state);

    // Determine next question
    const nextQuestionResult = this.getNextQuestion(state);
    
    if (!nextQuestionResult.questionText) {
      // History taking complete
      return {
        acknowledgment,
        nextQuestion: null,
        updatedState: {
          ...state,
          phase: 'analysis',
          remainingQuestions: []
        },
        isComplete: true
      };
    }

    return {
      acknowledgment,
      nextQuestion: nextQuestionResult.questionText,
      updatedState: {
        ...state,
        currentQuestionId: nextQuestionResult.questionId,
        // remaining questions already updated above
      },
      isComplete: false
    };
  }

  /**
   * Get the next question based on current state
   */
  private getNextQuestion(state: MedicalHistoryState): {
    questionId?: string;
    questionText?: string;
  } {
    // Find next unanswered question
    for (const questionId of state.remainingQuestions) {
      const question = this.getQuestionById(questionId);
      if (!question) continue;

      // Check if question should be skipped
      if (question.skipIf && question.skipIf(state)) {
        continue;
      }

      return {
        questionId: question.id,
        questionText: question.question
      };
    }

    return {};
  }

  /**
   * Generate contextual acknowledgment
   */
  private generateAcknowledgment(answer: string, state: MedicalHistoryState): string {
    const randomAck = this.acknowledgments[Math.floor(Math.random() * this.acknowledgments.length)];
    
    // Add contextual response based on severity or keywords
    if (answer.toLowerCase().includes('severe') || answer.toLowerCase().includes('worse')) {
      return randomAck + "That sounds concerning. ";
    }
    
    if (answer.toLowerCase().includes('better') || answer.toLowerCase().includes('improving')) {
      return randomAck + "It's good to hear there's some improvement. ";
    }

    return randomAck;
  }

  /**
   * Select appropriate template based on chief complaint
   */
  private selectTemplate(chiefComplaint?: string): string {
    if (!chiefComplaint) return 'general';

    // Simple keyword matching for now
    const complaint = chiefComplaint.toLowerCase();
    
    if (complaint.includes('pain')) return 'pain';
    if (complaint.includes('skin') || complaint.includes('rash')) return 'skin';
    if (complaint.includes('weight')) return 'weight';
    if (complaint.includes('tired') || complaint.includes('fatigue')) return 'fatigue';
    
    return 'general';
  }

  /**
   * Get question by ID
   */
  private getQuestionById(questionId: string): HistoryQuestion | undefined {
    for (const template of this.templates.values()) {
      const question = template.questions.find(q => q.id === questionId);
      if (question) return question;
    }
    return undefined;
  }
  
  /**
   * Public method to get question by ID
   */
  public getQuestion(questionId: string): HistoryQuestion | undefined {
    return this.getQuestionById(questionId);
  }

  /**
   * Get default question IDs
   */
  private getDefaultQuestions(): string[] {
    const generalTemplate = this.templates.get('general');
    return generalTemplate ? generalTemplate.questions.map(q => q.id) : [];
  }

  /**
   * Generate history summary
   */
  generateSummary(state: MedicalHistoryState): string {
    const parts = [];
    
    if (state.chiefComplaint) {
      parts.push(`Chief Complaint: ${state.chiefComplaint}`);
    }
    
    if (state.duration) {
      parts.push(`Duration: ${state.duration}`);
    }
    
    if (state.severity) {
      parts.push(`Severity: ${state.severity}`);
    }
    
    if (state.associatedSymptoms && state.associatedSymptoms.length > 0) {
      parts.push(`Associated Symptoms: ${state.associatedSymptoms.join(', ')}`);
    }
    
    if (state.medicalHistory) {
      if (state.medicalHistory.conditions?.length) {
        parts.push(`Medical History: ${state.medicalHistory.conditions.join(', ')}`);
      }
      if (state.medicalHistory.medications?.length) {
        parts.push(`Current Medications: ${state.medicalHistory.medications.join(', ')}`);
      }
      if (state.medicalHistory.allergies?.length) {
        parts.push(`Allergies: ${state.medicalHistory.allergies.join(', ')}`);
      }
    }
    
    return parts.join('\n');
  }

  /**
   * Load question templates
   */
  private loadTemplates() {
    // General template
    const generalTemplate: HistoryTemplate = {
      id: 'general',
      name: 'General Medical History',
      description: 'Standard medical history intake',
      questions: [
        {
          id: 'chief_complaint',
          category: 'chief_complaint',
          question: 'What brings you in today? What symptoms are you experiencing?',
          acknowledgments: ['I understand you\'re experiencing', 'Thank you for sharing']
        },
        {
          id: 'duration',
          category: 'onset',
          question: 'How long have you been experiencing these symptoms?',
          extractInfo: (answer) => ({ duration: answer })
        },
        {
          id: 'onset',
          category: 'onset',
          question: 'Did the symptoms start suddenly or gradually?'
        },
        {
          id: 'severity',
          category: 'severity',
          question: 'On a scale of 1-10, how would you rate your discomfort? (1 being minimal, 10 being severe)',
          extractInfo: (answer) => ({ severity: answer })
        },
        {
          id: 'timing',
          category: 'timing',
          question: 'Is there a particular time of day when symptoms are worse? Or any activities that make it better or worse?'
        },
        {
          id: 'associated',
          category: 'associated',
          question: 'Are you experiencing any other symptoms along with this?',
          extractInfo: (answer) => {
            const symptoms = answer.split(/[,;]/).map(s => s.trim()).filter(s => s.length > 0);
            return { associatedSymptoms: symptoms };
          }
        },
        {
          id: 'medical_history',
          category: 'past_medical',
          question: 'Do you have any ongoing medical conditions or past medical problems I should know about?',
          extractInfo: (answer) => {
            const conditions = answer.split(/[,;]/).map(s => s.trim()).filter(s => s.length > 0);
            return { 
              medicalHistory: { 
                ...{}, 
                conditions 
              } 
            };
          }
        },
        {
          id: 'medications',
          category: 'medications',
          question: 'Are you currently taking any medications, supplements, or vitamins?',
          extractInfo: (answer) => {
            const medications = answer.split(/[,;]/).map(s => s.trim()).filter(s => s.length > 0);
            return { 
              medicalHistory: { 
                ...{}, 
                medications 
              } 
            };
          }
        },
        {
          id: 'allergies',
          category: 'allergies',
          question: 'Do you have any allergies to medications, foods, or other substances?',
          extractInfo: (answer) => {
            const allergies = answer.split(/[,;]/).map(s => s.trim()).filter(s => s.length > 0);
            return { 
              medicalHistory: { 
                ...{}, 
                allergies 
              } 
            };
          }
        }
      ],
      summaryTemplate: 'Patient presents with {chiefComplaint} for {duration} with severity {severity}/10.'
    };

    // Pain-specific template
    const painTemplate: HistoryTemplate = {
      id: 'pain',
      name: 'Pain Assessment',
      description: 'Detailed pain history',
      condition: 'pain',
      questions: [
        {
          id: 'pain_location',
          category: 'chief_complaint',
          question: 'Where exactly are you feeling the pain? Can you point to or describe the location?'
        },
        {
          id: 'pain_character',
          category: 'character',
          question: 'How would you describe the pain? (For example: sharp, dull, burning, throbbing, cramping)'
        },
        {
          id: 'pain_radiation',
          category: 'character',
          question: 'Does the pain travel or spread to other areas of your body?'
        },
        ...generalTemplate.questions.slice(1) // Include remaining general questions
      ],
      summaryTemplate: 'Patient presents with {character} pain in {location} for {duration}.'
    };

    this.templates.set('general', generalTemplate);
    this.templates.set('pain', painTemplate);
  }
}