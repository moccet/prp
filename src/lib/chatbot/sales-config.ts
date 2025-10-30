// Sales Psychology Configuration
// Control the aggressiveness and behavior of the sales optimization features

export interface SalesPsychologyConfig {
  enabled: boolean;
  features: {
    spinMethodology: boolean;
    bantQualification: boolean;
    psychologicalTriggers: boolean;
    objectionHandling: boolean;
    microcommitments: boolean;
    urgencyCreation: boolean;
    socialProof: boolean;
    valueStacking: boolean;
    followUpAutomation: boolean;
  };
  
  aggressiveness: {
    overall: 'soft' | 'balanced' | 'assertive';
    qualificationThreshold: number;      // Min score to attempt close (0-100)
    closingAttemptThreshold: number;     // Min probability to close (0-100)
    discountOfferThreshold: number;      // Min objection count before discount
    urgencyMessageFrequency: number;     // Messages between urgency prompts
  };
  
  messaging: {
    useSocialProof: boolean;
    socialProofMessages: string[];
    useScarcity: boolean;
    scarcityMessages: string[];
    useAuthority: boolean;
    authorityMessages: string[];
    useReciprocity: boolean;
    reciprocityMessages: string[];
  };
  
  qualification: {
    minBudgetScore: number;        // Minimum budget score to qualify
    minNeedScore: number;           // Minimum need score to qualify
    minOverallScore: number;        // Minimum overall BANT score
    autoDisqualifyKeywords: string[];
  };
  
  closing: {
    techniques: Array<'two-choice' | 'assumptive' | 'urgency' | 'trial' | 'summary'>;
    maxAttemptsPerSession: number;
    backoffStrategy: 'none' | 'gradual' | 'immediate';
  };
  
  analytics: {
    trackingEnabled: boolean;
    detailedLogging: boolean;
    exportMetrics: boolean;
    abTesting: boolean;
  };
}

// Default configuration - Balanced approach
export const defaultConfig: SalesPsychologyConfig = {
  enabled: true,
  
  features: {
    spinMethodology: true,
    bantQualification: true,
    psychologicalTriggers: true,
    objectionHandling: true,
    microcommitments: true,
    urgencyCreation: false,  // Start with this off to avoid being pushy
    socialProof: true,
    valueStacking: true,
    followUpAutomation: true
  },
  
  aggressiveness: {
    overall: 'balanced',
    qualificationThreshold: 60,
    closingAttemptThreshold: 70,
    discountOfferThreshold: 2,
    urgencyMessageFrequency: 10
  },
  
  messaging: {
    useSocialProof: true,
    socialProofMessages: [
      "Over 500 professionals trust The Wellness for their health needs",
      "Join thousands who've transformed their health with us",
      "Rated 4.9 stars by over 1,000 satisfied clients"
    ],
    useScarcity: false,  // Start conservative
    scarcityMessages: [
      "We have limited appointment slots this week",
      "Only a few consultation times remaining",
      "Early bird pricing available for morning appointments"
    ],
    useAuthority: true,
    authorityMessages: [
      "Our medical team includes consultants from top London hospitals",
      "Featured in The Times Health Section",
      "Certified by leading medical authorities"
    ],
    useReciprocity: true,
    reciprocityMessages: [
      "Since you've taken the time to explore our services, I can offer you a complimentary consultation upgrade",
      "As a thank you for your interest, here's an exclusive first-time patient discount",
      "I appreciate your questions - let me provide you with our detailed treatment guide"
    ]
  },
  
  qualification: {
    minBudgetScore: 30,
    minNeedScore: 40,
    minOverallScore: 50,
    autoDisqualifyKeywords: ['free', 'no money', 'just looking', 'not interested']
  },
  
  closing: {
    techniques: ['two-choice', 'assumptive'],
    maxAttemptsPerSession: 2,
    backoffStrategy: 'gradual'
  },
  
  analytics: {
    trackingEnabled: true,
    detailedLogging: process.env.NODE_ENV === 'development',
    exportMetrics: true,
    abTesting: false  // Start without A/B testing
  }
};

// Preset configurations
export const presets = {
  // Soft approach - minimal sales pressure
  soft: {
    ...defaultConfig,
    aggressiveness: {
      overall: 'soft' as const,
      qualificationThreshold: 75,
      closingAttemptThreshold: 85,
      discountOfferThreshold: 3,
      urgencyMessageFrequency: 20
    },
    features: {
      ...defaultConfig.features,
      urgencyCreation: false,
      psychologicalTriggers: false
    },
    closing: {
      techniques: ['summary'] as Array<'summary'>,
      maxAttemptsPerSession: 1,
      backoffStrategy: 'immediate' as const
    }
  },
  
  // Balanced approach - moderate sales techniques
  balanced: defaultConfig,
  
  // Assertive approach - full sales optimization
  assertive: {
    ...defaultConfig,
    aggressiveness: {
      overall: 'assertive' as const,
      qualificationThreshold: 50,
      closingAttemptThreshold: 60,
      discountOfferThreshold: 1,
      urgencyMessageFrequency: 5
    },
    features: {
      spinMethodology: true,
      bantQualification: true,
      psychologicalTriggers: true,
      objectionHandling: true,
      microcommitments: true,
      urgencyCreation: true,
      socialProof: true,
      valueStacking: true,
      followUpAutomation: true
    },
    messaging: {
      ...defaultConfig.messaging,
      useScarcity: true
    },
    closing: {
      techniques: ['two-choice', 'assumptive', 'urgency', 'trial'] as Array<'two-choice' | 'assumptive' | 'urgency' | 'trial'>,
      maxAttemptsPerSession: 3,
      backoffStrategy: 'none' as const
    }
  }
};

