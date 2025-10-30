import { 
  MedicalHistoryState, 
  HistoryQuestion, 
  HistoryTemplate,
  ConversationPhase,
  ChatMessage,
  TrackedSymptom
} from './types';
import { RedFlagDetector } from './red-flags';
import { AITemplateMatcher } from './ai-template-matcher';
import { DynamicSymptomTracker } from './symptom-tracker';
import { RapportBuilder } from './rapport-builder';
import { AIInterpreter, ResponseInterpretation, AcknowledgmentStyle } from './ai-interpreter';
import { MEDICAL_HISTORY_TEMPLATES, getTemplateById } from './medical-templates/template-library';
import { SECTION_ORDER, getNextSection } from './medical-templates/comprehensive-history';
import { RecommendationsEngine, RecommendationResult } from './recommendations-engine';
import { QuestionValidator } from './question-validator';
import { CompletenessScorer } from './completeness-scorer';
import { SymptomClusterAnalyzer } from './symptom-cluster-analyzer';
import Anthropic from '@anthropic-ai/sdk';
import OpenAI from 'openai';

export interface ProcessAnswerResult {
  acknowledgment: string;
  nextQuestion: string | null;
  updatedState: MedicalHistoryState;
  isComplete: boolean;
  shouldSwitchTemplate?: boolean;
  newTemplate?: string;
  recommendations?: RecommendationResult;
}

export class EnhancedHistoryManager {
  private templates: Map<string, HistoryTemplate> = new Map();
  private templateMatcher: AITemplateMatcher;
  private symptomTracker: DynamicSymptomTracker;
  private rapportBuilder: RapportBuilder;
  private aiInterpreter: AIInterpreter;
  private recommendationsEngine: RecommendationsEngine;
  private questionValidator: QuestionValidator;
  private completenessScorer: CompletenessScorer;
  private symptomClusterAnalyzer: SymptomClusterAnalyzer;

  constructor(
    private anthropic: Anthropic | null,
    private openai: OpenAI | null
  ) {
    this.loadTemplates();
    this.templateMatcher = new AITemplateMatcher(anthropic, openai);
    this.symptomTracker = new DynamicSymptomTracker(anthropic, openai);
    this.rapportBuilder = new RapportBuilder();
    this.aiInterpreter = new AIInterpreter(anthropic, openai);
    this.recommendationsEngine = new RecommendationsEngine(anthropic, openai);
    this.questionValidator = new QuestionValidator();
    this.completenessScorer = new CompletenessScorer();
    this.symptomClusterAnalyzer = new SymptomClusterAnalyzer();
  }

  /**
   * Initialize a new history-taking session with AI template selection
   */
  async initializeHistory(chiefComplaint: string): Promise<MedicalHistoryState> {
    // Use AI to select the best template
    const templateMatch = await this.templateMatcher.matchTemplate(chiefComplaint);
    const template = this.templates.get(templateMatch.primaryTemplate) || this.templates.get('general')!;
    
    // Initialize symptom stack with chief complaint
    const initialSymptom: TrackedSymptom = {
      id: 'chief_complaint',
      symptom: chiefComplaint,
      mentionedAt: 'initial',
      explored: false,
      priority: 'primary',
      template: templateMatch.primaryTemplate,
      firstMentioned: new Date()
    };
    
    return {
      phase: 'history_taking',
      answeredQuestions: {},
      remainingQuestions: template.questions.map(q => q.id),
      chiefComplaint,
      completedCategories: [],
      currentQuestionId: template.questions[0]?.id,
      activeTemplate: templateMatch.primaryTemplate,
      symptomStack: [initialSymptom],
      currentSection: 'PC',
      completedSections: [],
      exploredTopics: [],
      rapport: {
        established: false,
        concernsAcknowledged: [],
        emotionalTone: 'neutral'
      }
    };
  }

  /**
   * Interpret initial complaint with AI
   */
  async interpretInitialComplaint(
    complaint: string,
    state: MedicalHistoryState
  ): Promise<ResponseInterpretation> {
    return await this.aiInterpreter.interpretResponse(
      complaint,
      state,
      true, // isInitialComplaint
      'empathetic' // Use empathetic style for initial complaint
    );
  }

