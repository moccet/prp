// Enhanced Conversation Manager with Sales Psychology Integration
import { ChatMessage } from './types';
import SalesPsychologyEngine, { ConversationPhase, PsychologyState, ConversionOptimizer } from './sales-psychology';

export interface ConversationContext {
  sessionId: string;
  messages: ChatMessage[];
  psychologyState: PsychologyState;
  startTime: Date;
  lastInteraction: Date;
  conversionEvents: ConversionEvent[];
  currentService?: string;
  isQualified: boolean;
  conversionProbability: number;
}

export interface ConversionEvent {
  timestamp: Date;
  type: 'microcommitment' | 'objection' | 'buying_signal' | 'phase_change';
  value: string;
  phase: ConversationPhase;
}

export interface EnhancedResponse {
  content: string;
  suggestedActions: any[];
  hiddenMetrics: {
    qualificationScore: number;
    engagementLevel: number;
    conversionProbability: number;
    phase: ConversationPhase;
    shouldAttemptClose: boolean;
  };
  triggers?: {
    scarcity?: string;
    socialProof?: string;
    authority?: string;
  };
}

export class ConversationManager {
  private psychology: SalesPsychologyEngine;
  private context: ConversationContext;
  
  constructor(sessionId: string, existingContext?: Partial<ConversationContext>) {
    this.psychology = new SalesPsychologyEngine(existingContext?.psychologyState);
    this.context = {
      sessionId,
      messages: [],
      psychologyState: this.psychology.getState(),
      startTime: new Date(),
      lastInteraction: new Date(),
      conversionEvents: [],
      isQualified: false,
      conversionProbability: 0,
      ...existingContext
    };
  }
  
  // Process incoming message and generate enhanced response
  async processMessage(userMessage: string, baseResponse: string): Promise<EnhancedResponse> {
    // Analyze the message psychologically
    const analysis = this.psychology.analyzeMessage(userMessage);
    
    // Update psychology state
    this.psychology.updateState(userMessage, baseResponse);
    const currentState = this.psychology.getState();
    
    // Track conversion events
    this.trackConversionEvents(userMessage, analysis, currentState);
    
    // Calculate conversion probability
    this.context.conversionProbability = this.calculateConversionProbability();
    
    // Enhance the response based on psychology
    const enhancedContent = this.enhanceResponse(baseResponse, currentState);
    
    // Generate smart suggested actions
    const suggestedActions = this.generateSmartActions(currentState, analysis);
    
    // Get psychological triggers if appropriate
    const triggers = currentState.qualificationScore > 40 ? 
      this.psychology.generatePsychologicalTriggers() : undefined;
    
    // Update context
    this.context.psychologyState = currentState;
    this.context.lastInteraction = new Date();
    this.context.isQualified = currentState.qualificationScore > 60;
    
    return {
      content: enhancedContent,
      suggestedActions,
      hiddenMetrics: {
        qualificationScore: currentState.qualificationScore,
        engagementLevel: currentState.engagementLevel,
        conversionProbability: this.context.conversionProbability,
        phase: currentState.phase,
        shouldAttemptClose: this.psychology.shouldAttemptClose()
      },
      triggers
    };
  }
  
