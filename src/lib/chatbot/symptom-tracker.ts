import { TrackedSymptom } from './types';
import Anthropic from '@anthropic-ai/sdk';
import OpenAI from 'openai';

export class DynamicSymptomTracker {
  private symptoms: Map<string, TrackedSymptom> = new Map();
  
  constructor(
    private anthropic: Anthropic | null,
    private openai: OpenAI | null
  ) {}
  
  /**
   * Track a new symptom mentioned by the user
   */
  addSymptom(
    symptom: string,
    context: string,
    priority: TrackedSymptom['priority'] = 'secondary'
  ): TrackedSymptom {
    const id = `symptom_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    const trackedSymptom: TrackedSymptom = {
      id,
      symptom: this.normalizeSymptom(symptom),
      mentionedAt: context,
      explored: false,
      priority,
      firstMentioned: new Date()
    };
    
    this.symptoms.set(id, trackedSymptom);
    return trackedSymptom;
  }
  
  /**
   * Extract symptoms from user message
   */
  async extractSymptoms(message: string): Promise<TrackedSymptom[]> {
    const extracted: TrackedSymptom[] = [];
    
    // Pattern-based extraction
    const symptomPatterns = [
      // Specific patterns first - urinary symptoms
      { pattern: /(?:pain|hurt|hurts|burning|sting|stings) when (?:i\s*)?(?:wee|pee|urinate)/gi, type: 'urinary', fullMatch: true },
      { pattern: /it hurts when (?:i\s*)?(?:wee|pee|urinate)/gi, type: 'urinary', fullMatch: true },
      { pattern: /burning (?:sensation\s*)?when (?:i\s*)?(?:wee|pee|urinate)/gi, type: 'urinary', fullMatch: true },
      { pattern: /(?:pain|ache|hurt|sore|tender) (?:in|at) (?:my|the)?\s*(\w+)/gi, type: 'pain' },
      { pattern: /(\w+)\s*(?:pain|ache|hurts)/gi, type: 'pain' },
      { pattern: /(?:feeling|feel|been)\s*(\w+)/gi, type: 'general' },
      { pattern: /(?:have|got|experiencing)\s*(?:a\s*)?(\w+)/gi, type: 'condition' }
    ];
    
    for (const { pattern, type, fullMatch } of symptomPatterns) {
      const matches = message.matchAll(pattern);
      for (const match of matches) {
        if (fullMatch && match[0]) {
          // Use the full matched phrase for specific patterns
          extracted.push(this.addSymptom(match[0], message));
        } else if (match[1] && this.isValidSymptom(match[1])) {
          const symptom = await this.enhanceSymptomDescription(match[1], message, type);
          extracted.push(this.addSymptom(symptom, message));
        }
      }
    }
    
    // Use AI for better extraction if available
    if ((this.anthropic || this.openai) && extracted.length === 0) {
      const aiExtracted = await this.extractSymptomsWithAI(message);
      aiExtracted.forEach(symptom => {
        extracted.push(this.addSymptom(symptom, message));
      });
    }
    
    return extracted;
  }
  
  /**
   * Normalize symptom descriptions
   */
  private normalizeSymptom(symptom: string): string {
    // Remove common words and normalize
    const normalized = symptom
      .toLowerCase()
      .replace(/^(my|the|a|an)\s+/i, '')
      .replace(/\s+/g, ' ')
      .trim();
    
    // Map only true synonyms, not medical interpretations
    // IMPORTANT: Keep patient's exact terminology when possible
    const synonymMap: Record<string, string> = {
      'headache': 'headache',  // Keep as is
      'stomachache': 'stomach pain',
      'tummy ache': 'stomach pain',
      'chest pain': 'chest pain',
      // REMOVED: 'short of breath' mapping - these are distinct symptoms
      // REMOVED: 'breathless' mapping - these are distinct symptoms
      'dizzy': 'dizziness',
      // REMOVED: 'tired' to 'fatigue' mapping - use patient's exact word
      // REMOVED: 'exhausted' to 'fatigue' mapping - use patient's exact word
    };
    
    // Return the patient's exact term unless it's a true synonym
    return synonymMap[normalized] || normalized;
  }
  
  /**
   * Check if a word is likely a symptom
   */
  private isValidSymptom(word: string): boolean {
    const nonSymptoms = ['i', 'me', 'my', 'the', 'a', 'an', 'been', 'very', 'really', 'quite'];
    const validSymptoms = [
      'pain', 'ache', 'headache', 'nausea', 'dizzy', 'dizziness', 'fatigue', 
      'tired', 'weak', 'fever', 'cough', 'breathless', 'anxious', 'stressed',
      'short of breath', 'breathing difficulty', 'exhausted'
    ];
    
    const cleaned = word.toLowerCase().trim();
    
    if (nonSymptoms.includes(cleaned)) return false;
    if (validSymptoms.includes(cleaned)) return true;
    if (cleaned.length < 3) return false;
    
    return true;
  }
  
  /**
   * Distinguish between similar but medically distinct symptoms
   */
  distinguishSymptoms(symptom: string): {
    normalized: string;
    category: string;
    mustNotConflateWith: string[];
  } {
    const symptomDistinctions: Record<string, {
      category: string;
      mustNotConflateWith: string[];
    }> = {
      'cough': {
        category: 'respiratory',
        mustNotConflateWith: ['breathing difficulty', 'shortness of breath', 'breathless', 'respiratory distress']
      },
      'short of breath': {
        category: 'respiratory',
        mustNotConflateWith: ['cough', 'wheezing']
      },
      'breathless': {
        category: 'respiratory',
        mustNotConflateWith: ['cough', 'wheezing']
      },
      'tired': {
        category: 'general',
        mustNotConflateWith: ['weak', 'fatigue', 'exhausted']
      },
      'headache': {
        category: 'neurological',
        mustNotConflateWith: ['dizziness', 'confusion', 'migraine']
      },
      'nausea': {
        category: 'gastrointestinal',
        mustNotConflateWith: ['vomiting', 'stomach pain']
      }
    };
    
    const normalized = this.normalizeSymptom(symptom);
    const distinction = symptomDistinctions[normalized] || {
      category: 'general',
      mustNotConflateWith: []
    };
    
    return {
      normalized,
      category: distinction.category,
      mustNotConflateWith: distinction.mustNotConflateWith
    };
  }
  
  /**
   * Enhance symptom description with context
   */
  private async enhanceSymptomDescription(
    symptom: string,
    fullMessage: string,
    type: string
  ): Promise<string> {
    // Extract location if mentioned
    const locationMatch = fullMessage.match(
      new RegExp(`${symptom}.*?(?:in|at|on)\\s*(?:my|the)?\\s*(\\w+)`, 'i')
    );
    
    if (locationMatch && locationMatch[1]) {
      return `${symptom} in ${locationMatch[1]}`;
    }
    
    return symptom;
  }
  
  /**
   * Use AI to extract symptoms
   */
  private async extractSymptomsWithAI(message: string): Promise<string[]> {
    const prompt = `Extract all medical symptoms from this message. Return only the symptoms as a comma-separated list. Use the patient's exact words.
    
Message: "${message}"

Examples:
- "I have a headache and feel nauseous" -> "headache, nausea"
- "My chest hurts when I breathe" -> "chest pain when breathing"
- "I've been tired all week" -> "tired"
- "I've got pain when I wee" -> "pain when weeing"
- "burning sensation when I pee" -> "burning when peeing"

IMPORTANT: Do NOT extract random words. Only extract actual symptoms.

Symptoms:`;

    try {
      let response: string;
      
      // Prioritize OpenAI over Anthropic
      if (this.openai) {
        const result = await this.openai.chat.completions.create({
          model: 'gpt-3.5-turbo',
          messages: [{ role: 'user', content: prompt }],
          max_tokens: 100
        });
        response = result.choices[0]?.message?.content || '';
      } else if (this.anthropic) {
        const result = await this.anthropic.messages.create({
          model: 'claude-3-haiku-20240307',
          max_tokens: 100,
          messages: [{ role: 'user', content: prompt }]
        });
        response = result.content[0].type === 'text' ? result.content[0].text : '';
      } else {
        return [];
      }
      
      // Parse response
      return response
        .split(',')
        .map(s => s.trim())
        .filter(s => s.length > 0 && this.isValidSymptom(s));
        
    } catch (error) {
      console.error('AI symptom extraction failed:', error);
      return [];
    }
  }
  
  /**
   * Mark symptom as explored
   */
  markExplored(symptomId: string): void {
    const symptom = this.symptoms.get(symptomId);
    if (symptom) {
      symptom.explored = true;
    }
  }
  
  /**
   * Get unexplored symptoms
   */
  getUnexploredSymptoms(): TrackedSymptom[] {
    return Array.from(this.symptoms.values())
      .filter(s => !s.explored)
      .sort((a, b) => {
        // Sort by priority
        const priorityOrder = { critical: 0, urgent: 1, primary: 2, secondary: 3, associated: 4 };
        return priorityOrder[a.priority] - priorityOrder[b.priority];
      });
  }
  
  /**
   * Determine if a symptom needs immediate attention
   */
  isUrgentSymptom(symptom: string): boolean {
    const urgentKeywords = [
      'chest pain', 'difficulty breathing', 'shortness of breath',
      'severe pain', 'unconscious', 'bleeding', 'stroke',
      'heart attack', 'can\'t breathe', 'severe headache'
    ];
    
    const normalized = symptom.toLowerCase();
    return urgentKeywords.some(keyword => normalized.includes(keyword));
  }
  
  /**
   * Get all tracked symptoms
   */
  getAllSymptoms(): TrackedSymptom[] {
    return Array.from(this.symptoms.values());
  }
  
  /**
   * Clear all symptoms
   */
  clear(): void {
    this.symptoms.clear();
  }
}