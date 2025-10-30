export interface ValidationResult {
  valid: boolean;
  confidence: number;
  violations?: ValidationViolation[];
  reason?: string;
  suggestedCorrection?: string;
}

export interface ValidationViolation {
  type: 'INVENTED_SYMPTOM' | 'SYMPTOM_CONFLATION' | 'NEGATION_IGNORED' | 'SEVERITY_ASSUMED';
  severity: 'critical' | 'high' | 'medium' | 'low';
  details: {
    userText: string;
    aiText: string;
    specific?: string;
  };
}

export class SymptomAccuracyValidator {
  // Define medically distinct symptoms that must not be conflated
  private readonly medicallyDistinctSymptoms: Record<string, string[]> = {
    'cough': ['breathing difficulty', 'shortness of breath', 'breathless', 'respiratory distress', 'breathing problems'],
    'headache': ['dizziness', 'confusion', 'migraine', 'vertigo', 'lightheaded'],
    'nausea': ['vomiting', 'stomach pain', 'upset stomach'],
    'tired': ['weak', 'fatigue', 'exhausted', 'chronic fatigue'],
    'pain': ['discomfort', 'ache', 'soreness'],
    'anxiety': ['panic', 'stress', 'worry'],
    'sad': ['depressed', 'depression', 'clinical depression']
  };

  /**
   * Validate that AI response accurately reflects user's symptoms
   */
  async validateSymptomAcknowledgment(
    userMessage: string,
    aiResponse: string,
    conversationHistory?: Array<{ role: string; content: string }>
  ): Promise<ValidationResult> {
    const violations: ValidationViolation[] = [];
    
    // Extract symptoms from current message
    const userSymptoms = this.extractSymptoms(userMessage.toLowerCase());
    const aiSymptoms = this.extractSymptoms(aiResponse.toLowerCase());
    
    // Also extract symptoms from conversation history
    const historicalUserSymptoms = new Set<string>();
    if (conversationHistory) {
      for (const msg of conversationHistory) {
        if (msg.role === 'user') {
          const symptoms = this.extractSymptoms(msg.content.toLowerCase());
          symptoms.forEach(s => historicalUserSymptoms.add(s));
        }
      }
    }
    
    // Check for invented symptoms
    for (const aiSymptom of aiSymptoms) {
      // Check if symptom was mentioned in current message or conversation history
      const mentionedInCurrent = this.isSymptomMentionedByUser(aiSymptom, userSymptoms, userMessage);
      const mentionedInHistory = Array.from(historicalUserSymptoms).some(historical => 
        this.areSymptomsSimilar(aiSymptom, historical)
      );
      
      if (!mentionedInCurrent && !mentionedInHistory) {
        violations.push({
          type: 'INVENTED_SYMPTOM',
          severity: 'high',
          details: {
            userText: userMessage,
            aiText: aiResponse,
            specific: `AI mentioned "${aiSymptom}" but user didn't`
          }
        });
      }
    }
    
    // Check for symptom conflation
    for (const [userSymptom, aiSymptom] of this.findSymptomPairs(userSymptoms, aiSymptoms)) {
      if (this.isConflation(userSymptom, aiSymptom)) {
        violations.push({
          type: 'SYMPTOM_CONFLATION',
          severity: 'critical',
          details: {
            userText: userSymptom,
            aiText: aiSymptom,
            specific: `Conflated "${userSymptom}" with "${aiSymptom}"`
          }
        });
      }
    }
    
    // Check for negation handling
    const negations = this.extractNegations(userMessage);
    for (const negatedSymptom of negations) {
      if (aiSymptoms.includes(negatedSymptom)) {
        violations.push({
          type: 'NEGATION_IGNORED',
          severity: 'high',
          details: {
            userText: userMessage,
            aiText: aiResponse,
            specific: `User said NO ${negatedSymptom} but AI acknowledged it`
          }
        });
      }
    }
    
    // Calculate validation result
    if (violations.length === 0) {
      return {
        valid: true,
        confidence: 1.0
      };
    }
    
    // Find the most severe violation
    const criticalViolations = violations.filter(v => v.severity === 'critical');
    if (criticalViolations.length > 0) {
      return {
        valid: false,
        confidence: 0.0,
        violations,
        reason: criticalViolations[0].details.specific,
        suggestedCorrection: this.generateCorrection(userMessage, violations)
      };
    }
    
    return {
      valid: false,
      confidence: 0.5 - (violations.length * 0.1),
      violations,
      reason: violations[0].details.specific,
      suggestedCorrection: this.generateCorrection(userMessage, violations)
    };
  }
  
