// BANT Qualification System - Invisible Lead Scoring
// Budget, Authority, Need, Timeline extraction without direct questions

export interface BANTScore {
  budget: {
    score: number;        // 0-100
    indicators: string[];
    estimatedRange?: string;
  };
  authority: {
    score: number;        // 0-100
    indicators: string[];
    isDecisionMaker: boolean;
  };
  need: {
    score: number;        // 0-100
    painLevel: number;    // 1-10
    urgency: number;      // 1-10
    primaryConcerns: string[];
  };
  timeline: {
    score: number;        // 0-100
    urgency: 'immediate' | 'short_term' | 'long_term' | 'exploring';
    triggers: string[];
  };
  overallScore: number;   // 0-100
  isQualified: boolean;
  recommendedAction: string;
}

export class BANTQualificationSystem {
  private conversationHistory: string[] = [];
  private detectedServices: Set<string> = new Set();
  
  constructor() {}
  
  // Analyze message for BANT indicators
  analyzeMessage(message: string, previousMessages: string[] = []): BANTScore {
    this.conversationHistory = [...previousMessages, message];
    const fullConversation = this.conversationHistory.join(' ').toLowerCase();
    
    const budget = this.analyzeBudget(message, fullConversation);
    const authority = this.analyzeAuthority(message, fullConversation);
    const need = this.analyzeNeed(message, fullConversation);
    const timeline = this.analyzeTimeline(message, fullConversation);
    
    // Calculate overall score
    const overallScore = (
      budget.score * 0.25 +
      authority.score * 0.20 +
      need.score * 0.35 +
      timeline.score * 0.20
    );
    
    const isQualified = overallScore >= 60 && need.score >= 50;
    
    return {
      budget,
      authority,
      need,
      timeline,
      overallScore,
      isQualified,
      recommendedAction: this.getRecommendedAction(overallScore, need.score, timeline.urgency)
    };
  }
  
  private analyzeBudget(message: string, fullConversation: string): BANTScore['budget'] {
    const lower = message.toLowerCase();
    const indicators: string[] = [];
    let score = 30; // Base score
    
    // Direct budget indicators
    const budgetKeywords = {
      high: ['whatever it takes', 'money no object', 'best available', 'premium', 'top tier', 'highest quality'],
      medium: ['reasonable', 'fair price', 'value', 'worth it', 'investment', 'can afford'],
      low: ['budget', 'cheap', 'affordable', 'economic', 'cost-effective', 'save money'],
      inquiry: ['how much', 'cost', 'price', 'payment plan', 'insurance', 'finance']
    };
    
    // Check for high budget indicators
    budgetKeywords.high.forEach(keyword => {
      if (lower.includes(keyword)) {
        indicators.push(`High budget: "${keyword}"`);
        score += 20;
      }
    });
    
    // Check for medium budget indicators
    budgetKeywords.medium.forEach(keyword => {
      if (lower.includes(keyword)) {
        indicators.push(`Medium budget: "${keyword}"`);
        score += 10;
      }
    });
    
    // Check for low budget indicators (negative scoring)
    budgetKeywords.low.forEach(keyword => {
      if (lower.includes(keyword)) {
        indicators.push(`Budget conscious: "${keyword}"`);
        score -= 10;
      }
    });
    
    // Price inquiry shows buying intent
    budgetKeywords.inquiry.forEach(keyword => {
      if (lower.includes(keyword)) {
        indicators.push(`Price inquiry: "${keyword}"`);
        score += 15;
      }
    });
    
    // Service-specific budget analysis
    const premiumServices = ['platinum', 'executive', 'comprehensive', 'full', 'complete', 'advanced'];
    premiumServices.forEach(service => {
      if (lower.includes(service)) {
        indicators.push(`Premium service interest: "${service}"`);
        score += 15;
      }
    });
    
    // Professional indicators (usually higher budget)
    const professionalIndicators = ['executive', 'ceo', 'director', 'manager', 'business owner', 'entrepreneur'];
    professionalIndicators.forEach(indicator => {
      if (fullConversation.includes(indicator)) {
        indicators.push(`Professional role: "${indicator}"`);
        score += 10;
      }
    });
    
    // Location indicators (certain areas indicate higher budget)
    const premiumLocations = ['mayfair', 'chelsea', 'kensington', 'knightsbridge', 'belgravia'];
    premiumLocations.forEach(location => {
      if (fullConversation.includes(location)) {
        indicators.push(`Premium location: "${location}"`);
        score += 10;
      }
    });
    
    // Estimate budget range based on score
    let estimatedRange = 'Unknown';
    if (score >= 70) estimatedRange = '£500+ per treatment';
    else if (score >= 50) estimatedRange = '£200-500 per treatment';
    else if (score >= 30) estimatedRange = '£100-200 per treatment';
    else estimatedRange = 'Budget conscious';
    
    return {
      score: Math.min(100, Math.max(0, score)),
      indicators,
      estimatedRange
    };
  }
  
