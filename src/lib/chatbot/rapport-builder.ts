import { EmotionalState } from './intent-classifier';
import { EmotionalContext } from './memory-system';

export class RapportBuilder {
  private recentAcknowledgments: string[] = [];
  private maxRecentSize = 5;
  
  generateAcknowledgment(
    message: string,
    emotionalState?: EmotionalState,
    emotionalContext?: EmotionalContext
  ): string {
    // Clean up message for analysis
    const cleanMessage = message.toLowerCase().trim();
    
    // Select acknowledgment based on context
    let acknowledgment = this.selectContextualAcknowledgment(cleanMessage, emotionalState);
    
    // Ensure we don't repeat recent acknowledgments
    acknowledgment = this.ensureVariety(acknowledgment);
    
    // Track this acknowledgment
    this.trackAcknowledgment(acknowledgment);
    
    return acknowledgment;
  }
  
  private selectContextualAcknowledgment(
    message: string,
    emotionalState?: EmotionalState
  ): string {
    // For very short responses (yes/no/numbers)
    if (message.length < 10) {
      const shortResponses = [
        "Got it.",
        "I see.",
        "Understood.",
        "Thank you.",
        "Noted.",
        "Okay."
      ];
      return this.selectRandom(shortResponses);
    }
    
    // For emotional/anxious states
    if (emotionalState?.anxiety && emotionalState.anxiety > 0.6) {
      const empatheticResponses = [
        "I understand this must be concerning.",
        "I appreciate you sharing this with me.",
        "Thank you for telling me about this.",
        "I can understand why that would worry you."
      ];
      return this.selectRandom(empatheticResponses);
    }
    
    // For frustration
    if (emotionalState?.frustration && emotionalState.frustration > 0.5) {
      const calmingResponses = [
        "I understand.",
        "Thank you for your patience.",
        "I hear you.",
        "I appreciate that information."
      ];
      return this.selectRandom(calmingResponses);
    }
    
    // For symptoms with high severity
    if (message.match(/severe|terrible|awful|unbearable|worse|bad/i)) {
      const sympatheticResponses = [
        "I'm sorry you're experiencing this.",
        "That sounds difficult.",
        "I understand that must be hard.",
        "Thank you for describing that."
      ];
      return this.selectRandom(sympatheticResponses);
    }
    
    // For detailed explanations
    if (message.length > 50) {
      const appreciativeResponses = [
        "Thank you for that detailed information.",
        "That's very helpful, thank you.",
        "I appreciate you explaining that.",
        "Thank you for providing those details."
      ];
      return this.selectRandom(appreciativeResponses);
    }
    
    // Default varied acknowledgments
    const defaultResponses = [
      "Thank you for that information.",
      "I understand.",
      "That's helpful to know.",
      "Thank you for sharing that.",
      "I see.",
      "Got it, thank you.",
      "That's useful information.",
      "Thank you for letting me know."
    ];
    
    return this.selectRandom(defaultResponses);
  }
  
  private ensureVariety(acknowledgment: string): string {
    // Check if this exact phrase was used recently
    if (this.recentAcknowledgments.includes(acknowledgment)) {
      // Try to find an alternative
      const alternatives = this.getSimilarAcknowledgments(acknowledgment);
      for (const alt of alternatives) {
        if (!this.recentAcknowledgments.includes(alt)) {
          return alt;
        }
      }
    }
    
    return acknowledgment;
  }
  
  private getSimilarAcknowledgments(original: string): string[] {
    const similarGroups: Record<string, string[]> = {
      "I understand.": ["I see.", "Got it.", "Understood."],
      "Thank you.": ["Thanks.", "Thank you for that.", "Thanks for sharing."],
      "I see.": ["I understand.", "Got it.", "Okay."],
      "Got it.": ["I see.", "Understood.", "Okay."],
      "That's helpful to know.": ["That's useful information.", "Thank you for that information.", "That's good to know."]
    };
    
    return similarGroups[original] || [];
  }
  
  private trackAcknowledgment(acknowledgment: string): void {
    this.recentAcknowledgments.push(acknowledgment);
    if (this.recentAcknowledgments.length > this.maxRecentSize) {
      this.recentAcknowledgments.shift();
    }
  }
  
  private selectRandom(options: string[]): string {
    return options[Math.floor(Math.random() * options.length)];
  }
  
  generateEmpathyStatement(severity: number, symptom: string): string {
    if (severity >= 8) {
      return `I'm really sorry to hear you're experiencing such severe ${symptom}. That must be very difficult.`;
    } else if (severity >= 6) {
      return `I understand that ${symptom} can be quite uncomfortable.`;
    } else if (severity >= 4) {
      return `Thank you for letting me know about the ${symptom}.`;
    } else {
      return `I see you've been having some ${symptom}.`;
    }
  }
  
  buildTrust(userName?: string): string {
    const trustBuilders = [
      "I'm here to help you get the care you need.",
      "Your health and wellbeing are my priority.",
      "I want to make sure we address all your concerns.",
      "I'm here to listen and help find the best solution for you."
    ];
    
    const selected = this.selectRandom(trustBuilders);
    return userName ? selected.replace('you', userName) : selected;
  }
}