  /**
   * Process user's answer with enhanced features
   */
  async processAnswer(
    message: string, 
    state: MedicalHistoryState
  ): Promise<ProcessAnswerResult> {
    // 1. Validate the answer first
    const validation = this.questionValidator.validateAnswer(
      message,
      state.currentQuestionId || 'unknown',
      state
    );
    
    if (!validation.isValid) {
      return {
        acknowledgment: validation.reason || 'Could you please provide more detail?',
        nextQuestion: null,
        updatedState: state,
        isComplete: false
      };
    }
    
    // 2. Use AI to interpret the response
    console.log('Using AI interpreter for message:', message);
    const acknowledgmentStyle = this.determineAcknowledgmentStyle(state);
    const interpretation = await this.aiInterpreter.interpretResponse(
      message,
      state,
      false, // not initial complaint
      acknowledgmentStyle
    );
    console.log('AI interpretation result:', {
      mainConcern: interpretation.mainConcern,
      acknowledgment: interpretation.appropriateAcknowledgment,
      extractedInfo: interpretation.extractedInfo
    });

    // 2. Check if urgent attention needed
    if (interpretation.requiresUrgentAttention) {
      // Don't end conversation immediately - continue gathering essential history
      // Just flag it as urgent
      state.metadata = {
        ...state.metadata,
        urgentFlag: true,
        urgentReason: interpretation.mainConcern
      };
      
      // Continue with normal flow but with urgency noted
      console.log('Urgent symptom detected but continuing history taking');
    }

    // 3. Update emotional tone from AI interpretation
    if (interpretation.emotionalTone !== 'neutral' && !state.rapport?.emotionalTone) {
      state.rapport = {
        ...state.rapport!,
        emotionalTone: interpretation.emotionalTone
      };
    }

    // 4. Store the answer and track explored topics
    if (state.currentQuestionId) {
      state.answeredQuestions[state.currentQuestionId] = message;
      state.remainingQuestions = state.remainingQuestions.filter(q => q !== state.currentQuestionId);
      
      // Track this topic as explored
      if (!state.exploredTopics) state.exploredTopics = [];
      state.exploredTopics.push(state.currentQuestionId);
      
      // Track explored symptoms
      if (interpretation.mainConcern && !state.exploredTopics.includes(interpretation.mainConcern)) {
        state.exploredTopics.push(interpretation.mainConcern.toLowerCase());
      }
      
      // Apply extracted information from AI
      if (interpretation.extractedInfo.duration && !state.duration) {
        state.duration = interpretation.extractedInfo.duration;
        // Only remove duration question, not onset
        state.remainingQuestions = state.remainingQuestions.filter(q => q !== 'duration');
        state.answeredQuestions['duration'] = interpretation.extractedInfo.duration;
      }
      
      // Extract additional information if needed
      const question = this.getQuestionById(state.currentQuestionId);
      if (question?.extractInfo) {
        const extracted = question.extractInfo(message);
        state = { ...state, ...extracted };
      }
    }

    // 4. Check for new symptoms
    const newSymptoms = await this.symptomTracker.extractSymptoms(message);

    // Add new symptoms to stack
    if (newSymptoms.length > 0) {
      state.symptomStack = [...(state.symptomStack || []), ...newSymptoms];
    }

    // 5. Use AI-generated acknowledgment
    let acknowledgment = interpretation.appropriateAcknowledgment;
    
    // 6. Handle urgent symptom switch
    const urgentSymptom = newSymptoms.find(s => this.symptomTracker.isUrgentSymptom(s.symptom));
    if (urgentSymptom) {
      const newTemplateMatch = await this.templateMatcher.matchTemplate(urgentSymptom.symptom);
      
      return {
        acknowledgment,
        nextQuestion: `I'm concerned about the ${urgentSymptom.symptom} you mentioned. ${this.getUrgentQuestion(urgentSymptom.symptom)}`,
        updatedState: {
          ...state,
          currentQuestionId: undefined,
          activeTemplate: newTemplateMatch.primaryTemplate
        },
        isComplete: false,
        shouldSwitchTemplate: true,
        newTemplate: newTemplateMatch.primaryTemplate
      };
    }

    // 7. Determine next question
    const nextQuestionResult = this.getNextQuestion(state);
    
    console.log('Next question result:', {
      questionId: nextQuestionResult.questionId,
      questionText: nextQuestionResult.questionText,
      remainingQuestions: state.remainingQuestions,
      currentSection: state.currentSection
    });
    
    if (!nextQuestionResult.questionText) {
      // Check if we should move to next section
      const shouldProgressSection = this.shouldProgressToNextSection(state);
      
      if (shouldProgressSection) {
        const nextSection = getNextSection(state.currentSection || 'PC');
        
        if (nextSection && !state.completedSections?.includes(nextSection)) {
          // Mark current section as complete
          if (!state.completedSections) state.completedSections = [];
          state.completedSections.push(state.currentSection!);
          
          // Move to next section
          state.currentSection = nextSection as any;
          
          // Get first question from new section
          const sectionQuestions = this.getQuestionsForSection(nextSection, state);
          if (sectionQuestions.length > 0) {
            const firstQuestion = sectionQuestions[0];
            state.remainingQuestions.push(...sectionQuestions.map(q => q.id));
            
            return {
              acknowledgment: acknowledgment + this.generateSectionTransition(state.currentSection || 'HPC', nextSection),
              nextQuestion: firstQuestion.question,
              updatedState: {
                ...state,
                currentQuestionId: firstQuestion.id
              },
              isComplete: false
            };
          }
        }
      }
      
      // Check if there are unexplored symptoms
      const unexploredSymptoms = this.symptomTracker.getUnexploredSymptoms();
      const nextSymptom = unexploredSymptoms.length > 0 ? unexploredSymptoms[0] : null;
      
      if (nextSymptom && !state.exploredTopics?.includes(nextSymptom.symptom.toLowerCase())) {
        // Switch to explore next symptom
        const transition = `I see. Now, you also mentioned ${nextSymptom.symptom}. Can you tell me more about that?`;
        
        // Mark current symptom as explored
        if (state.symptomStack) {
          const symptomIndex = state.symptomStack.findIndex(s => s.id === nextSymptom.id);
          if (symptomIndex >= 0) {
            state.symptomStack[symptomIndex].explored = true;
          }
        }
        
        state.exploredTopics?.push(nextSymptom.symptom.toLowerCase());
        
        return {
          acknowledgment: acknowledgment + ' ' + transition,
          nextQuestion: this.getSymptomQuestion(nextSymptom.symptom),
          updatedState: state,
          isComplete: false
        };
      }
      
      // Analyze symptom clusters for pattern recognition
      const clusterAnalysis = this.symptomClusterAnalyzer.analyzeSymptoms(state);
      
      // Calculate completeness score
      const completenessScore = this.completenessScorer.calculateCompleteness(state);
      
      // Check if we should offer to conclude
      if (this.completenessScorer.shouldOfferConclusion(state, completenessScore)) {
        if (!completenessScore.canTransition) {
          // Offer to continue or conclude
          return {
            acknowledgment,
            nextQuestion: `I have a good understanding of your symptoms. Would you like me to provide recommendations based on what you've told me, or would you prefer to answer a few more questions about ${completenessScore.missingCritical[0]}?`,
            updatedState: state,
            isComplete: false
          };
        }
      }
      
      // Check if ready to transition based on completeness
      if (!completenessScore.canTransition) {
        // Need more critical information
        const criticalQuestion = this.getNextCriticalQuestion(
          state, 
          completenessScore, 
          clusterAnalysis
        );
        
        if (criticalQuestion) {
          return {
            acknowledgment,
            nextQuestion: criticalQuestion,
            updatedState: state,
            isComplete: false
          };
        }
      }
      
      // History taking complete - generate recommendations
      const recommendations = await this.recommendationsEngine.generateRecommendations(state);
      
      // Transition to recommendations phase
      const updatedState: MedicalHistoryState = {
        ...state,
        phase: 'advice' as ConversationPhase
      };
      
      return {
        acknowledgment,
        nextQuestion: null,
        updatedState: updatedState,
        isComplete: true,
        recommendations
      };
    }

    // Update section if needed
    const newSection = this.determineSection(nextQuestionResult.questionId!);
    if (newSection !== state.currentSection) {
      state.currentSection = newSection;
    }

    return {
      acknowledgment,
      nextQuestion: nextQuestionResult.questionText,
      updatedState: {
        ...state,
        currentQuestionId: nextQuestionResult.questionId
      },
      isComplete: false
    };
  }