  private enhanceResponse(baseResponse: string, state: PsychologyState): string {
    let enhanced = baseResponse;
    
    // Only add ONE follow-up question if appropriate
    if (!baseResponse.includes('?') && state.phase !== ConversationPhase.GREETING && state.phase !== ConversationPhase.CLOSER) {
      const phaseQuestion = this.psychology.generatePhaseQuestion();
      if (phaseQuestion && enhanced.length < 100) { // Only add if response is short
        // Pick a shorter version of the question
        const shortQuestions: Record<string, string> = {
          [ConversationPhase.SITUATION]: "How long has this been going on?",
          [ConversationPhase.PROBLEM]: "Scale of 1-10?",
          [ConversationPhase.IMPLICATION]: "How's this affecting you?",
          [ConversationPhase.NEED_PAYOFF]: "What would change?"
        };
        const shortQuestion = shortQuestions[state.phase];
        if (shortQuestion) {
          enhanced += ' ' + shortQuestion;
        }
      }
    }
    
    // Handle objections briefly
    if (state.objections.length > 0 && state.objections.includes('expensive')) {
      // Keep it super short
      enhanced = enhanced.replace(/\.$/, '') + ', and we offer a 10% first-time discount.';
    }
    
    // When ready, guide to WhatsApp instead of direct booking
    if (this.psychology.shouldAttemptClose() && 
        !baseResponse.includes('WhatsApp') && 
        state.microcommitments.length >= 4) {
      enhanced += ' Would you like me to connect you with our team to discuss booking?';
    }
    
    // Skip triggers most of the time to keep it natural
    // Only use social proof 20% of the time
    if (Math.random() < 0.2 && state.qualificationScore > 60) {
      const triggers = this.psychology.generatePsychologicalTriggers();
      if (triggers.socialProof && enhanced.length < 120) {
        enhanced += ' (Join 500+ satisfied clients)';
      }
    }
    
    return enhanced;
  }
  
  private generateSmartActions(state: PsychologyState, analysis: any): any[] {
    const actions = [];
    
    // Phase-specific actions
    switch (state.phase) {
      case ConversationPhase.SITUATION:
      case ConversationPhase.PROBLEM:
        actions.push({
          type: 'quick-reply',
          label: 'Tell me more',
          value: 'Can you tell me more about your symptoms?',
        });
        actions.push({
          type: 'quick-reply',
          label: 'See treatments',
          value: 'What treatments do you offer for this?',
        });
        break;
        
      case ConversationPhase.IMPLICATION:
        actions.push({
          type: 'quick-reply',
          label: 'How can you help?',
          value: 'How can The Wellness help with this?',
        });
        actions.push({
          type: 'quick-reply',
          label: 'Success stories',
          value: 'Do you have success stories from similar cases?',
        });
        break;
        
      case ConversationPhase.NEED_PAYOFF:
        actions.push({
          type: 'quick-reply',
          label: 'See pricing',
          value: 'What are the costs involved?',
        });
        actions.push({
          type: 'quick-reply',
          label: 'Book consultation',
          value: 'I\'d like to book a consultation',
        });
        break;
        
      case ConversationPhase.CLOSER:
        actions.push({
          type: 'call',
          label: 'Book now via WhatsApp',
          value: 'whatsapp',
          metadata: { urgency: 'high', service: this.context.currentService }
        });
        actions.push({
          type: 'quick-reply',
          label: 'Check availability',
          value: 'What appointments are available this week?',
        });
        break;
    }
    
    // Add objection-handling actions if objections detected
    if (state.objections.includes('expensive') || state.objections.includes('price')) {
      actions.push({
        type: 'quick-reply',
        label: 'Payment options',
        value: 'What payment options do you offer?',
      });
    }
    
    // Always include WhatsApp as escape hatch
    if (state.phase !== ConversationPhase.GREETING) {
      actions.push({
        type: 'call',
        label: 'Speak to team',
        value: 'whatsapp',
      });
    }
    
    return actions.slice(0, 3); // Limit to 3 most relevant actions
  }
  
  private trackConversionEvents(message: string, analysis: any, state: PsychologyState): void {
    // Track microcommitments
    if (this.detectPositiveSignal(message)) {
      this.context.conversionEvents.push({
        timestamp: new Date(),
        type: 'microcommitment',
        value: message.substring(0, 50),
        phase: state.phase
      });
    }
    
    // Track objections
    if (analysis.objectionIndicators.length > 0) {
      this.context.conversionEvents.push({
        timestamp: new Date(),
        type: 'objection',
        value: analysis.objectionIndicators.join(', '),
        phase: state.phase
      });
    }
    
    // Track buying signals
    if (analysis.buyingSignals.length > 0) {
      this.context.conversionEvents.push({
        timestamp: new Date(),
        type: 'buying_signal',
        value: analysis.buyingSignals.join(', '),
        phase: state.phase
      });
    }
    
    // Track phase changes
    const lastPhase = this.context.conversionEvents.filter(e => e.type === 'phase_change').pop();
    if (!lastPhase || lastPhase.phase !== state.phase) {
      this.context.conversionEvents.push({
        timestamp: new Date(),
        type: 'phase_change',
        value: `Moved to ${state.phase}`,
        phase: state.phase
      });
    }
  }
  
