import { ChatAction } from './types';
import { servicesData } from '@/data/servicesData';

export interface ServiceRecommendation {
  service: string;
  reason: string;
  priority: 'primary' | 'secondary';
  action: ChatAction;
}

interface ServiceOption {
  code: string;
  name: string;
  price: string;
  desc: string;
  duration: string;
  tag?: string;
}

export class ServiceRecommender {
  // Map service keys to their display names and keywords
  private static serviceConfig = {
    'blood-tests': {
      displayName: 'Blood Tests',
      keywords: ['blood test', 'blood tests', 'blood work', 'hormone panel', 'vitamin deficiency', 'comprehensive screening', 'lifestyle panel', 'executive panel'],
      icon: '🩸'
    },
    'private-gp': {
      displayName: 'Private GP Consultation',
      keywords: ['gp consultation', 'doctor appointment', 'medical consultation', 'see a doctor', 'private gp'],
      icon: '👨‍⚕️'
    },
    'prp': {
      displayName: 'PRP Treatment',
      keywords: ['prp', 'hair restoration', 'hair loss treatment', 'facial rejuvenation', 'vampire facial'],
      icon: '💉'
    },
    'weight-loss': {
      displayName: 'Weight Loss Program',
      keywords: ['weight loss', 'weight management', 'obesity', 'diet program', 'glp-1', 'ozempic', 'wegovy', 'semaglutide'],
      icon: '⚖️'
    }
  };

  /**
   * Get specific service option based on context and symptoms
   */
  private static getSpecificOption(serviceKey: string, context: string): ServiceOption | null {
    const service = servicesData[serviceKey];
    if (!service || !service.options) return null;

    const contextLower = context.toLowerCase();
    
    // Blood test specific matching
    if (serviceKey === 'blood-tests') {
      if (contextLower.includes('executive') || contextLower.includes('comprehensive') || contextLower.includes('60+')) {
        return service.options.find(opt => opt.code === 'advanced-panel') || service.options[0];
      }
      if (contextLower.includes('hormone') || contextLower.includes('thyroid') || contextLower.includes('testosterone') || 
          contextLower.includes('fatigue') || contextLower.includes('tired') || contextLower.includes('hair loss')) {
        return service.options.find(opt => opt.code === 'lifestyle-hormone') || service.options[0];
      }
      // Default to lifestyle panel
      return service.options.find(opt => opt.code === 'lifestyle-panel') || service.options[0];
    }
    
    // Private GP specific matching
    if (serviceKey === 'private-gp') {
      if (contextLower.includes('urgent') || contextLower.includes('today') || contextLower.includes('same day')) {
        return service.options.find(opt => opt.code === 'gp-same-day') || service.options[0];
      }
      if (contextLower.includes('telephone') || contextLower.includes('phone') || contextLower.includes('call')) {
        return service.options.find(opt => opt.code === 'gp-telephone') || service.options[0];
      }
      if (contextLower.includes('membership') || contextLower.includes('member')) {
        return service.options.find(opt => opt.code === 'gp-member') || service.options[0];
      }
      // Default to telephone consultation for simple cases or when budget is mentioned
      if (contextLower.includes('simple') || contextLower.includes('quick') || contextLower.includes('affordable') || contextLower.includes('budget')) {
        return service.options.find(opt => opt.code === 'gp-telephone') || service.options[0];
      }
      // Default to classic appointment
      return service.options.find(opt => opt.code === 'gp-classic') || service.options[0];
    }
    
    // PRP specific matching
    if (serviceKey === 'prp') {
      if (contextLower.includes('joint') || contextLower.includes('knee') || contextLower.includes('shoulder') || contextLower.includes('hip')) {
        return service.options.find(opt => opt.code === 'joint-prp') || service.options[0];
      }
      if (contextLower.includes('face') || contextLower.includes('facial') || contextLower.includes('skin') || contextLower.includes('vampire')) {
        return service.options.find(opt => opt.code === 'facial-prp') || service.options[0];
      }
      if (contextLower.includes('hair') && contextLower.includes('complete')) {
        return service.options.find(opt => opt.code === 'hair-complete') || service.options[0];
      }
      if (contextLower.includes('hair')) {
        return service.options.find(opt => opt.code === 'hair-prp') || service.options[0];
      }
    }
    
    // Weight loss specific matching
    if (serviceKey === 'weight-loss') {
      if (contextLower.includes('complete') || contextLower.includes('transformation') || contextLower.includes('all inclusive')) {
        return service.options.find(opt => opt.code === 'complete-weight') || service.options[0];
      }
      if (contextLower.includes('glp-1') || contextLower.includes('ozempic') || contextLower.includes('wegovy') || contextLower.includes('semaglutide')) {
        return service.options.find(opt => opt.code === 'glp1-weight') || service.options[0];
      }
      // Default to foundation programme
      return service.options.find(opt => opt.code === 'basic-weight') || service.options[0];
    }
    
    // Default to first option
    return service.options[0];
  }

