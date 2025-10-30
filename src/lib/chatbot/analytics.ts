// Conversion Analytics & Tracking System
import { ConversationPhase } from './sales-psychology';

export interface ConversionMetrics {
  sessionId: string;
  timestamp: Date;
  phase: ConversationPhase;
  qualificationScore: number;
  engagementLevel: number;
  conversionProbability: number;
  bantScore: {
    overall: number;
    budget: number;
    authority: number;
    need: number;
    timeline: number;
  };
  messageCount: number;
  duration: number; // milliseconds
  painPoints: string[];
  objections: string[];
  microcommitments: number;
  outcome?: 'converted' | 'dropped' | 'qualified' | 'unqualified';
  dropOffPoint?: ConversationPhase;
  conversionValue?: number;
}

export interface FunnelMetrics {
  totalSessions: number;
  phaseConversion: {
    greeting_to_situation: number;
    situation_to_problem: number;
    problem_to_implication: number;
    implication_to_need: number;
    need_to_closer: number;
    closer_to_booked: number;
  };
  averageQualificationScore: number;
  averageEngagement: number;
  conversionRate: number;
  averageTimeToConversion: number;
  topPainPoints: Array<{ point: string; count: number }>;
  topObjections: Array<{ objection: string; count: number }>;
}

export class ConversionAnalytics {
  private metrics: Map<string, ConversionMetrics> = new Map();
  
  // Track conversion event
  trackConversion(metrics: ConversionMetrics): void {
    this.metrics.set(metrics.sessionId, metrics);
    
    // Log to console in development
    if (process.env.NODE_ENV === 'development') {
      console.log('🎯 Conversion Tracked:', {
        sessionId: metrics.sessionId,
        phase: metrics.phase,
        qualificationScore: metrics.qualificationScore,
        conversionProbability: metrics.conversionProbability,
        outcome: metrics.outcome
      });
    }
    
    // In production, this would send to analytics service
    if (process.env.NODE_ENV === 'production') {
      this.sendToAnalytics(metrics);
    }
  }
  
  // Track drop-off event
  trackDropOff(sessionId: string, phase: ConversationPhase, reason?: string): void {
    const existingMetrics = this.metrics.get(sessionId);
    if (existingMetrics) {
      existingMetrics.outcome = 'dropped';
      existingMetrics.dropOffPoint = phase;
      
      console.log('📉 Drop-off Tracked:', {
        sessionId,
        phase,
        reason,
        qualificationScore: existingMetrics.qualificationScore
      });
      
      // Trigger follow-up based on drop-off point
      this.triggerFollowUp(sessionId, phase, existingMetrics);
    }
  }
  