  private analyzeAuthority(message: string, fullConversation: string): BANTScore['authority'] {
    const lower = message.toLowerCase();
    const indicators: string[] = [];
    let score = 50; // Base score - assume they have some authority
    
    // Decision maker indicators
    const decisionMakerPhrases = [
      'i want', 'i need', 'i\'m looking', 'i\'ve decided', 'i\'m ready',
      'my goal', 'my priority', 'i prefer', 'i choose', 'book me'
    ];
    
    let isDecisionMaker = false;
    decisionMakerPhrases.forEach(phrase => {
      if (lower.includes(phrase)) {
        indicators.push(`Decision maker: "${phrase}"`);
        score += 10;
        isDecisionMaker = true;
      }
    });
    
    // Non-decision maker indicators
    const nonDecisionPhrases = [
      'my husband', 'my wife', 'my partner', 'need to check with',
      'need to ask', 'let me discuss', 'family decision', 'my doctor said'
    ];
    
    nonDecisionPhrases.forEach(phrase => {
      if (lower.includes(phrase)) {
        indicators.push(`Needs consultation: "${phrase}"`);
        score -= 15;
        isDecisionMaker = false;
      }
    });
    
    // Research phase indicators (lower authority to purchase immediately)
    const researchPhrases = [
      'just looking', 'researching', 'comparing options', 'gathering information',
      'preliminary', 'initial inquiry', 'exploring'
    ];
    
    researchPhrases.forEach(phrase => {
      if (lower.includes(phrase)) {
        indicators.push(`Research phase: "${phrase}"`);
        score -= 10;
      }
    });
    
    // Immediate action indicators
    const actionPhrases = [
      'book now', 'schedule today', 'available tomorrow', 'urgent',
      'asap', 'immediately', 'right away'
    ];
    
    actionPhrases.forEach(phrase => {
      if (lower.includes(phrase)) {
        indicators.push(`Ready to act: "${phrase}"`);
        score += 15;
        isDecisionMaker = true;
      }
    });
    
    return {
      score: Math.min(100, Math.max(0, score)),
      indicators,
      isDecisionMaker
    };
  }
  