  /**
   * Extract service recommendations from AI response
   */
  static extractRecommendations(aiResponse: string): ServiceRecommendation[] {
    const recommendations: ServiceRecommendation[] = [];
    const responseLower = aiResponse.toLowerCase();
    
    // Check for each service
    for (const [serviceKey, config] of Object.entries(this.serviceConfig)) {
      const mentioned = config.keywords.some(keyword => responseLower.includes(keyword));
      
      if (mentioned) {
        const specificOption = this.getSpecificOption(serviceKey, aiResponse);
        if (specificOption) {
          recommendations.push({
            service: config.displayName,
            reason: this.extractReason(aiResponse, config.keywords),
            priority: this.isPrimaryRecommendation(aiResponse, config.keywords) ? 'primary' : 'secondary',
            action: {
              type: serviceKey === 'private-gp' ? 'booking' : 'link',
              label: `${specificOption.name}`,
              value: `/services/${serviceKey}`
            }
          });
        }
      }
    }
    
    // If no specific services mentioned but recommendations are offered, default to GP
    if (recommendations.length === 0 && this.isOfferingRecommendations(responseLower)) {
      const gpOption = this.getSpecificOption('private-gp', aiResponse);
      if (gpOption) {
        recommendations.push({
          service: this.serviceConfig['private-gp'].displayName,
          reason: 'Comprehensive assessment',
          priority: 'primary',
          action: {
            type: 'booking',
            label: `${gpOption.name}`,
            value: '/services/private-gp'
          }
        });
      }
    }
    
    return recommendations;
  }

  /**
   * Convert recommendations to chat actions
   */
  static toActions(recommendations: ServiceRecommendation[]): ChatAction[] {
    // Sort by priority and take top 3
    return recommendations
      .sort((a) => a.priority === 'primary' ? -1 : 1)
      .slice(0, 3)
      .map(rec => rec.action);
  }

  private static extractReason(response: string, keywords: string[]): string {
    // Simple reason extraction based on context
    for (const keyword of keywords) {
      const index = response.toLowerCase().indexOf(keyword);
      if (index !== -1) {
        // Extract surrounding context (up to 50 chars before and after)
        const start = Math.max(0, index - 50);
        const end = Math.min(response.length, index + keyword.length + 50);
        const context = response.substring(start, end);
        
        // Clean up and return
        return context.replace(/[.!?].*$/, '').trim();
      }
    }
    return 'Based on your symptoms';
  }

  private static isPrimaryRecommendation(response: string, keywords: string[]): boolean {
    const primaryPhrases = ['recommend', 'suggest starting with', 'best option', 'would benefit from'];
    const responseLower = response.toLowerCase();
    
    return keywords.some(keyword => {
      const keywordIndex = responseLower.indexOf(keyword);
      if (keywordIndex === -1) return false;
      
      // Check if recommendation phrase appears near the keyword
      return primaryPhrases.some(phrase => {
        const phraseIndex = responseLower.indexOf(phrase);
        return phraseIndex !== -1 && Math.abs(phraseIndex - keywordIndex) < 100;
      });
    });
  }

  private static isOfferingRecommendations(response: string): boolean {
    const recommendationPhrases = [
      'recommend',
      'suggest',
      'would benefit',
      'beneficial',
      'good option',
      'consider',
      'based on your symptoms',
      'encourage you to'
    ];
    
    return recommendationPhrases.some(phrase => response.includes(phrase));
  }
}