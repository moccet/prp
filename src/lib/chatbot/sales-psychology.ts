// The Wellness - Sales Psychology Module
// Implements S.P.I.N. + C.L.O.S.E.R. Framework for conversion optimization

export enum ConversationPhase {
  GREETING = 'greeting',
  SITUATION = 'situation',        // S - Understanding current reality
  PROBLEM = 'problem',            // P - Crystallizing problems
  IMPLICATION = 'implication',    // I - Amplifying implications
  NEED_PAYOFF = 'need_payoff',    // N - Solution positioning
  CLOSER = 'closer',              // Commitment architecture
  BOOKED = 'booked'              // Conversion achieved
}

export interface PsychologyState {
  phase: ConversationPhase;
  qualificationScore: number;     // 0-100 qualification level
  engagementLevel: number;        // 0-10 engagement score
  painPoints: string[];
  triggers: string[];
  objections: string[];
  readyForClose: boolean;
  microcommitments: string[];     // Track small yeses
  timeInPhase: number;            // Seconds in current phase
  touchNumber: number;            // Which touch point (1-3)
}

export class SalesPsychologyEngine {
  private state: PsychologyState;
  
  constructor(initialState?: Partial<PsychologyState>) {
    this.state = {
      phase: ConversationPhase.GREETING,
      qualificationScore: 0,
      engagementLevel: 5,
      painPoints: [],
      triggers: [],
      objections: [],
      readyForClose: false,
      microcommitments: [],
      timeInPhase: 0,
      touchNumber: 1,
      ...initialState
    };
  }
  
  // Analyze message to detect psychological indicators
  analyzeMessage(message: string): {
    painIndicators: string[];
    buyingSignals: string[];
    objectionIndicators: string[];
    urgencyLevel: number;
  } {
    const lower = message.toLowerCase();
    
    // Pain point detection
    const painKeywords = [
      'tired', 'exhausted', 'fatigue', 'pain', 'ache', 'stress', 'anxious',
      'worried', 'concerned', 'struggling', 'difficult', 'hard', 'frustrated',
      'disappointed', 'unhappy', 'aging', 'old', 'weight', 'confidence'
    ];
    const painIndicators = painKeywords.filter(keyword => lower.includes(keyword));
    
    // Buying signal detection
    const buyingKeywords = [
      'how much', 'cost', 'price', 'book', 'appointment', 'available',
      'when can', 'how soon', 'payment', 'insurance', 'results', 'guarantee'
    ];
    const buyingSignals = buyingKeywords.filter(keyword => lower.includes(keyword));
    
    // Objection detection
    const objectionKeywords = [
      'expensive', 'afford', 'think about it', 'not sure', 'maybe',
      'research', 'compare', 'other options', 'side effects', 'risks'
    ];
    const objectionIndicators = objectionKeywords.filter(keyword => lower.includes(keyword));
    
    // Calculate urgency level (0-10)
    const urgencyKeywords = ['now', 'today', 'urgent', 'asap', 'immediately', 'quickly'];
    const urgencyMatches = urgencyKeywords.filter(keyword => lower.includes(keyword));
    const urgencyLevel = Math.min(10, urgencyMatches.length * 3 + (painIndicators.length * 2));
    
    return {
      painIndicators,
      buyingSignals,
      objectionIndicators,
      urgencyLevel
    };
  }
  
  // Generate appropriate question based on current phase
  generatePhaseQuestion(): string {
    switch (this.state.phase) {
      case ConversationPhase.SITUATION:
        return this.generateSituationalQuestion();
      case ConversationPhase.PROBLEM:
        return this.generateProblemQuestion();
      case ConversationPhase.IMPLICATION:
        return this.generateImplicationQuestion();
      case ConversationPhase.NEED_PAYOFF:
        return this.generateNeedPayoffQuestion();
      default:
        return '';
    }
  }
  
  private generateSituationalQuestion(): string {
    const questions = [
      "How long has this been bothering you?",
      "What's your current health routine?",
      "What made you reach out today?",
      "When did this start?"
    ];
    return questions[Math.floor(Math.random() * questions.length)];
  }
  
  private generateProblemQuestion(): string {
    const questions = [
      "Scale of 1-10, how bad is it?",
      "What's the biggest challenge?",
      "How often does this happen?",
      "What have you tried so far?"
    ];
    return questions[Math.floor(Math.random() * questions.length)];
  }
  
  private generateImplicationQuestion(): string {
    const questions = [
      "How's this affecting your work?",
      "What are you missing out on?",
      "Is it getting worse?",
      "How's this impacting your life?"
    ];
    return questions[Math.floor(Math.random() * questions.length)];
  }
  
