import { ChatMessage, ConversationPhase, MedicalHistoryState } from './types';
import { IntentClassifier, Intent } from './intent-classifier';

export interface ConversationState {
  currentPhase: 'greeting' | 'triage' | 'history_taking' | 'clarification' | 'recommendation' | 'follow_up';
  subPhase?: string;
  confidence: number;
  intentHistory: Intent[];
  contextWindow: ChatMessage[];
  transitionReason?: string;
  completenessScore?: number;
}

export interface StateTransition {
  fromPhase: string;
  toPhase: string;
  reason: string;
  confidence: number;
  timestamp: Date;
}

export class IntelligentStateManager {
  private intentClassifier: IntentClassifier;
  private transitionHistory: StateTransition[] = [];
  
  constructor() {
    this.intentClassifier = new IntentClassifier();
  }
  
  async determineNextState(
    currentState: ConversationState,
    userMessage: string,
    conversationHistory: ChatMessage[],
    medicalHistory?: MedicalHistoryState
  ): Promise<ConversationState> {
    // Analyze user intent
    const intent = await this.intentClassifier.classify(userMessage, conversationHistory);
    
    // Update intent history
    const updatedIntentHistory = [...currentState.intentHistory, intent];
    
    // Check for state override triggers
    if (this.shouldOverrideState(intent, currentState)) {
      return this.handleStateOverride(intent, currentState, updatedIntentHistory);
    }
    
    // Assess conversation completeness
    const completeness = this.assessHistoryCompleteness(conversationHistory, medicalHistory);
    
    // Determine if user is trying to progress
    if (this.detectProgressionRequest(intent, userMessage)) {
      return this.handleProgressionRequest(currentState, completeness, updatedIntentHistory);
    }
    
    // Natural progression based on completeness
    if (completeness.score < 0.7 && !intent.requestingTreatment) {
      return this.continueHistoryTaking(currentState, completeness, updatedIntentHistory);
    }
    
    // Check if clarification is needed
    if (this.needsClarification(intent, conversationHistory)) {
      return this.transitionToClarification(currentState, intent, updatedIntentHistory);
    }
    
    // Ready for recommendations
    return this.transitionToRecommendations(currentState, completeness, updatedIntentHistory);
  }
  
  private shouldOverrideState(intent: Intent, currentState: ConversationState): boolean {
    // Emergency override
    if (intent.hasEmergencySymptoms) {
      return true;
    }
    
    // User explicitly asking to skip
    if (intent.triggers?.some(t => t.type === 'skip_request' && t.strength > 0.8)) {
      return true;
    }
    
    // User showing high frustration
    if (intent.emotionalState?.frustration && intent.emotionalState.frustration > 0.7) {
      return true;
    }
    
    return false;
  }
  
  private handleStateOverride(
    intent: Intent,
    currentState: ConversationState,
    intentHistory: Intent[]
  ): ConversationState {
    if (intent.hasEmergencySymptoms) {
      this.recordTransition(currentState.currentPhase, 'triage', 'Emergency symptoms detected');
      return {
        currentPhase: 'triage',
        subPhase: 'emergency',
        confidence: 1.0,
        intentHistory,
        contextWindow: [],
        transitionReason: 'Emergency symptoms require immediate attention'
      };
    }
    
    if (intent.emotionalState?.frustration && intent.emotionalState.frustration > 0.7) {
      this.recordTransition(currentState.currentPhase, 'clarification', 'User frustration detected');
      return {
        ...currentState,
        currentPhase: 'clarification',
        subPhase: 'acknowledge_frustration',
        intentHistory,
        transitionReason: 'Addressing user frustration'
      };
    }
    
    return currentState;
  }
  
  private assessHistoryCompleteness(
    history: ChatMessage[],
    medicalHistory?: MedicalHistoryState
  ): { score: number; missingCritical: string[]; missingOptional: string[] } {
    const critical = ['chief_complaint', 'duration', 'severity', 'red_flags'];
    const important = ['associated_symptoms', 'past_medical_history', 'medications'];
    const optional = ['social_history', 'family_history', 'allergies'];
    
    const collected = medicalHistory?.answeredQuestions || {};
    const missingCritical = critical.filter(c => !collected[c]);
    const missingImportant = important.filter(i => !collected[i]);
    const missingOptional = optional.filter(o => !collected[o]);
    
    // Calculate weighted score
    const criticalScore = (critical.length - missingCritical.length) / critical.length * 0.5;
    const importantScore = (important.length - missingImportant.length) / important.length * 0.3;
    const optionalScore = (optional.length - missingOptional.length) / optional.length * 0.2;
    
    return {
      score: criticalScore + importantScore + optionalScore,
      missingCritical,
      missingOptional
    };
  }
  