  /**
   * Extract symptoms from text
   */
  private extractSymptoms(text: string): string[] {
    const symptoms: string[] = [];
    
    // Common symptom patterns
    const symptomPatterns = [
      /(?:have|got|experiencing|feeling|with)\s+(?:a\s+)?(\w+(?:\s+\w+)?)/g,
      /(?:my|the)\s+(\w+)\s+(?:hurts?|aches?|pains?)/g,
      /(?:suffering from|dealing with)\s+(\w+(?:\s+\w+)?)/g,
      /(cough|headache|nausea|tired|weak|dizzy|fever|pain|breathless|short of breath)/gi
    ];
    
    for (const pattern of symptomPatterns) {
      let match;
      while ((match = pattern.exec(text)) !== null) {
        const symptom = match[1].toLowerCase().trim();
        if (this.isLikelySymptom(symptom) && !symptoms.includes(symptom)) {
          symptoms.push(symptom);
        }
      }
    }
    
    return symptoms;
  }
  
  /**
   * Check if a word/phrase is likely a symptom
   */
  private isLikelySymptom(text: string): boolean {
    const nonSymptoms = ['a', 'an', 'the', 'some', 'any', 'been', 'being'];
    const symptomWords = [
      'pain', 'ache', 'hurt', 'sore', 'tender',
      'cough', 'fever', 'chills', 'sweat',
      'nausea', 'vomit', 'dizzy', 'dizziness',
      'tired', 'fatigue', 'weak', 'exhausted',
      'breathless', 'short of breath', 'breathing',
      'headache', 'migraine', 'pressure',
      'rash', 'itch', 'burn', 'sting',
      'anxious', 'anxiety', 'worried', 'stress'
    ];
    
    const cleaned = text.toLowerCase().trim();
    
    if (nonSymptoms.includes(cleaned)) return false;
    if (symptomWords.some(s => cleaned.includes(s))) return true;
    
    return false;
  }
  
  /**
   * Check if symptom was mentioned by user
   */
  private isSymptomMentionedByUser(
    aiSymptom: string,
    userSymptoms: string[],
    userMessage: string
  ): boolean {
    // Direct match
    if (userSymptoms.includes(aiSymptom)) return true;
    
    // Check if it's in the original message
    if (userMessage.toLowerCase().includes(aiSymptom)) return true;
    
    // Check for acceptable variations (but not conflations)
    const acceptableVariations: Record<string, string[]> = {
      'stomach pain': ['stomachache', 'tummy ache', 'belly ache'],
      'head pain': ['headache', 'head hurts']
    };
    
    for (const [key, variations] of Object.entries(acceptableVariations)) {
      if (aiSymptom === key && variations.some(v => userSymptoms.includes(v))) {
        return true;
      }
    }
    
    return false;
  }
  
  /**
   * Check if two symptoms are similar (not conflations, but valid variations)
   */
  private areSymptomsSimilar(symptom1: string, symptom2: string): boolean {
    // Exact match
    if (symptom1 === symptom2) return true;
    
    // Check if one contains the other
    if (symptom1.includes(symptom2) || symptom2.includes(symptom1)) {
      // But make sure it's not a conflation
      if (!this.isConflation(symptom1, symptom2)) {
        return true;
      }
    }
    
    // Check acceptable variations
    const acceptableVariations: Record<string, string[]> = {
      'headache': ['head pain', 'head hurts', 'throbbing headache', 'migraine'],
      'stomach pain': ['stomachache', 'tummy ache', 'belly ache', 'abdominal pain'],
      'nausea': ['feeling sick', 'queasy', 'nauseous'],
      'tired': ['tiredness', 'feeling tired'],
      'cough': ['coughing', 'dry cough', 'chesty cough']
    };
    
    for (const [base, variations] of Object.entries(acceptableVariations)) {
      const group = [base, ...variations];
      if (group.includes(symptom1) && group.includes(symptom2)) {
        return true;
      }
    }
    
    return false;
  }