  private generateNeedPayoffQuestion(): string {
    const questions = [
      "What would change if we fixed this?",
      "How would you feel without this problem?",
      "What could you do with more energy?",
      "What's this solution worth to you?"
    ];
    return questions[Math.floor(Math.random() * questions.length)];
  }
  
  // Update state based on conversation progress
  updateState(userMessage: string, assistantResponse: string): PsychologyState {
    const analysis = this.analyzeMessage(userMessage);
    
    // Update pain points
    this.state.painPoints = [...new Set([...this.state.painPoints, ...analysis.painIndicators])];
    
    // Update engagement level
    if (analysis.buyingSignals.length > 0) {
      this.state.engagementLevel = Math.min(10, this.state.engagementLevel + 1);
    }
    
    // Track objections
    this.state.objections = [...new Set([...this.state.objections, ...analysis.objectionIndicators])];
    
    // Update qualification score
    this.updateQualificationScore(analysis);
    
    // Check for phase progression
    this.checkPhaseProgression(analysis);
    
    // Track microcommitments (any positive response)
    if (this.detectMicrocommitment(userMessage)) {
      this.state.microcommitments.push(userMessage.substring(0, 50));
    }
    
    return this.state;
  }
  
  private updateQualificationScore(analysis: any): void {
    let score = this.state.qualificationScore;
    
    // Budget indicators
    if (analysis.buyingSignals.includes('how much') || analysis.buyingSignals.includes('price')) {
      score += 15;
    }
    
    // Authority indicators (decision maker)
    const authorityKeywords = ['i need', 'i want', 'my goal', 'i\'m looking'];
    if (authorityKeywords.some(keyword => analysis.buyingSignals.includes(keyword))) {
      score += 10;
    }
    
    // Need indicators
    score += analysis.painIndicators.length * 5;
    
    // Timeline indicators
    score += analysis.urgencyLevel * 2;
    
    this.state.qualificationScore = Math.min(100, score);
  }
  
  private checkPhaseProgression(analysis: any): void {
    const { phase, qualificationScore, microcommitments } = this.state;
    
    // Phase progression logic
    switch (phase) {
      case ConversationPhase.GREETING:
        if (analysis.painIndicators.length > 0) {
          this.state.phase = ConversationPhase.SITUATION;
        }
        break;
        
      case ConversationPhase.SITUATION:
        if (analysis.painIndicators.length >= 2 || this.state.timeInPhase > 120) {
          this.state.phase = ConversationPhase.PROBLEM;
        }
        break;
        
      case ConversationPhase.PROBLEM:
        if (qualificationScore > 30 && microcommitments.length >= 2) {
          this.state.phase = ConversationPhase.IMPLICATION;
        }
        break;
        
      case ConversationPhase.IMPLICATION:
        if (qualificationScore > 50 && microcommitments.length >= 3) {
          this.state.phase = ConversationPhase.NEED_PAYOFF;
        }
        break;
        
      case ConversationPhase.NEED_PAYOFF:
        if (qualificationScore > 70 || analysis.buyingSignals.length >= 2) {
          this.state.phase = ConversationPhase.CLOSER;
          this.state.readyForClose = true;
        }
        break;
    }
  }
  
  private detectMicrocommitment(message: string): boolean {
    const commitmentIndicators = [
      'yes', 'yeah', 'sure', 'okay', 'right', 'exactly', 'that\'s right',
      'i agree', 'makes sense', 'true', 'definitely', 'absolutely'
    ];
    const lower = message.toLowerCase();
    return commitmentIndicators.some(indicator => lower.includes(indicator));
  }
  
  // Generate psychological triggers for response enhancement
  generatePsychologicalTriggers(): {
    scarcity?: string;
    socialProof?: string;
    authority?: string;
    reciprocity?: string;
  } {
    const triggers: any = {};
    
    if (this.state.qualificationScore > 60) {
      triggers.scarcity = "We have limited appointment slots this week - only 3 remaining";
    }
    
    if (this.state.phase === ConversationPhase.NEED_PAYOFF) {
      triggers.socialProof = "Over 500 professionals like you have transformed their health with us";
    }
    
    if (this.state.objections.length > 0) {
      triggers.authority = "Our medical team includes consultants from top London hospitals";
    }
    
    if (this.state.microcommitments.length >= 2) {
      triggers.reciprocity = "Since you've taken the time to explore this, I can offer you a complimentary consultation upgrade";
    }
    
    return triggers;
  }
  