  private detectProgressionRequest(intent: Intent, message: string): boolean {
    const progressionPhrases = [
      /what.*treatment/i,
      /what.*can.*do/i,
      /how.*help/i,
      /recommend/i,
      /suggest/i,
      /options/i,
      /next.*step/i
    ];
    
    return intent.primary === 'treatment_request' || 
           progressionPhrases.some(p => p.test(message));
  }
  
  private handleProgressionRequest(
    currentState: ConversationState,
    completeness: { score: number; missingCritical: string[] },
    intentHistory: Intent[]
  ): ConversationState {
    if (completeness.score < 0.5 && completeness.missingCritical.length > 0) {
      // Not enough info, but acknowledge request
      return {
        currentPhase: 'history_taking',
        subPhase: 'acknowledged_progression',
        confidence: 0.7,
        intentHistory,
        contextWindow: currentState.contextWindow,
        transitionReason: 'User wants recommendations but critical info missing',
        completenessScore: completeness.score
      };
    }
    
    // Enough info to provide recommendations
    this.recordTransition(currentState.currentPhase, 'recommendation', 'User requested treatment options');
    return {
      currentPhase: 'recommendation',
      subPhase: completeness.score < 0.7 ? 'partial_info' : 'full_info',
      confidence: completeness.score,
      intentHistory,
      contextWindow: currentState.contextWindow,
      transitionReason: 'Progressing to recommendations per user request',
      completenessScore: completeness.score
    };
  }
  
  private needsClarification(intent: Intent, history: ChatMessage[]): boolean {
    // Check if latest response was vague
    if (intent.entities.length === 0 && intent.confidence < 0.5) {
      return true;
    }
    
    // Check for contradictions
    const contradictions = this.detectContradictions(history);
    if (contradictions.length > 0) {
      return true;
    }
    
    return false;
  }
  
  private detectContradictions(history: ChatMessage[]): string[] {
    // Simple contradiction detection - can be enhanced
    const contradictions: string[] = [];
    
    // Look for conflicting timeframes, severity descriptions, etc.
    // This is a placeholder for more sophisticated logic
    
    return contradictions;
  }
  
  private continueHistoryTaking(
    currentState: ConversationState,
    completeness: { score: number; missingCritical: string[] },
    intentHistory: Intent[]
  ): ConversationState {
    return {
      ...currentState,
      currentPhase: 'history_taking',
      subPhase: completeness.missingCritical.length > 0 ? 'critical_questions' : 'detailed_questions',
      confidence: 0.8,
      intentHistory,
      completenessScore: completeness.score
    };
  }
  
  private transitionToClarification(
    currentState: ConversationState,
    intent: Intent,
    intentHistory: Intent[]
  ): ConversationState {
    this.recordTransition(currentState.currentPhase, 'clarification', 'Vague or contradictory response');
    return {
      currentPhase: 'clarification',
      subPhase: 'request_details',
      confidence: 0.6,
      intentHistory,
      contextWindow: currentState.contextWindow,
      transitionReason: 'Need to clarify vague response'
    };
  }
  
  private transitionToRecommendations(
    currentState: ConversationState,
    completeness: { score: number },
    intentHistory: Intent[]
  ): ConversationState {
    this.recordTransition(currentState.currentPhase, 'recommendation', 'Sufficient information collected');
    return {
      currentPhase: 'recommendation',
      subPhase: 'treatment_options',
      confidence: completeness.score,
      intentHistory,
      contextWindow: currentState.contextWindow,
      transitionReason: 'Ready to provide recommendations',
      completenessScore: completeness.score
    };
  }
  
  private recordTransition(from: string, to: string, reason: string): void {
    this.transitionHistory.push({
      fromPhase: from,
      toPhase: to,
      reason,
      confidence: 0.8,
      timestamp: new Date()
    });
  }
  
  getTransitionHistory(): StateTransition[] {
    return this.transitionHistory;
  }
  
  getCurrentStateDescription(state: ConversationState): string {
    const descriptions: Record<string, string> = {
      greeting: "Starting conversation",
      triage: "Assessing urgency",
      history_taking: "Gathering medical history",
      clarification: "Clarifying details",
      recommendation: "Providing recommendations",
      follow_up: "Following up on recommendations"
    };
    
    return descriptions[state.currentPhase] || "Processing";
  }
}