  /**
   * Prioritize critical safety questions early in the consultation
   */
  private prioritizeCriticalQuestions(state: MedicalHistoryState, remainingQuestions: string[]): string[] {
    const criticalQuestions = ['dh_allergies', 'dh_current_medications', 'pmh_conditions'];
    const critical = remainingQuestions.filter(q => criticalQuestions.includes(q));
    const nonCritical = remainingQuestions.filter(q => !criticalQuestions.includes(q));
    
    // If we haven't asked critical questions yet, prioritize them after basic HPC
    const answeredCount = Object.keys(state.answeredQuestions || {}).length;
    if (answeredCount >= 4 && critical.length > 0) {
      // Ask critical questions early
      return [...critical, ...nonCritical];
    }
    
    return remainingQuestions;
  }

  /**
   * Get the next question based on current state
   */
  private getNextQuestion(state: MedicalHistoryState): {
    questionId?: string;
    questionText?: string;
  } {
    const template = this.templates.get(state.activeTemplate || 'general');
    if (!template) {
      console.error('Template not found:', state.activeTemplate, '- falling back to general');
      // Fallback to general template
      const generalTemplate = this.templates.get('general');
      if (!generalTemplate) {
        return {};
      }
      // Use general template for questions
      const nextQuestion = generalTemplate.questions.find(q => 
        state.remainingQuestions.includes(q.id)
      );
      if (nextQuestion) {
        return {
          questionId: nextQuestion.id,
          questionText: nextQuestion.question
        };
      }
      return {};
    }

    console.log('Looking for next question:', {
      templateId: state.activeTemplate,
      totalQuestions: template.questions.length,
      remainingQuestions: state.remainingQuestions,
      answeredQuestions: Object.keys(state.answeredQuestions)
    });

    // Prioritize critical questions if we've asked enough initial questions
    const prioritizedQuestions = this.prioritizeCriticalQuestions(state, state.remainingQuestions);
    
    // Find next unanswered question from prioritized list
    for (const questionId of prioritizedQuestions) {
      const question = template.questions.find(q => q.id === questionId);
      if (question) {
        // Check if question should be skipped
        if (question.skipIf && question.skipIf(state)) {
          // Mark as answered to avoid asking again
          state.remainingQuestions = state.remainingQuestions.filter(q => q !== question.id);
          continue;
        }
        
        // Check if already explored this topic
        if (state.exploredTopics?.includes(question.id)) {
          continue;
        }
        
        // Dynamic question adjustment based on context
        let questionText = question.question;
        
        // Adjust questions based on previous answers
        if (question.id === 'dh_supplements' && state.chiefComplaint?.includes('tired')) {
          questionText = 'Since you\'re experiencing fatigue, do you take any vitamins, supplements, or herbal remedies?';
        }
        
        if (question.id === 'sh_exercise' && state.chiefComplaint?.includes('tired')) {
          questionText = 'Given your fatigue, tell me about your current exercise routine - are you able to maintain your usual activities?';
        }
        
        if (question.id === 'fh_similar' && state.chiefComplaint) {
          questionText = `Has anyone in your family experienced similar ${state.chiefComplaint}?`;
        }

        return {
          questionId: question.id,
          questionText
        };
      }
    }

    // Fallback to first remaining question from general template if no specific question found
    if (state.remainingQuestions && state.remainingQuestions.length > 0) {
      const generalTemplate = this.templates.get('general');
      if (generalTemplate) {
        const fallbackQuestion = generalTemplate.questions.find(q => 
          state.remainingQuestions.includes(q.id)
        );
        if (fallbackQuestion) {
          return {
            questionId: fallbackQuestion.id,
            questionText: fallbackQuestion.question
          };
        }
      }
    }
    
    return {};
  }