// Configuration manager
export class SalesConfigManager {
  private config: SalesPsychologyConfig;
  
  constructor(initialConfig?: Partial<SalesPsychologyConfig>) {
    this.config = { ...defaultConfig, ...initialConfig };
  }
  
  // Get current configuration
  getConfig(): SalesPsychologyConfig {
    return this.config;
  }
  
  // Update configuration
  updateConfig(updates: Partial<SalesPsychologyConfig>): void {
    this.config = { ...this.config, ...updates };
  }
  
  // Load preset
  loadPreset(preset: 'soft' | 'balanced' | 'assertive'): void {
    this.config = presets[preset];
  }
  
  // Check if a feature is enabled
  isFeatureEnabled(feature: keyof SalesPsychologyConfig['features']): boolean {
    return this.config.enabled && this.config.features[feature];
  }
  
  // Get aggressiveness level
  getAggressiveness(): 'soft' | 'balanced' | 'assertive' {
    return this.config.aggressiveness.overall;
  }
  
  // Should attempt close based on scores
  shouldAttemptClose(qualificationScore: number, conversionProbability: number): boolean {
    return (
      this.config.enabled &&
      qualificationScore >= this.config.aggressiveness.qualificationThreshold &&
      conversionProbability >= this.config.aggressiveness.closingAttemptThreshold
    );
  }
  
  // Should offer discount based on objections
  shouldOfferDiscount(objectionCount: number): boolean {
    return (
      this.config.enabled &&
      objectionCount >= this.config.aggressiveness.discountOfferThreshold
    );
  }
  
  // Get random psychological trigger message
  getTriggerMessage(type: 'social' | 'scarcity' | 'authority' | 'reciprocity'): string | null {
    const typeMap = {
      social: { enabled: this.config.messaging.useSocialProof, messages: this.config.messaging.socialProofMessages },
      scarcity: { enabled: this.config.messaging.useScarcity, messages: this.config.messaging.scarcityMessages },
      authority: { enabled: this.config.messaging.useAuthority, messages: this.config.messaging.authorityMessages },
      reciprocity: { enabled: this.config.messaging.useReciprocity, messages: this.config.messaging.reciprocityMessages }
    };
    
    const trigger = typeMap[type];
    if (!trigger.enabled || trigger.messages.length === 0) return null;
    
    return trigger.messages[Math.floor(Math.random() * trigger.messages.length)];
  }
  
  // Check if prospect is qualified
  isQualified(bantScore: any): boolean {
    return (
      bantScore.budget.score >= this.config.qualification.minBudgetScore &&
      bantScore.need.score >= this.config.qualification.minNeedScore &&
      bantScore.overallScore >= this.config.qualification.minOverallScore
    );
  }
  
  // Check for auto-disqualification
  shouldAutoDisqualify(message: string): boolean {
    const lower = message.toLowerCase();
    return this.config.qualification.autoDisqualifyKeywords.some(keyword => 
      lower.includes(keyword)
    );
  }
  
  // Get closing technique for current attempt
  getClosingTechnique(attemptNumber: number): string | null {
    const techniques = this.config.closing.techniques;
    if (attemptNumber > this.config.closing.maxAttemptsPerSession) return null;
    
    const index = Math.min(attemptNumber - 1, techniques.length - 1);
    return techniques[index];
  }
  
  // Export configuration for debugging
  exportConfig(): string {
    return JSON.stringify(this.config, null, 2);
  }
  
  // Validate configuration
  validateConfig(): { valid: boolean; errors: string[] } {
    const errors: string[] = [];
    
    if (this.config.aggressiveness.qualificationThreshold < 0 || this.config.aggressiveness.qualificationThreshold > 100) {
      errors.push('Qualification threshold must be between 0 and 100');
    }
    
    if (this.config.aggressiveness.closingAttemptThreshold < 0 || this.config.aggressiveness.closingAttemptThreshold > 100) {
      errors.push('Closing attempt threshold must be between 0 and 100');
    }
    
    if (this.config.closing.maxAttemptsPerSession < 1 || this.config.closing.maxAttemptsPerSession > 5) {
      errors.push('Max closing attempts should be between 1 and 5');
    }
    
    return { valid: errors.length === 0, errors };
  }
}

// Create global instance
export const salesConfig = new SalesConfigManager();

// Environment-based configuration
if (process.env.SALES_PSYCHOLOGY_MODE) {
  const mode = process.env.SALES_PSYCHOLOGY_MODE as 'soft' | 'balanced' | 'assertive';
  salesConfig.loadPreset(mode);
}

// Feature flags from environment
if (process.env.DISABLE_SALES_PSYCHOLOGY === 'true') {
  salesConfig.updateConfig({ enabled: false });
}

if (process.env.ENABLE_URGENCY_MESSAGES === 'true') {
  salesConfig.updateConfig({
    features: { ...salesConfig.getConfig().features, urgencyCreation: true }
  });
}

if (process.env.ENABLE_AB_TESTING === 'true') {
  salesConfig.updateConfig({
    analytics: { ...salesConfig.getConfig().analytics, abTesting: true }
  });
}