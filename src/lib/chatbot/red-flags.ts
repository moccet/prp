export interface RedFlag {
  detected: boolean;
  severity: 'critical' | 'urgent' | 'moderate';
  category: string;
  symptoms: string[];
  message?: string;
}

export class RedFlagDetector {
  private static criticalSymptoms = [
    { pattern: /chest\s*pain|heart\s*attack/i, category: 'cardiac' },
    { pattern: /can't\s*breathe|difficulty\s*breathing|short(ness)?\s*of\s*breath/i, category: 'respiratory' },
    { pattern: /stroke|face\s*droop|can't\s*speak|slurred\s*speech/i, category: 'neurological' },
    { pattern: /severe\s*bleeding|blood\s*loss/i, category: 'hemorrhage' },
    { pattern: /unconscious|passed\s*out|fainted|blacked\s*out/i, category: 'consciousness' },
    { pattern: /suicidal|want\s*to\s*die|kill\s*myself|end\s*my\s*life/i, category: 'mental_health' },
    { pattern: /severe\s*allergic|anaphylaxis|throat\s*closing/i, category: 'allergic' }
  ];
  
  private static urgentSymptoms = [
    { pattern: /severe\s*pain|unbearable\s*pain|worst\s*pain/i, category: 'severe_pain' },
    { pattern: /high\s*fever|fever\s*over\s*103/i, category: 'high_fever' },
    { pattern: /confusion|disoriented|don't\s*know\s*where/i, category: 'mental_status' },
    { pattern: /severe\s*headache|thunderclap\s*headache/i, category: 'neurological' },
    { pattern: /vomiting\s*blood|coughing\s*blood/i, category: 'internal_bleeding' }
  ];
  
  /**
   * Detect red flags in user message
   */
  static detect(message: string): RedFlag[] {
    const redFlags: RedFlag[] = [];
    const lowerMessage = message.toLowerCase();
    
    // Check critical symptoms
    for (const { pattern, category } of this.criticalSymptoms) {
      if (pattern.test(lowerMessage)) {
        redFlags.push({
          detected: true,
          severity: 'critical',
          category,
          symptoms: [pattern.source]
        });
      }
    }
    
    // Check urgent symptoms
    for (const { pattern, category } of this.urgentSymptoms) {
      if (pattern.test(lowerMessage)) {
        redFlags.push({
          detected: true,
          severity: 'urgent',
          category,
          symptoms: [pattern.source]
        });
      }
    }
    
    return redFlags;
  }
  
  /**
   * Check for red flags (instance method for V2 compatibility)
   */
  checkForRedFlags(message: string): RedFlag {
    const flags = RedFlagDetector.detect(message);
    
    if (flags.length === 0) {
      return {
        detected: false,
        severity: 'moderate',
        category: 'none',
        symptoms: []
      };
    }
    
    // Return the most severe flag
    const severityOrder = { critical: 0, urgent: 1, moderate: 2 };
    flags.sort((a, b) => severityOrder[a.severity] - severityOrder[b.severity]);
    
    return flags[0];
  }
  
  /**
   * Generate appropriate response for red flags
   */
  static generateResponse(redFlags: RedFlag[]): string {
    if (redFlags.length === 0) return '';
    
    const mostSevere = redFlags.reduce((prev, current) => {
      const severityOrder = { critical: 0, urgent: 1, moderate: 2 };
      return severityOrder[prev.severity] < severityOrder[current.severity] ? prev : current;
    });
    
    return this.getEmergencyMessage(mostSevere.category, mostSevere.severity);
  }
  
  /**
   * Get emergency message based on category
   */
  static getEmergencyMessage(category: string, severity: 'critical' | 'urgent' | 'moderate'): string {
    const messages: Record<string, string> = {
      cardiac: "⚠️ **IMPORTANT**: Chest pain can be a sign of a serious condition. Please call 911 or go to your nearest emergency room immediately. If you think you're having a heart attack, chew an aspirin if available and wait for emergency services.",
      
      respiratory: "⚠️ **IMPORTANT**: Difficulty breathing is a medical emergency. Please call 911 immediately or go to your nearest emergency room. Try to stay calm and sit upright while waiting for help.",
      
      neurological: "⚠️ **IMPORTANT**: These symptoms could indicate a stroke or other serious neurological condition. Call 911 immediately. Remember FAST - Face drooping, Arm weakness, Speech difficulty, Time to call emergency services.",
      
      hemorrhage: "⚠️ **IMPORTANT**: Severe bleeding requires immediate medical attention. Call 911 or go to the emergency room immediately. If possible, apply direct pressure to the bleeding area with a clean cloth.",
      
      consciousness: "⚠️ **IMPORTANT**: Loss of consciousness is a medical emergency. If someone has fainted, ensure they're breathing and call 911. If you're feeling faint, sit or lie down immediately and seek emergency care.",
      
      mental_health: "I'm very concerned about what you've shared. You don't have to go through this alone. Please reach out for immediate help:\n\n**Crisis Hotline**: 988 (Suicide & Crisis Lifeline)\n**Text 'HELLO' to 741741** (Crisis Text Line)\n**Emergency: 911**\n\nYour life matters, and there are people who want to help.",
      
      allergic: "⚠️ **IMPORTANT**: Severe allergic reactions can be life-threatening. If you have an EpiPen, use it now and call 911 immediately. Do not wait for symptoms to worsen.",
      
      severe_pain: "I understand you're in severe pain. While this may not be immediately life-threatening, you should seek urgent medical care. Consider going to an urgent care center or emergency room, especially if the pain is sudden or worsening.",
      
      high_fever: "A high fever can be serious. If your temperature is over 103°F (39.4°C) or you have other concerning symptoms, please seek medical attention promptly. Stay hydrated and consider taking acetaminophen as directed on the package.",
      
      mental_status: "Confusion and disorientation can be signs of a serious condition. Please have someone take you to the emergency room or call 911, especially if this is a new symptom.",
      
      internal_bleeding: "⚠️ **IMPORTANT**: Vomiting or coughing blood is a medical emergency. Please go to the emergency room immediately or call 911. Do not eat or drink anything until you've been evaluated by a doctor."
    };
    
    return messages[category] || "Based on your symptoms, I strongly recommend seeking immediate medical attention. Please visit your nearest emergency room or call 911.";
  }
  
  /**
   * Get urgent care message (instance method for V2)
   */
  getUrgentCareMessage(category: string): string {
    return RedFlagDetector.getEmergencyMessage(category, 'critical');
  }
  
  /**
   * Check if symptoms require immediate emergency response
   */
  static requiresEmergencyResponse(message: string): boolean {
    const flags = this.detect(message);
    return flags.some(flag => flag.severity === 'critical');
  }
  
  /**
   * Get follow-up questions for non-critical red flags
   */
  static getFollowUpQuestions(category: string): string[] {
    const questions: Record<string, string[]> = {
      severe_pain: [
        "When did this severe pain start?",
        "Have you taken anything for the pain?",
        "Is the pain getting worse?"
      ],
      high_fever: [
        "How high is your temperature?",
        "How long have you had this fever?",
        "Do you have any other symptoms with the fever?"
      ],
      mental_status: [
        "When did you start feeling confused?",
        "Has this happened before?",
        "Are you alone right now?"
      ]
    };
    
    return questions[category] || ["Can you tell me more about when this started?"];
  }
}