import { 
  MedicalHistoryState, 
  HistoryQuestion, 
  HistoryTemplate,
  ConversationPhase,
  ChatMessage,
  TrackedSymptom
} from './types';
import { IntelligentStateManager, ConversationState } from './state-manager';
import { IntentClassifier } from './intent-classifier';
import { AdaptiveQuestionGenerator, ConversationContext } from './adaptive-questions';
import { ContextualMemorySystem, EnrichedContext } from './memory-system';
import { RedFlagDetector } from './red-flags';
import { DynamicSymptomTracker } from './symptom-tracker';
import { RapportBuilder } from './rapport-builder';
import { RecommendationsEngine, RecommendationResult } from './recommendations-engine';
import Anthropic from '@anthropic-ai/sdk';
import OpenAI from 'openai';

export interface ProcessAnswerResult {
  acknowledgment: string;
  nextQuestion: string | null;
  updatedState: MedicalHistoryState;
  conversationState: ConversationState;
  isComplete: boolean;
  shouldSwitchTemplate?: boolean;
  newTemplate?: string;
  recommendations?: RecommendationResult;
}

export class EnhancedHistoryManagerV2 {
  private stateManager: IntelligentStateManager;
  private intentClassifier: IntentClassifier;
  private questionGenerator: AdaptiveQuestionGenerator;
  private memorySystem: ContextualMemorySystem;
  private symptomTracker: DynamicSymptomTracker;
  private rapportBuilder: RapportBuilder;
  private recommendationsEngine: RecommendationsEngine;
  private redFlagDetector: RedFlagDetector;
  private conversationState: ConversationState | null = null;
  
  // Define clear question flow
  private questionFlow = {
    PC: ['chief_complaint'],
    HPC: ['duration', 'onset', 'character', 'severity', 'timing', 'aggravating', 'relieving', 'associated'],
    PMH: ['conditions', 'surgeries', 'hospitalizations'],
    DH: ['medications', 'supplements'],
    FH: ['family_history'],
    ALLERGIES: ['drug_allergies', 'other_allergies'],
    SH: ['smoking', 'alcohol', 'occupation', 'exercise'],
    SR: ['systems_review'],
    ICE: ['ideas', 'concerns', 'expectations']
  };
  
  constructor(
    private anthropic: Anthropic | null,
    private openai: OpenAI | null
  ) {
    this.stateManager = new IntelligentStateManager();
    this.intentClassifier = new IntentClassifier(anthropic, openai);
    this.questionGenerator = new AdaptiveQuestionGenerator(anthropic, openai);
    this.memorySystem = new ContextualMemorySystem();
    this.symptomTracker = new DynamicSymptomTracker(anthropic, openai);
    this.rapportBuilder = new RapportBuilder();
    this.recommendationsEngine = new RecommendationsEngine(anthropic, openai);
    this.redFlagDetector = new RedFlagDetector();
  }
  
  async initializeHistory(chiefComplaint: string): Promise<MedicalHistoryState> {
    const intent = await this.intentClassifier.classify(chiefComplaint);
    
    this.conversationState = {
      currentPhase: 'history_taking',
      subPhase: 'HPC',
      confidence: 0.8,
      intentHistory: [intent],
      contextWindow: [],
      transitionReason: 'Starting medical history'
    };
    
    return {
      phase: 'history_taking',
      answeredQuestions: { chief_complaint: chiefComplaint },
      remainingQuestions: this.getAllQuestions(),
      chiefComplaint,
      completedCategories: [],
      currentQuestionId: 'duration',
      activeTemplate: 'adaptive',
      symptomStack: [],
      currentSection: 'HPC',
      completedSections: ['PC'],
      exploredTopics: [],
      rapport: {
        established: false,
        concernsAcknowledged: [],
        emotionalTone: 'neutral'
      }
    };
  }
  
