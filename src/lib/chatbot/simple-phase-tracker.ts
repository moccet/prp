import { ChatMessage } from './types';

/**
 * Simple phase tracking for the consultation
 * No complex state machines - just natural progression
 */
export class SimplePhaseTracker {
  static getConsultationPhase(messages: ChatMessage[]): {
    stage: 1 | 2 | 3;
    stageName: string;
    progress: number; // 0-100%
  } {
    const userMessages = messages.filter(m => m.role === 'user');
    const assistantMessages = messages.filter(m => m.role === 'assistant');
    const allText = messages.map(m => m.content).join(' ').toLowerCase();
    
    // Track what's been discussed
    const discussed = {
      chiefComplaint: userMessages.length > 0,
      duration: this.hasDiscussed(allText, ['how long', 'duration', 'when did', 'started']),
      severity: this.hasDiscussed(allText, ['how bad', 'severity', 'scale', 'rate your']),
      location: this.hasDiscussed(allText, ['where exactly', 'which part', 'location']),
      character: this.hasDiscussed(allText, ['describe the', 'feels like', 'type of']),
      medications: this.hasDiscussed(allText, ['medication', 'taking any', 'current med']),
      allergies: this.hasDiscussed(allText, ['allerg', 'allergic to']),
      medicalHistory: this.hasDiscussed(allText, ['medical history', 'past medical', 'conditions']),
      triggers: this.hasDiscussed(allText, ['makes it worse', 'triggers', 'aggravates']),
      relief: this.hasDiscussed(allText, ['helps', 'makes it better', 'relief'])
    };
    
    // Calculate progress
    const discussedCount = Object.values(discussed).filter(Boolean).length;
    const totalTopics = Object.keys(discussed).length;
    const progress = Math.round((discussedCount / totalTopics) * 100);
    
    // Determine stage based on natural progression
    if (userMessages.length === 0) {
      return { stage: 1, stageName: 'Starting', progress: 0 };
    }
    
    // Stage 1: Initial Assessment (0-3 exchanges, basic info)
    if (userMessages.length <= 3 || discussedCount <= 3) {
      return { 
        stage: 1, 
        stageName: 'Initial Assessment',
        progress: Math.min(progress, 33)
      };
    }
    
    // Stage 2: Symptom Details (4-7 exchanges, detailed history)
    if (userMessages.length <= 7 || discussedCount <= 6) {
      return { 
        stage: 2, 
        stageName: 'Symptom Details',
        progress: Math.min(progress, 66)
      };
    }
    
    // Stage 3: Ready for Recommendations (8+ exchanges, comprehensive history)
    if ((discussed.medications || discussed.allergies) && 
        discussed.duration && 
        discussedCount >= 7) {
      return { 
        stage: 3, 
        stageName: 'Recommendations',
        progress: Math.max(progress, 67)
      };
    }
    
    // Still gathering details
    return { 
      stage: 2, 
      stageName: 'Symptom Details',
      progress: Math.min(progress, 66)
    };
  }
  
  private static hasDiscussed(text: string, keywords: string[]): boolean {
    return keywords.some(keyword => text.includes(keyword));
  }
  
  /**
   * Get a helpful prompt for what to ask next based on phase
   */
  static getNextTopicHint(messages: ChatMessage[]): string {
    const phase = this.getConsultationPhase(messages);
    const allText = messages.map(m => m.content).join(' ').toLowerCase();
    
    // Priority questions based on what's missing
    if (!this.hasDiscussed(allText, ['how long', 'duration', 'when did'])) {
      return 'duration';
    }
    if (!this.hasDiscussed(allText, ['allerg'])) {
      return 'allergies';
    }
    if (!this.hasDiscussed(allText, ['medicat', 'taking any'])) {
      return 'medications';
    }
    if (!this.hasDiscussed(allText, ['how bad', 'severity', 'scale'])) {
      return 'severity';
    }
    
    return 'general';
  }
}