  /**
   * Check if two symptoms represent a conflation
   */
  private isConflation(userSymptom: string, aiSymptom: string): boolean {
    // Check each distinct symptom group
    for (const [symptom, conflations] of Object.entries(this.medicallyDistinctSymptoms)) {
      if (userSymptom.includes(symptom) || symptom.includes(userSymptom)) {
        // Check if AI used a conflated term
        for (const conflation of conflations) {
          if (aiSymptom.includes(conflation) || conflation.includes(aiSymptom)) {
            return true;
          }
        }
      }
    }
    
    return false;
  }
  
  /**
   * Find symptom pairs between user and AI
   */
  private findSymptomPairs(userSymptoms: string[], aiSymptoms: string[]): Array<[string, string]> {
    const pairs: Array<[string, string]> = [];
    
    // For each user symptom, find what the AI said about it
    for (const userSymptom of userSymptoms) {
      for (const aiSymptom of aiSymptoms) {
        // Skip if they're the same
        if (userSymptom === aiSymptom) continue;
        
        // Check if they might be referring to the same thing
        if (this.mightBeRelated(userSymptom, aiSymptom)) {
          pairs.push([userSymptom, aiSymptom]);
        }
      }
    }
    
    return pairs;
  }
  
  /**
   * Check if symptoms might be related (for conflation checking)
   */
  private mightBeRelated(symptom1: string, symptom2: string): boolean {
    // Both respiratory
    const respiratory = ['cough', 'breath', 'wheez', 'respiratory'];
    if (respiratory.some(r => symptom1.includes(r)) && 
        respiratory.some(r => symptom2.includes(r))) {
      return true;
    }
    
    // Both neurological
    const neurological = ['head', 'dizz', 'confus', 'migraine'];
    if (neurological.some(n => symptom1.includes(n)) && 
        neurological.some(n => symptom2.includes(n))) {
      return true;
    }
    
    // Both fatigue-related
    const fatigue = ['tired', 'weak', 'exhaust', 'fatigue'];
    if (fatigue.some(f => symptom1.includes(f)) && 
        fatigue.some(f => symptom2.includes(f))) {
      return true;
    }
    
    return false;
  }
  
  /**
   * Extract negated symptoms
   */
  private extractNegations(text: string): string[] {
    const negated: string[] = [];
    const negationPatterns = [
      /no\s+(\w+(?:\s+\w+)?)/gi,
      /not\s+(?:any\s+)?(\w+(?:\s+\w+)?)/gi,
      /without\s+(?:any\s+)?(\w+(?:\s+\w+)?)/gi,
      /don't\s+have\s+(?:any\s+)?(\w+(?:\s+\w+)?)/gi
    ];
    
    for (const pattern of negationPatterns) {
      let match;
      while ((match = pattern.exec(text)) !== null) {
        const symptom = match[1].toLowerCase().trim();
        if (this.isLikelySymptom(symptom)) {
          negated.push(symptom);
        }
      }
    }
    
    return negated;
  }
  
  /**
   * Generate correction for violations
   */
  private generateCorrection(userMessage: string, violations: ValidationViolation[]): string {
    const userSymptoms = this.extractSymptoms(userMessage.toLowerCase());
    
    if (userSymptoms.length === 0) {
      return "I understand you wanted to discuss your health.";
    }
    
    if (userSymptoms.length === 1) {
      return `I understand you have ${userSymptoms[0]}.`;
    }
    
    const lastSymptom = userSymptoms.pop();
    return `I understand you have ${userSymptoms.join(', ')} and ${lastSymptom}.`;
  }
}

// Export singleton instance
export const symptomValidator = new SymptomAccuracyValidator();