  async processAnswer(
    message: string, 
    state: MedicalHistoryState,
    conversationHistory: ChatMessage[]
  ): Promise<ProcessAnswerResult> {
    // Analyze intent
    const intent = await this.intentClassifier.classify(message, conversationHistory);
    
    // Update memory
    const enrichedContext = await this.memorySystem.processMessage({
      id: `msg_${Date.now()}`,
      role: 'user',
      content: message,
      timestamp: new Date()
    }, state);
    
    // Check for red flags
    const redFlags = this.redFlagDetector.checkForRedFlags(message);
    if (redFlags.detected && redFlags.severity === 'critical') {
      return this.handleRedFlag(redFlags, state);
    }
    
    // Store the answer properly
    if (state.currentQuestionId) {
      state.answeredQuestions[state.currentQuestionId] = message;
      state.remainingQuestions = state.remainingQuestions.filter(q => q !== state.currentQuestionId);
    }
    
    // Generate contextual acknowledgment
    const acknowledgment = await this.generateSmartAcknowledgment(
      message,
      state,
      intent,
      enrichedContext,
      conversationHistory
    );
    
    // Check if user wants to skip ahead
    if (intent.requestingTreatment && this.conversationState?.completenessScore && this.conversationState.completenessScore > 0.5) {
      return this.transitionToRecommendations(state, this.conversationState, acknowledgment);
    }
    
    // Get next question
    const nextQuestionData = await this.getNextQuestion(state, enrichedContext);
    
    if (!nextQuestionData) {
      // History complete
      return this.transitionToRecommendations(state, this.conversationState!, acknowledgment);
    }
    
    // Update state
    state.currentQuestionId = nextQuestionData.id;
    state.currentSection = nextQuestionData.section as 'HPC' | 'PC' | 'PMH' | 'DH' | 'FH' | 'SH' | 'SR' | 'ICE';
    
    return {
      acknowledgment,
      nextQuestion: nextQuestionData.question,
      updatedState: state,
      conversationState: this.conversationState!,
      isComplete: false
    };
  }
  
  private async generateSmartAcknowledgment(
    message: string,
    state: MedicalHistoryState,
    intent: any,
    context: EnrichedContext,
    conversationHistory: ChatMessage[]
  ): Promise<string> {
    // Avoid repetitive acknowledgments
    const recentAcks = conversationHistory
      .filter(m => m.role === 'assistant')
      .slice(-3)
      .map(m => m.content);
    
    // Check if this is a clarification
    if (state.currentQuestionId === 'location' && message.toLowerCase().includes('back')) {
      // Check context to see if they're clarifying
      const lastUserMessage = conversationHistory
        .filter(m => m.role === 'user')
        .slice(-2)[0];
      
      if (lastUserMessage?.content.toLowerCase().includes('head')) {
        return "Thank you for clarifying - the back of your head.";
      }
    }
    
    // For medications, don't express concern
    if (state.currentQuestionId === 'medications' || state.currentSection === 'DH') {
      const medications = this.extractMedications(message);
      if (medications.length > 0) {
        return `Thank you for letting me know about ${medications[0]}.`;
      }
    }
    
    // Generate varied acknowledgments
    const acknowledgments = [
      "I understand.",
      "Thank you for that information.",
      "I see.",
      "Got it.",
      "That's helpful to know.",
      "Thank you for sharing that.",
      "Noted."
    ];
    
    // Avoid using the same acknowledgment twice in a row
    let ack = acknowledgments[Math.floor(Math.random() * acknowledgments.length)];
    while (recentAcks.some(recent => recent.includes(ack))) {
      ack = acknowledgments[Math.floor(Math.random() * acknowledgments.length)];
    }
    
    // Add empathy for symptoms
    if (intent.emotionalState?.anxiety > 0.5 || message.toLowerCase().includes('worried')) {
      ack = "I understand this must be concerning for you.";
    } else if (state.currentQuestionId === 'severity' && message.match(/[7-9]|severe|terrible/i)) {
      ack = "I'm sorry you're experiencing such discomfort.";
    }
    
    return ack;
  }
  