  /**
   * Generate comprehensive history summary
   */
  generateSummary(state: MedicalHistoryState): string {
    const parts = [];
    
    // Chief complaint and duration
    if (state.chiefComplaint) {
      parts.push(`Chief Complaint: ${state.chiefComplaint}`);
    }
    
    if (state.duration) {
      parts.push(`Duration: ${state.duration}`);
    }
    
    // Template-specific summary
    const template = this.templates.get(state.activeTemplate || 'general');
    if (template && template.summaryTemplate) {
      const summary = this.fillTemplate(template.summaryTemplate, state);
      parts.push(`Summary: ${summary}`);
    }
    
    // All symptoms
    const allSymptoms = this.symptomTracker.getAllSymptoms();
    if (allSymptoms.length > 0) {
      const symptomList = allSymptoms.map(s => s.symptom).join(', ');
      parts.push(`Symptoms: ${symptomList}`);
    }
    
    // Medical history
    if (state.medicalHistory) {
      if (state.medicalHistory.conditions?.length) {
        parts.push(`Past Medical History: ${state.medicalHistory.conditions.join(', ')}`);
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
   * Load all templates
   */
  private loadTemplates() {
    // Load medical templates from library
    MEDICAL_HISTORY_TEMPLATES.forEach(template => {
      this.templates.set(template.id, template);
    });
  }

  /**
   * Get question by ID from any template
   */
  public getQuestion(questionId: string): HistoryQuestion | undefined {
    for (const template of this.templates.values()) {
      const question = template.questions.find(q => q.id === questionId);
      if (question) return question;
    }
    return undefined;
  }

  /**
   * Get question by ID (private)
   */
  private getQuestionById(questionId: string): HistoryQuestion | undefined {
    return this.getQuestion(questionId);
  }

  /**
   * Determine section based on question ID
   */
  private determineSection(questionId: string): MedicalHistoryState['currentSection'] {
    if (questionId.includes('chief') || questionId.includes('complaint')) return 'PC';
    if (questionId.includes('onset') || questionId.includes('duration')) return 'HPC';
    if (questionId.includes('pmh_') || questionId.includes('medical_history')) return 'PMH';
    if (questionId.includes('dh_') || questionId.includes('medication')) return 'DH';
    if (questionId.includes('fh_') || questionId.includes('family')) return 'FH';
    if (questionId.includes('sh_') || questionId.includes('social') || questionId.includes('lifestyle')) return 'SH';
    if (questionId.includes('sr_') || questionId.includes('systems_review')) return 'SR';
    if (questionId.includes('ideas') || questionId.includes('concerns')) return 'ICE';
    return 'HPC';
  }

  /**
   * Check if we should progress to next section
   */
  private shouldProgressToNextSection(state: MedicalHistoryState): boolean {
    // Check if current section has essential questions answered
    const currentSection = state.currentSection || 'PC';
    
    switch (currentSection) {
      case 'PC':
      case 'HPC':
        // Must have chief complaint and basic info
        return !!state.chiefComplaint && (!!state.duration || !!state.answeredQuestions['onset']);
      case 'PMH':
      case 'DH':
      case 'FH':
      case 'SH':
      case 'SR':
        // These sections can be skipped if no relevant questions remain
        return true;
      default:
        return true;
    }
  }

  /**
   * Get questions for a specific section
   */
  private getQuestionsForSection(section: string, state: MedicalHistoryState): HistoryQuestion[] {
    const template = this.templates.get(state.activeTemplate || 'general');
    if (!template) return [];
    
    // Filter questions by section
    return template.questions.filter(q => {
      const questionSection = this.determineSection(q.id);
      return questionSection === section && !state.answeredQuestions[q.id];
    });
  }

  /**
   * Generate transition message between sections
   */
  private generateSectionTransition(fromSection: string, toSection: string): string {
    const transitions: Record<string, string> = {
      'HPC_PMH': ' Now I\'d like to ask about your medical history. ',
      'PMH_DH': ' Let me ask about any medications you take. ',
      'DH_FH': ' I\'d like to know about your family\'s health history. ',
      'FH_SH': ' Now some questions about your lifestyle. ',
      'SH_SR': ' Let me check for any other symptoms. ',
      'SR_ICE': ' Finally, I have a few more questions. ',
    };
    
    const key = `${fromSection}_${toSection}`;
    return transitions[key] || ' Moving on to the next section. ';
  }

  /**
   * Determine acknowledgment style based on context
   */
  private determineAcknowledgmentStyle(state: MedicalHistoryState): AcknowledgmentStyle {
    // Use empathetic for emotional/concerning topics
    if (state.rapport?.emotionalTone && state.rapport.emotionalTone !== 'neutral') {
      return 'empathetic';
    }
    
    // Use empathetic for first few responses to build rapport
    const responseCount = Object.keys(state.answeredQuestions).length;
    if (responseCount < 3) {
      return 'empathetic';
    }
    
    // Use brief for routine/administrative questions
    const currentSection = state.currentSection || 'PC';
    if (['PMH', 'DH', 'FH', 'SR'].includes(currentSection)) {
      return 'brief';
    }
    
    // Default to neutral
    return 'neutral';
  }

  /**
   * Get urgent question for symptom
   */
  private getUrgentQuestion(symptom: string): string {
    const urgentQuestions: Record<string, string> = {
      'chest pain': 'Can you describe this chest pain? Where exactly do you feel it?',
      'breathing difficulty': 'Are you having trouble breathing right now? How severe is it?',
      'severe bleeding': 'Where is the bleeding coming from? How much blood have you lost?',
      default: `Can you tell me more about this ${symptom}? When did it start?`
    };
    
    return urgentQuestions[symptom.toLowerCase()] || urgentQuestions.default;
  }

  /**
   * Get next critical question based on completeness and clusters
   */
  private getNextCriticalQuestion(
    state: MedicalHistoryState,
    completenessScore: any,
    clusterAnalysis: any
  ): string | null {
    // Priority 1: Cluster-specific critical questions
    if (clusterAnalysis.primaryCluster && clusterAnalysis.suggestedQuestions.length > 0) {
      const unanswered = clusterAnalysis.suggestedQuestions.find(
        (q: string) => !this.hasAnsweredSimilarQuestion(q, state)
      );
      if (unanswered) return unanswered;
    }
    
    // Priority 2: Missing critical fields
    if (completenessScore.missingCritical.length > 0) {
      const field = completenessScore.missingCritical[0];
      return this.getQuestionForField(field, state);
    }
    
    // Priority 3: Low-scoring sections
    const lowestSection = Object.entries(completenessScore.bySection)
      .filter(([_, score]) => (score as number) < 0.5)
      .sort(([_, a], [__, b]) => (a as number) - (b as number))[0];
      
    if (lowestSection) {
      const template = this.getActiveTemplate(state);
      const sectionQuestions = template?.questions.filter(
        q => q.category === lowestSection[0].toLowerCase()
      );
      
      if (sectionQuestions?.length) {
        const unanswered = sectionQuestions.find(
          q => !state.answeredQuestions[q.id]
        );
        if (unanswered) return unanswered.question;
      }
    }
    
    return null;
  }
  
  /**
   * Get currently active template
   */
  private getActiveTemplate(state: MedicalHistoryState): HistoryTemplate | undefined {
    const templateId = state.activeTemplate || 'comprehensive';
    return this.templates.get(templateId);
  }
  
  /**
   * Check if we've answered a similar question
   */
  private hasAnsweredSimilarQuestion(question: string, state: MedicalHistoryState): boolean {
    const questionLower = question.toLowerCase();
    
    return Object.entries(state.answeredQuestions).some(([id, answer]) => {
      if (!answer) return false;
      
      // Check if question keywords appear in previous answers
      const keywords = ['duration', 'severity', 'location', 'frequency', 'trigger'];
      return keywords.some(keyword => 
        questionLower.includes(keyword) && 
        (id.includes(keyword) || answer.toLowerCase().includes(keyword))
      );
    });
  }
  
  /**
   * Get question text for a specific field
   */
  private getQuestionForField(field: string, state: MedicalHistoryState): string {
    const fieldQuestionMap: Record<string, string> = {
      'duration': 'How long have you been experiencing these symptoms?',
      'severity': 'On a scale of 1-10, how severe would you rate your symptoms?',
      'location': 'Where exactly are you experiencing the pain/discomfort?',
      'onset': 'Did your symptoms start suddenly or gradually?',
      'character': 'How would you describe the nature of your symptoms?',
      'progression': 'Are your symptoms getting better, worse, or staying the same?',
      'red_flags': 'Have you experienced any sudden severe symptoms, loss of consciousness, or difficulty breathing?'
    };
    
    return fieldQuestionMap[field] || `Could you tell me more about ${field.replace(/_/g, ' ')}?`;
  }

  /**
   * Get symptom-specific question
   */
  private getSymptomQuestion(symptom: string): string {
    return `Now, can you tell me more about the ${symptom} you mentioned?`;
  }

  /**
   * Fill template with values
   */
  private fillTemplate(template: string, state: MedicalHistoryState): string {
    return template
      .replace('{chiefComplaint}', state.chiefComplaint || 'symptoms')
      .replace('{duration}', state.duration || 'unspecified duration')
      .replace('{severity}', state.severity || 'unspecified')
      .replace('{character}', state.answeredQuestions['character'] || 'unspecified');
  }
}