  private analyzeNeed(message: string, fullConversation: string): BANTScore['need'] {
    const lower = message.toLowerCase();
    const primaryConcerns: string[] = [];
    let score = 0;
    let painLevel = 0;
    let urgency = 0;
    
    // Health concern categories with severity weights
    const healthConcerns = {
      severe: {
        keywords: ['severe', 'extreme', 'unbearable', 'crisis', 'emergency', 'desperate'],
        weight: 30,
        painValue: 9
      },
      high: {
        keywords: ['chronic', 'constant', 'persistent', 'ongoing', 'daily', 'always'],
        weight: 25,
        painValue: 7
      },
      moderate: {
        keywords: ['frequent', 'regular', 'often', 'bothersome', 'annoying', 'interfering'],
        weight: 20,
        painValue: 5
      },
      low: {
        keywords: ['occasional', 'sometimes', 'minor', 'slight', 'mild'],
        weight: 10,
        painValue: 3
      }
    };
    
    // Check severity levels
    Object.entries(healthConcerns).forEach(([level, config]) => {
      config.keywords.forEach(keyword => {
        if (lower.includes(keyword)) {
          score += config.weight;
          painLevel = Math.max(painLevel, config.painValue);
          primaryConcerns.push(`${level} severity: "${keyword}"`);
        }
      });
    });
    
    // Specific symptoms/conditions
    const symptoms = {
      aesthetic: ['wrinkles', 'aging', 'lines', 'sagging', 'spots', 'scars'],
      medical: ['pain', 'fatigue', 'insomnia', 'anxiety', 'depression', 'stress'],
      wellness: ['energy', 'performance', 'vitality', 'health', 'wellness', 'prevention'],
      specific: ['hair loss', 'weight', 'hormone', 'testosterone', 'menopause']
    };
    
    Object.entries(symptoms).forEach(([category, keywords]) => {
      keywords.forEach(keyword => {
        if (lower.includes(keyword)) {
          score += 15;
          primaryConcerns.push(`${category}: "${keyword}"`);
        }
      });
    });
    
    // Impact on life indicators
    const impactPhrases = [
      'affecting my work', 'ruining my life', 'can\'t sleep', 'missing out',
      'holding me back', 'preventing me', 'stopping me', 'interfering with'
    ];
    
    impactPhrases.forEach(phrase => {
      if (lower.includes(phrase)) {
        score += 20;
        painLevel = Math.max(painLevel, 6);
        urgency = Math.max(urgency, 7);
        primaryConcerns.push(`Life impact: "${phrase}"`);
      }
    });
    
    // Duration indicators
    const durationIndicators = {
      'years': { weight: 25, urgencyValue: 8 },
      'months': { weight: 20, urgencyValue: 6 },
      'weeks': { weight: 15, urgencyValue: 4 },
      'days': { weight: 10, urgencyValue: 3 }
    };
    
    Object.entries(durationIndicators).forEach(([duration, config]) => {
      if (lower.includes(duration)) {
        score += config.weight;
        urgency = Math.max(urgency, config.urgencyValue);
        primaryConcerns.push(`Duration: ${duration}`);
      }
    });
    
    // Failed previous attempts
    const failedAttempts = ['tried everything', 'nothing works', 'failed', 'didn\'t work', 'no success'];
    failedAttempts.forEach(phrase => {
      if (lower.includes(phrase)) {
        score += 20;
        urgency = Math.max(urgency, 8);
        primaryConcerns.push(`Previous failures: "${phrase}"`);
      }
    });
    
    // Set minimum values
    if (primaryConcerns.length > 0) {
      score = Math.max(score, 30);
      painLevel = Math.max(painLevel, 3);
      urgency = Math.max(urgency, 3);
    }
    
    return {
      score: Math.min(100, score),
      painLevel: Math.min(10, painLevel),
      urgency: Math.min(10, urgency),
      primaryConcerns
    };
  }
  
  private analyzeTimeline(message: string, fullConversation: string): BANTScore['timeline'] {
    const lower = message.toLowerCase();
    const triggers: string[] = [];
    let score = 30; // Base score
    let urgency: 'immediate' | 'short_term' | 'long_term' | 'exploring' = 'exploring';
    
    // Immediate timeline indicators
    const immediateIndicators = [
      'today', 'tomorrow', 'this week', 'urgent', 'asap', 'immediately',
      'right now', 'as soon as', 'emergency', 'quickly'
    ];
    
    immediateIndicators.forEach(indicator => {
      if (lower.includes(indicator)) {
        triggers.push(`Immediate: "${indicator}"`);
        score += 25;
        urgency = 'immediate';
      }
    });
    
    // Short-term indicators (1-4 weeks)
    const shortTermIndicators = [
      'next week', 'this month', 'soon', 'coming weeks', 'shortly'
    ];
    
    shortTermIndicators.forEach(indicator => {
      if (lower.includes(indicator)) {
        triggers.push(`Short term: "${indicator}"`);
        score += 15;
        if (urgency !== 'immediate') urgency = 'short_term';
      }
    });
    
    // Long-term indicators (1-3 months)
    const longTermIndicators = [
      'next month', 'few months', 'planning', 'considering', 'future'
    ];
    
    longTermIndicators.forEach(indicator => {
      if (lower.includes(indicator)) {
        triggers.push(`Long term: "${indicator}"`);
        score += 5;
        if (urgency === 'exploring') urgency = 'long_term';
      }
    });
    
    // Event-driven timeline
    const eventIndicators = [
      'wedding', 'holiday', 'vacation', 'birthday', 'anniversary', 'event',
      'photo shoot', 'reunion', 'conference', 'meeting'
    ];
    
    eventIndicators.forEach(event => {
      if (lower.includes(event)) {
        triggers.push(`Event driven: "${event}"`);
        score += 20;
        if (urgency === 'exploring') urgency = 'short_term';
      }
    });
    
    // Progression indicators
    const progressionIndicators = [
      'getting worse', 'deteriorating', 'progressing', 'spreading', 'increasing'
    ];
    
    progressionIndicators.forEach(indicator => {
      if (lower.includes(indicator)) {
        triggers.push(`Progression concern: "${indicator}"`);
        score += 20;
        if (urgency === 'exploring' || urgency === 'long_term') urgency = 'short_term';
      }
    });
    
    // Research/exploration indicators (negative scoring)
    const explorationIndicators = [
      'just looking', 'researching', 'maybe later', 'not sure when', 'someday'
    ];
    
    explorationIndicators.forEach(indicator => {
      if (lower.includes(indicator)) {
        triggers.push(`Exploration: "${indicator}"`);
        score -= 15;
        urgency = 'exploring';
      }
    });
    
    return {
      score: Math.min(100, Math.max(0, score)),
      urgency,
      triggers
    };
  }
  