  // Handle objections with preemptive solutions
  handleObjection(objection: string): string {
    const objectionMap: Record<string, string> = {
      'expensive': "I understand investment is a consideration. What most people find is the cost of not addressing this far exceeds the investment in fixing it. Plus, as a first-time customer, I can offer you a 10% discount.",
      'think about it': "Of course, this is an important decision. While you're considering it, I can reserve a consultation slot for you that you can confirm or cancel later. Fair?",
      'side effects': "That's a smart question. Our treatments are performed by qualified medical professionals who will discuss all aspects during your consultation, ensuring complete safety.",
      'not sure': "I appreciate your honesty. That's why we offer a free consultation - so you can make an informed decision with no pressure. Would that help?",
      'research': "Absolutely, being informed is important. I can send you detailed information about our treatments and success stories. What specific aspects would you like to know more about?"
    };
    
    for (const [key, response] of Object.entries(objectionMap)) {
      if (objection.toLowerCase().includes(key)) {
        return response;
      }
    }
    
    return "I understand your concern. Let me address that specifically for you.";
  }
  
  // Determine if ready for close attempt
  shouldAttemptClose(): boolean {
    return (
      this.state.readyForClose ||
      this.state.qualificationScore > 75 ||
      (this.state.microcommitments.length >= 4 && this.state.objections.length === 0) ||
      this.state.phase === ConversationPhase.CLOSER
    );
  }
  
  // Generate closing statement - guide to WhatsApp, not direct booking
  generateClosingStatement(): string {
    const closingStatements = [
      "Would you like to discuss booking options with our team?",
      "Ready to take the next step? I can connect you with our booking team.",
      "Shall I help you get in touch with our team to schedule?",
      "Want me to connect you with someone who can book your consultation?"
    ];
    
    return closingStatements[Math.floor(Math.random() * closingStatements.length)];
  }
  
  getState(): PsychologyState {
    return this.state;
  }
  
  // Calculate conversation stage for UI display
  getConversationStage(): string {
    const { phase, qualificationScore } = this.state;
    
    if (phase === ConversationPhase.GREETING) return 'greeting';
    if (phase === ConversationPhase.SITUATION) return 'discovery';
    if (phase === ConversationPhase.PROBLEM) return 'assessment';
    if (phase === ConversationPhase.IMPLICATION) return 'education';
    if (phase === ConversationPhase.NEED_PAYOFF) return 'recommendation';
    if (phase === ConversationPhase.CLOSER) return 'booking';
    if (phase === ConversationPhase.BOOKED) return 'confirmed';
    
    return 'conversation';
  }
}

// Conversion optimization helpers
export class ConversionOptimizer {
  // Triple Touch System implementation
  static determineTouchType(messageCount: number): 'awareness' | 'education' | 'decision' {
    if (messageCount <= 3) return 'awareness';
    if (messageCount <= 7) return 'education';
    return 'decision';
  }
  
  // Generate value stacking statements
  static generateValueStack(service: string): string[] {
    const stacks: Record<string, string[]> = {
      'prp': [
        'Natural treatment using your own blood',
        'No downtime required',
        'Results last 12-18 months',
        'Clinically proven effectiveness',
        'Performed by certified specialists'
      ],
      'botox': [
        'Takes just 15 minutes',
        'Results visible in 3-5 days',
        'Lasts 3-4 months',
        'Natural-looking results',
        'Pain-free with numbing cream'
      ],
      'blood-test': [
        'Comprehensive health insights',
        'Same-day results available',
        'Personalized health plan included',
        'Doctor consultation to explain results',
        'Track progress over time'
      ]
    };
    
    return stacks[service] || [];
  }
  
  // Urgency creation based on context
  static createUrgency(context: any): string {
    const urgencyStatements = [
      "Limited slots available this week",
      "Special pricing ends Friday",
      "Only 2 consultations remaining today",
      "New patient slots filling quickly",
      "Early bird discount available for morning appointments"
    ];
    
    return urgencyStatements[Math.floor(Math.random() * urgencyStatements.length)];
  }
  
  // Social proof generation
  static generateSocialProof(): string {
    const proofs = [
      "Join 500+ satisfied customers this month",
      "4.9★ rating from over 1,000 reviews",
      "Recommended by 9 out of 10 patients",
      "Featured in The Times Health Section",
      "Trusted by London's top professionals"
    ];
    
    return proofs[Math.floor(Math.random() * proofs.length)];
  }
}

export default SalesPsychologyEngine;