  // Calculate funnel metrics
  calculateFunnelMetrics(): FunnelMetrics {
    const allMetrics = Array.from(this.metrics.values());
    
    // Phase conversion rates
    const phaseTransitions = {
      greeting_to_situation: 0,
      situation_to_problem: 0,
      problem_to_implication: 0,
      implication_to_need: 0,
      need_to_closer: 0,
      closer_to_booked: 0
    };
    
    const phaseCounts: Record<string, number> = {};
    
    allMetrics.forEach(m => {
      const phase = m.phase;
      phaseCounts[phase] = (phaseCounts[phase] || 0) + 1;
    });
    
    // Calculate conversion rates between phases
    const calculateRate = (from: string, to: string): number => {
      const fromCount = phaseCounts[from] || 0;
      const toCount = phaseCounts[to] || 0;
      return fromCount > 0 ? (toCount / fromCount) * 100 : 0;
    };
    
    phaseTransitions.greeting_to_situation = calculateRate('greeting', 'situation');
    phaseTransitions.situation_to_problem = calculateRate('situation', 'problem');
    phaseTransitions.problem_to_implication = calculateRate('problem', 'implication');
    phaseTransitions.implication_to_need = calculateRate('implication', 'need_payoff');
    phaseTransitions.need_to_closer = calculateRate('need_payoff', 'closer');
    phaseTransitions.closer_to_booked = calculateRate('closer', 'booked');
    
    // Aggregate pain points and objections
    const painPointCounts: Record<string, number> = {};
    const objectionCounts: Record<string, number> = {};
    
    allMetrics.forEach(m => {
      m.painPoints.forEach(point => {
        painPointCounts[point] = (painPointCounts[point] || 0) + 1;
      });
      m.objections.forEach(objection => {
        objectionCounts[objection] = (objectionCounts[objection] || 0) + 1;
      });
    });
    
    // Convert to sorted arrays
    const topPainPoints = Object.entries(painPointCounts)
      .map(([point, count]) => ({ point, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);
    
    const topObjections = Object.entries(objectionCounts)
      .map(([objection, count]) => ({ objection, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);
    
    // Calculate averages
    const avgQualification = allMetrics.reduce((sum, m) => sum + m.qualificationScore, 0) / allMetrics.length;
    const avgEngagement = allMetrics.reduce((sum, m) => sum + m.engagementLevel, 0) / allMetrics.length;
    const conversions = allMetrics.filter(m => m.outcome === 'converted').length;
    const conversionRate = (conversions / allMetrics.length) * 100;
    
    const convertedMetrics = allMetrics.filter(m => m.outcome === 'converted');
    const avgTimeToConversion = convertedMetrics.length > 0 ?
      convertedMetrics.reduce((sum, m) => sum + m.duration, 0) / convertedMetrics.length : 0;
    
    return {
      totalSessions: allMetrics.length,
      phaseConversion: phaseTransitions,
      averageQualificationScore: avgQualification,
      averageEngagement: avgEngagement,
      conversionRate,
      averageTimeToConversion: avgTimeToConversion,
      topPainPoints,
      topObjections
    };
  }
  
  // A/B Testing Support
  trackVariant(sessionId: string, variant: 'control' | 'enhanced', feature: string): void {
    const metrics = this.metrics.get(sessionId);
    if (metrics) {
      // Add variant tracking
      (metrics as any).variant = variant;
      (metrics as any).feature = feature;
    }
  }
  
  // Get A/B test results
  getABTestResults(feature: string): {
    control: { sessions: number; conversions: number; rate: number };
    enhanced: { sessions: number; conversions: number; rate: number };
    winner: 'control' | 'enhanced' | 'inconclusive';
    confidence: number;
  } {
    const allMetrics = Array.from(this.metrics.values());
    
    const control = allMetrics.filter((m: any) => m.feature === feature && m.variant === 'control');
    const enhanced = allMetrics.filter((m: any) => m.feature === feature && m.variant === 'enhanced');
    
    const controlConversions = control.filter(m => m.outcome === 'converted').length;
    const enhancedConversions = enhanced.filter(m => m.outcome === 'converted').length;
    
    const controlRate = control.length > 0 ? (controlConversions / control.length) * 100 : 0;
    const enhancedRate = enhanced.length > 0 ? (enhancedConversions / enhanced.length) * 100 : 0;
    
    // Simple confidence calculation (would use proper statistical test in production)
    const sampleSize = Math.min(control.length, enhanced.length);
    const confidence = Math.min(95, sampleSize * 2); // Simplified confidence score
    
    let winner: 'control' | 'enhanced' | 'inconclusive' = 'inconclusive';
    if (confidence > 80) {
      if (enhancedRate > controlRate * 1.1) winner = 'enhanced';
      else if (controlRate > enhancedRate * 1.1) winner = 'control';
    }
    
    return {
      control: { sessions: control.length, conversions: controlConversions, rate: controlRate },
      enhanced: { sessions: enhanced.length, conversions: enhancedConversions, rate: enhancedRate },
      winner,
      confidence
    };
  }
  
  // Real-time conversion alerts
  checkConversionThresholds(metrics: ConversionMetrics): {
    alert: boolean;
    type: 'hot_lead' | 'at_risk' | 'high_value' | null;
    message: string;
  } {
    // Hot lead alert
    if (metrics.qualificationScore > 80 && metrics.conversionProbability > 75) {
      return {
        alert: true,
        type: 'hot_lead',
        message: `🔥 Hot lead detected! Score: ${metrics.qualificationScore}, Probability: ${metrics.conversionProbability}%`
      };
    }
    
    // At risk alert
    if (metrics.objections.length > 2 && metrics.microcommitments < 2) {
      return {
        alert: true,
        type: 'at_risk',
        message: `⚠️ At-risk conversation: ${metrics.objections.length} objections, low engagement`
      };
    }
    
    // High value alert
    if (metrics.bantScore.budget > 80 && metrics.bantScore.need > 70) {
      return {
        alert: true,
        type: 'high_value',
        message: `💎 High-value prospect: Budget score ${metrics.bantScore.budget}, Need score ${metrics.bantScore.need}`
      };
    }
    
    return { alert: false, type: null, message: '' };
  }
  
  // Send metrics to external analytics service
  private async sendToAnalytics(metrics: ConversionMetrics): Promise<void> {
    // Integration with Google Analytics, Mixpanel, Amplitude, etc.
    try {
      // Example: Send to Google Analytics 4
      if (typeof window !== 'undefined' && (window as any).gtag) {
        (window as any).gtag('event', 'chatbot_conversion', {
          session_id: metrics.sessionId,
          phase: metrics.phase,
          qualification_score: metrics.qualificationScore,
          conversion_probability: metrics.conversionProbability,
          outcome: metrics.outcome,
          value: metrics.conversionValue
        });
      }
      
      // Example: Send to internal API
      await fetch('/api/analytics/conversion', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(metrics)
      });
    } catch (error) {
      console.error('Failed to send analytics:', error);
    }
  }
  
  // Trigger automated follow-up based on drop-off
  private async triggerFollowUp(sessionId: string, phase: ConversationPhase, metrics: ConversionMetrics): Promise<void> {
    // Determine follow-up strategy based on phase and qualification
    const followUpStrategies: Record<ConversationPhase, any> = {
      [ConversationPhase.GREETING]: {
        delay: 60, // minutes
        channel: 'email',
        template: 'welcome_followup'
      },
      [ConversationPhase.SITUATION]: {
        delay: 24 * 60,
        channel: 'email',
        template: 'education_content'
      },
      [ConversationPhase.PROBLEM]: {
        delay: 48 * 60,
        channel: 'email',
        template: 'problem_solution'
      },
      [ConversationPhase.IMPLICATION]: {
        delay: 24 * 60,
        channel: 'sms',
        template: 'urgency_reminder'
      },
      [ConversationPhase.NEED_PAYOFF]: {
        delay: 12 * 60,
        channel: 'whatsapp',
        template: 'special_offer'
      },
      [ConversationPhase.CLOSER]: {
        delay: 30,
        channel: 'phone',
        template: 'callback_request'
      },
      [ConversationPhase.BOOKED]: {
        delay: 0,
        channel: 'email',
        template: 'booking_confirmation'
      }
    };
    
    const strategy = followUpStrategies[phase];
    if (strategy && metrics.qualificationScore > 40) {
      console.log(`📧 Scheduling follow-up: ${strategy.channel} in ${strategy.delay} minutes`);
      // In production, this would schedule actual follow-ups
    }
  }
  
  // Export metrics for reporting
  exportMetrics(startDate?: Date, endDate?: Date): ConversionMetrics[] {
    let metricsArray = Array.from(this.metrics.values());
    
    if (startDate) {
      metricsArray = metricsArray.filter(m => m.timestamp >= startDate);
    }
    if (endDate) {
      metricsArray = metricsArray.filter(m => m.timestamp <= endDate);
    }
    
    return metricsArray;
  }
  
  // Clear old metrics (data retention)
  clearOldMetrics(daysToKeep: number = 30): void {
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - daysToKeep);
    
    this.metrics.forEach((metrics, sessionId) => {
      if (metrics.timestamp < cutoffDate) {
        this.metrics.delete(sessionId);
      }
    });
  }
}

// Singleton instance
export const analytics = new ConversionAnalytics();