  private detectPositiveSignal(message: string): boolean {
    const positiveIndicators = [
      'yes', 'sure', 'okay', 'great', 'perfect', 'sounds good',
      'interested', 'tell me more', 'how much', 'when can'
    ];
    const lower = message.toLowerCase();
    return positiveIndicators.some(indicator => lower.includes(indicator));
  }
  
  private calculateConversionProbability(): number {
    const state = this.psychology.getState();
    let probability = 0;
    
    // Base probability from qualification score
    probability += state.qualificationScore * 0.4;
    
    // Engagement factor
    probability += (state.engagementLevel / 10) * 20;
    
    // Microcommitment factor
    probability += Math.min(30, state.microcommitments.length * 5);
    
    // Phase progression factor
    const phaseScores = {
      [ConversationPhase.GREETING]: 5,
      [ConversationPhase.SITUATION]: 10,
      [ConversationPhase.PROBLEM]: 20,
      [ConversationPhase.IMPLICATION]: 35,
      [ConversationPhase.NEED_PAYOFF]: 50,
      [ConversationPhase.CLOSER]: 75,
      [ConversationPhase.BOOKED]: 100
    };
    probability = Math.max(probability, phaseScores[state.phase]);
    
    // Objection penalty
    probability -= state.objections.length * 5;
    
    // Time factor (longer conversations = higher intent)
    const minutesInConversation = (Date.now() - this.context.startTime.getTime()) / 60000;
    if (minutesInConversation > 5) probability += 10;
    
    return Math.min(100, Math.max(0, probability));
  }
  
  // Get intelligent follow-up based on drop-off point
  getFollowUpStrategy(): {
    message: string;
    delay: number; // minutes
    channel: 'email' | 'sms' | 'whatsapp';
  } {
    const state = this.psychology.getState();
    
    switch (state.phase) {
      case ConversationPhase.SITUATION:
        return {
          message: "Hi! I noticed you were exploring our treatments. Any questions I can help with?",
          delay: 60,
          channel: 'email'
        };
        
      case ConversationPhase.PROBLEM:
        return {
          message: "I understand you're dealing with [issue]. Here's how we've helped others: [link]",
          delay: 24 * 60,
          channel: 'email'
        };
        
      case ConversationPhase.IMPLICATION:
        return {
          message: "Don't let [condition] control your life. Our team is here when you're ready. Reply BOOK for instant appointment.",
          delay: 48 * 60,
          channel: 'sms'
        };
        
      case ConversationPhase.NEED_PAYOFF:
        return {
          message: "Special offer: 10% off your first treatment. Valid for 48 hours. Ready to transform your health?",
          delay: 24 * 60,
          channel: 'whatsapp'
        };
        
      case ConversationPhase.CLOSER:
        return {
          message: "Your consultation slot is still available but filling fast. Secure it now: [booking_link]",
          delay: 30,
          channel: 'sms'
        };
        
      default:
        return {
          message: "The Wellness is here whenever you're ready to prioritize your health.",
          delay: 72 * 60,
          channel: 'email'
        };
    }
  }
  
  // Export conversation metrics for analytics
  exportMetrics(): any {
    const state = this.psychology.getState();
    return {
      sessionId: this.context.sessionId,
      duration: Date.now() - this.context.startTime.getTime(),
      messageCount: this.context.messages.length,
      phase: state.phase,
      qualificationScore: state.qualificationScore,
      engagementLevel: state.engagementLevel,
      conversionProbability: this.context.conversionProbability,
      painPoints: state.painPoints,
      objections: state.objections,
      microcommitments: state.microcommitments.length,
      conversionEvents: this.context.conversionEvents,
      isQualified: this.context.isQualified,
      readyForClose: state.readyForClose
    };
  }
  
  getContext(): ConversationContext {
    return this.context;
  }
}