  private getRecommendedAction(overallScore: number, needScore: number, timeline: string): string {
    if (overallScore >= 75 && timeline === 'immediate') {
      return 'HOT LEAD: Immediate booking attempt. Offer same-day consultation.';
    } else if (overallScore >= 60 && needScore >= 70) {
      return 'QUALIFIED: Present solution and create urgency. Offer limited-time incentive.';
    } else if (overallScore >= 50) {
      return 'NURTURE: Build value and address concerns. Schedule follow-up.';
    } else if (needScore >= 60) {
      return 'EDUCATE: High need but low qualification. Focus on building trust and authority.';
    } else {
      return 'EXPLORE: Gather more information. Ask discovery questions.';
    }
  }
  
  // Generate intelligent questions based on missing BANT data
  generateQualificationQuestion(score: BANTScore): string {
    const questions: { condition: boolean; question: string; priority: number }[] = [];
    
    // Budget discovery questions (if budget score is low)
    if (score.budget.score < 50) {
      questions.push({
        condition: true,
        question: "To help me recommend the best solution for you, what level of investment makes sense for your health goals?",
        priority: 2
      });
    }
    
    // Authority confirmation (if authority is unclear)
    if (score.authority.score < 60 && !score.authority.isDecisionMaker) {
      questions.push({
        condition: true,
        question: "Are you exploring this for yourself, or would you like information to share with someone?",
        priority: 3
      });
    }
    
    // Need validation (if need is unclear)
    if (score.need.score < 40) {
      questions.push({
        condition: true,
        question: "What specific health or aesthetic goals are you hoping to achieve?",
        priority: 1
      });
    }
    
    // Timeline extraction (if timeline is vague)
    if (score.timeline.score < 50) {
      questions.push({
        condition: true,
        question: "When would you ideally like to see results? Is there a specific event or timeline you're working towards?",
        priority: 2
      });
    }
    
    // Sort by priority and return the most important question
    questions.sort((a, b) => a.priority - b.priority);
    return questions.length > 0 ? questions[0].question : '';
  }
  
  // Calculate lead score for CRM integration
  calculateLeadScore(bant: BANTScore): {
    score: number;
    grade: 'A' | 'B' | 'C' | 'D';
    priority: 'high' | 'medium' | 'low';
    nextAction: string;
  } {
    const score = bant.overallScore;
    
    let grade: 'A' | 'B' | 'C' | 'D';
    let priority: 'high' | 'medium' | 'low';
    
    if (score >= 80) {
      grade = 'A';
      priority = 'high';
    } else if (score >= 60) {
      grade = 'B';
      priority = 'high';
    } else if (score >= 40) {
      grade = 'C';
      priority = 'medium';
    } else {
      grade = 'D';
      priority = 'low';
    }
    
    // Adjust priority based on timeline
    if (bant.timeline.urgency === 'immediate') {
      priority = 'high';
    } else if (bant.timeline.urgency === 'exploring' && priority === 'high') {
      priority = 'medium';
    }
    
    const nextAction = this.determineNextAction(bant);
    
    return { score, grade, priority, nextAction };
  }
  
  private determineNextAction(bant: BANTScore): string {
    if (bant.isQualified && bant.timeline.urgency === 'immediate') {
      return 'Call within 1 hour';
    } else if (bant.isQualified) {
      return 'Send personalized offer within 24 hours';
    } else if (bant.need.score > 60) {
      return 'Nurture with educational content';
    } else {
      return 'Add to long-term nurture campaign';
    }
  }
}

export default BANTQualificationSystem;