  private async getNextQuestion(
    state: MedicalHistoryState,
    context: EnrichedContext
  ): Promise<{ id: string; question: string; section: string } | null> {
    const sections = ['HPC', 'PMH', 'DH', 'FH', 'ALLERGIES', 'SH', 'SR', 'ICE'];
    const currentSectionIndex = sections.indexOf(state.currentSection || 'HPC');
    
    // Get questions for current section
    const currentSection = state.currentSection || 'HPC';
    let questionsForSection = this.questionFlow[currentSection as keyof typeof this.questionFlow];
    let unansweredInSection = questionsForSection ? questionsForSection.filter((q: string) => !state.answeredQuestions[q]) : [];
    
    if (unansweredInSection.length > 0) {
      // Continue in current section
      const nextId = unansweredInSection[0];
      return {
        id: nextId,
        question: this.getQuestionText(nextId, state),
        section: state.currentSection || 'HPC'
      };
    }
    
    // Move to next section
    for (let i = currentSectionIndex + 1; i < sections.length; i++) {
      const section = sections[i];
      questionsForSection = this.questionFlow[section as keyof typeof this.questionFlow];
      unansweredInSection = questionsForSection ? questionsForSection.filter((q: string) => !state.answeredQuestions[q]) : [];
      
      if (unansweredInSection.length > 0) {
        const nextId = unansweredInSection[0];
        state.completedSections = [...(state.completedSections || []), state.currentSection!];
        return {
          id: nextId,
          question: this.getQuestionText(nextId, state),
          section: section
        };
      }
    }
    
    return null; // All questions answered
  }
  
  private getQuestionText(questionId: string, _state: MedicalHistoryState): string {
    const questionMap: Record<string, string> = {
      // HPC
      duration: "How long have you been experiencing this?",
      onset: "Did this start suddenly or gradually?",
      character: "Can you describe the nature of your symptoms?",
      severity: "On a scale of 1-10, how severe would you rate this?",
      timing: "Is it constant or does it come and go?",
      aggravating: "Does anything make it worse?",
      relieving: "Does anything make it better?",
      associated: "Have you noticed any other symptoms?",
      
      // PMH
      conditions: "Do you have any medical conditions?",
      surgeries: "Have you had any surgeries?",
      hospitalizations: "Have you been hospitalized before?",
      
      // DH
      medications: "Are you currently taking any medications?",
      supplements: "Do you take any vitamins or supplements?",
      
      // Allergies
      drug_allergies: "Do you have any drug allergies?",
      other_allergies: "Any other allergies I should know about?",
      
      // SH
      smoking: "Do you smoke?",
      alcohol: "How much alcohol do you drink per week?",
      occupation: "What do you do for work?",
      exercise: "How often do you exercise?",
      
      // SR
      systems_review: "Have you experienced any fever, weight loss, or night sweats recently?",
      
      // ICE
      ideas: "What do you think might be causing your symptoms?",
      concerns: "What concerns you most about this?",
      expectations: "What are you hoping we can do to help?"
    };
    
    return questionMap[questionId] || "Could you tell me more about that?";
  }
  
  private getAllQuestions(): string[] {
    return Object.values(this.questionFlow).flat();
  }
  
  private extractMedications(message: string): string[] {
    const medications: string[] = [];
    
    // Common medication patterns
    const patterns = [
      /(\w+)\s*\d+\s*mg/gi,  // medication name + dosage
      /taking\s+(\w+)/gi,     // "taking X"
      /on\s+(\w+)/gi          // "on X"
    ];
    
    patterns.forEach(pattern => {
      const matches = message.matchAll(pattern);
      for (const match of matches) {
        if (match[1] && match[1].length > 3) {
          medications.push(match[1]);
        }
      }
    });
    
    return medications;
  }
  
  private async transitionToRecommendations(
    state: MedicalHistoryState,
    conversationState: ConversationState,
    acknowledgment: string
  ): Promise<ProcessAnswerResult> {
    const recommendations = await this.recommendationsEngine.generateRecommendations(state);
    
    return {
      acknowledgment: acknowledgment + " Based on everything you've told me, I have some recommendations for you.",
      nextQuestion: null,
      updatedState: {
        ...state,
        phase: 'analysis'
      },
      conversationState: {
        ...conversationState,
        currentPhase: 'recommendation'
      },
      isComplete: true,
      recommendations
    };
  }
  
  private handleRedFlag(
    redFlags: any,
    state: MedicalHistoryState
  ): ProcessAnswerResult {
    const urgentMessage = this.redFlagDetector.getUrgentCareMessage(redFlags.category);
    
    return {
      acknowledgment: '',
      nextQuestion: urgentMessage,
      updatedState: {
        ...state,
        phase: 'red_flag_detected'
      },
      conversationState: {
        ...(this.conversationState || {
          currentPhase: 'triage',
          subPhase: 'emergency',
          confidence: 1,
          intentHistory: [],
          contextWindow: [],
          transitionReason: 'Red flag detected'
        }),
        currentPhase: 'triage',
        subPhase: 'emergency'
      },
      isComplete: true
    };
  }
}