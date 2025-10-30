import { ChatMessage } from './types';
import Anthropic from '@anthropic-ai/sdk';
import OpenAI from 'openai';

export interface Intent {
  primary: string;
  secondary: string[];
  entities: Entity[];
  confidence: number;
  triggers: Trigger[];
  requestingTreatment: boolean;
  hasEmergencySymptoms: boolean;
  emotionalState?: EmotionalState;
}

export interface Entity {
  type: 'symptom' | 'duration' | 'severity' | 'body_part' | 'medication' | 'condition';
  value: string;
  confidence: number;
}

export interface Trigger {
  type: 'treatment_request' | 'needs_elaboration' | 'impatience' | 'skip_request' | 'emergency';
  strength: number;
}

export interface EmotionalState {
  frustration: number;
  anxiety: number;
  urgency: number;
  confusion: number;
}

export class IntentClassifier {
  private anthropic: Anthropic | null;
  private openai: OpenAI | null;
  
  constructor(anthropic?: Anthropic | null, openai?: OpenAI | null) {
    this.anthropic = anthropic || null;
    this.openai = openai || null;
  }
  
  async classify(message: string, history: ChatMessage[] = []): Promise<Intent> {
    // First, use pattern matching for quick classification
    const patternIntent = this.classifyByPatterns(message);
    
    // If we have AI available, enhance with AI classification
    if (this.anthropic || this.openai) {
      const aiIntent = await this.classifyWithAI(message, history);
      return this.mergeIntents(patternIntent, aiIntent);
    }
    
    return patternIntent;
  }
  
  private classifyByPatterns(message: string): Intent {
    const triggers = this.identifyTriggers(message);
    const entities = this.extractEntities(message);
    const hasEmergency = this.detectEmergencySymptoms(message);
    const emotional = this.analyzeEmotionalTone(message);
    
    // Determine primary intent
    let primary = 'information_seeking';
    let requestingTreatment = false;
    
    if (hasEmergency) {
      primary = 'emergency';
    } else if (triggers.some(t => t.type === 'treatment_request' && t.strength > 0.6)) {
      primary = 'treatment_request';
      requestingTreatment = true;
    } else if (entities.some(e => e.type === 'symptom')) {
      primary = 'symptom_report';
    } else if (triggers.some(t => t.type === 'impatience')) {
      primary = 'progression_request';
    }
    
    return {
      primary,
      secondary: this.identifySecondaryIntents(message, triggers),
      entities,
      confidence: this.calculateConfidence(triggers, entities),
      triggers,
      requestingTreatment,
      hasEmergencySymptoms: hasEmergency,
      emotionalState: emotional
    };
  }
  
  private identifyTriggers(message: string): Trigger[] {
    const triggers: Trigger[] = [];
    const lower = message.toLowerCase();
    
    // Treatment request patterns
    if (/what.*treatment|recommend|suggest|help.*with|what.*can.*do|options|next.*step/i.test(message)) {
      triggers.push({ type: 'treatment_request', strength: 0.8 });
    }
    
    // Needs elaboration (short, vague responses)
    if (message.length < 20 && !/yes|no|maybe/i.test(message)) {
      triggers.push({ type: 'needs_elaboration', strength: 0.9 });
    }
    
    // Impatience indicators
    if (/just tell me|skip|enough questions|hurry|quick|get to the point/i.test(message)) {
      triggers.push({ type: 'impatience', strength: 0.8 });
    }
    
    // Skip request
    if (/skip|don't need|move on|next/i.test(message) && message.length < 50) {
      triggers.push({ type: 'skip_request', strength: 0.7 });
    }
    
    // Emergency indicators
    if (this.detectEmergencySymptoms(message)) {
      triggers.push({ type: 'emergency', strength: 1.0 });
    }
    
    return triggers;
  }
  
  private extractEntities(message: string): Entity[] {
    const entities: Entity[] = [];
    
    // Symptom extraction
    const symptomPatterns = [
      /(?:pain|ache|hurt|sore|tender|burning|stabbing|sharp|dull|throbbing)/gi,
      /(?:cough|wheeze|breathless|short of breath|difficulty breathing)/gi,
      /(?:tired|fatigue|exhausted|weak|dizzy|nausea|vomit)/gi,
      /(?:fever|chills|sweating|hot|cold)/gi,
      /(?:rash|itch|swelling|bump|lesion)/gi
    ];
    
    symptomPatterns.forEach(pattern => {
      const matches = message.match(pattern);
      if (matches) {
        matches.forEach(match => {
          entities.push({
            type: 'symptom',
            value: match.toLowerCase(),
            confidence: 0.8
          });
        });
      }
    });
    
    // Duration extraction
    const durationPattern = /(?:(\d+)\s*(day|week|month|year|hour)s?)|(?:since\s*(\w+))|(?:for\s*(?:a\s*)?(\w+))/gi;
    const durationMatches = message.match(durationPattern);
    if (durationMatches) {
      entities.push({
        type: 'duration',
        value: durationMatches[0],
        confidence: 0.9
      });
    }
    
    // Severity extraction
    const severityPattern = /(?:very|extremely|mild|moderate|severe|slight|bad|terrible|awful|unbearable|(\d+)\s*(?:out of|\/)\s*10)/gi;
    const severityMatches = message.match(severityPattern);
    if (severityMatches) {
      entities.push({
        type: 'severity',
        value: severityMatches[0],
        confidence: 0.7
      });
    }
    
    // Body part extraction
    const bodyPartPattern = /(?:head|chest|stomach|abdomen|back|neck|throat|arm|leg|foot|hand|eye|ear|nose|mouth|tooth|joint|muscle|skin)/gi;
    const bodyPartMatches = message.match(bodyPartPattern);
    if (bodyPartMatches) {
      bodyPartMatches.forEach(match => {
        entities.push({
          type: 'body_part',
          value: match.toLowerCase(),
          confidence: 0.8
        });
      });
    }
    
    return entities;
  }
  
  private detectEmergencySymptoms(message: string): boolean {
    const emergencyPatterns = [
      /chest\s*pain|heart\s*attack|can't\s*breathe|difficulty\s*breathing/i,
      /severe\s*bleeding|unconscious|passed\s*out|fainted/i,
      /stroke|seizure|convulsion|can't\s*speak|face\s*droop/i,
      /suicidal|want\s*to\s*die|kill\s*myself/i,
      /severe\s*allergic|anaphylaxis|throat\s*closing/i,
      /severe\s*pain\s*(?:10|nine|ten)/i
    ];
    
    return emergencyPatterns.some(pattern => pattern.test(message));
  }
  
  private analyzeEmotionalTone(message: string): EmotionalState {
    const state: EmotionalState = {
      frustration: 0,
      anxiety: 0,
      urgency: 0,
      confusion: 0
    };
    
    // Frustration indicators
    if (/!{2,}|why|just|come on|seriously|enough|stop/i.test(message)) {
      state.frustration = 0.6;
    }
    if (/annoying|frustrated|irritated|fed up/i.test(message)) {
      state.frustration = 0.8;
    }
    
    // Anxiety indicators
    if (/worried|scared|anxious|nervous|concerned|afraid/i.test(message)) {
      state.anxiety = 0.7;
    }
    if (/panic|terrified|freaking out/i.test(message)) {
      state.anxiety = 0.9;
    }
    
    // Urgency indicators
    if (/urgent|emergency|asap|immediately|right now|quickly/i.test(message)) {
      state.urgency = 0.8;
    }
    
    // Confusion indicators
    if (/\?{2,}|don't understand|confused|what do you mean|huh/i.test(message)) {
      state.confusion = 0.6;
    }
    
    return state;
  }
  
  private identifySecondaryIntents(message: string, triggers: Trigger[]): string[] {
    const secondary: string[] = [];
    
    if (/when|how long|duration/i.test(message)) {
      secondary.push('timing_inquiry');
    }
    
    if (/cost|price|how much|afford|insurance/i.test(message)) {
      secondary.push('cost_inquiry');
    }
    
    if (/book|appointment|schedule|availability/i.test(message)) {
      secondary.push('booking_intent');
    }
    
    if (triggers.some(t => t.type === 'needs_elaboration')) {
      secondary.push('requires_clarification');
    }
    
    return secondary;
  }
  
  private calculateConfidence(triggers: Trigger[], entities: Entity[]): number {
    let confidence = 0.5; // Base confidence
    
    // Increase confidence based on triggers
    const maxTriggerStrength = Math.max(...triggers.map(t => t.strength), 0);
    confidence = Math.max(confidence, maxTriggerStrength);
    
    // Adjust based on entities found
    if (entities.length > 0) {
      const avgEntityConfidence = entities.reduce((sum, e) => sum + e.confidence, 0) / entities.length;
      confidence = (confidence + avgEntityConfidence) / 2;
    }
    
    return Math.min(confidence, 1.0);
  }
  
  private async classifyWithAI(message: string, history: ChatMessage[]): Promise<Intent> {
    const prompt = `Analyze this medical conversation message and classify the user's intent.

Message: "${message}"

Recent conversation history:
${history.slice(-3).map(m => `${m.role}: ${m.content}`).join('\n')}

Classify the primary intent as one of:
- symptom_report
- treatment_request
- emergency
- information_seeking
- progression_request
- clarification_response

Also identify:
1. Any medical entities (symptoms, duration, severity, body parts)
2. Emotional state (frustration, anxiety, urgency, confusion) on scale 0-1
3. Whether they're requesting treatment recommendations
4. Whether this contains emergency symptoms

Respond in JSON format.`;

    try {
      // Prioritize OpenAI over Anthropic
      if (this.openai) {
        const response = await this.openai.chat.completions.create({
          model: 'gpt-3.5-turbo',
          messages: [{ role: 'user', content: prompt }],
          response_format: { type: 'json_object' }
        });
        
        const content = response.choices[0].message.content;
        if (content) {
          return this.parseAIResponse(content);
        }
      } else if (this.anthropic) {
        const response = await this.anthropic.messages.create({
          model: 'claude-3-haiku-20240307',
          max_tokens: 500,
          messages: [{ role: 'user', content: prompt }]
        });
        
        const content = response.content[0];
        if (content.type === 'text') {
          return this.parseAIResponse(content.text);
        }
      }
    } catch (error) {
      console.error('AI classification failed:', error);
    }
    
    // Fallback to pattern-based classification
    return this.classifyByPatterns(message);
  }
  
  private parseAIResponse(response: string): Intent {
    try {
      const parsed = JSON.parse(response);
      return {
        primary: parsed.primary || 'information_seeking',
        secondary: parsed.secondary || [],
        entities: parsed.entities || [],
        confidence: parsed.confidence || 0.5,
        triggers: [],
        requestingTreatment: parsed.requestingTreatment || false,
        hasEmergencySymptoms: parsed.hasEmergency || false,
        emotionalState: parsed.emotionalState || { frustration: 0, anxiety: 0, urgency: 0, confusion: 0 }
      };
    } catch (error) {
      // Fallback if parsing fails
      return this.classifyByPatterns(response);
    }
  }
  
  private mergeIntents(pattern: Intent, ai: Intent): Intent {
    // Merge pattern and AI classifications, preferring AI when confidence is high
    return {
      primary: ai.confidence > 0.7 ? ai.primary : pattern.primary,
      secondary: [...new Set([...pattern.secondary, ...ai.secondary])],
      entities: this.mergeEntities(pattern.entities, ai.entities),
      confidence: (pattern.confidence + ai.confidence) / 2,
      triggers: pattern.triggers, // Keep pattern-based triggers
      requestingTreatment: pattern.requestingTreatment || ai.requestingTreatment,
      hasEmergencySymptoms: pattern.hasEmergencySymptoms || ai.hasEmergencySymptoms,
      emotionalState: this.mergeEmotionalStates(pattern.emotionalState, ai.emotionalState)
    };
  }
  
  private mergeEntities(pattern: Entity[], ai: Entity[]): Entity[] {
    const merged = [...pattern];
    
    ai.forEach(aiEntity => {
      const exists = pattern.some(p => 
        p.type === aiEntity.type && p.value.toLowerCase() === aiEntity.value.toLowerCase()
      );
      
      if (!exists) {
        merged.push(aiEntity);
      }
    });
    
    return merged;
  }
  
  private mergeEmotionalStates(pattern?: EmotionalState, ai?: EmotionalState): EmotionalState {
    if (!pattern && !ai) return { frustration: 0, anxiety: 0, urgency: 0, confusion: 0 };
    if (!pattern) return ai!;
    if (!ai) return pattern;
    
    return {
      frustration: Math.max(pattern.frustration, ai.frustration),
      anxiety: Math.max(pattern.anxiety, ai.anxiety),
      urgency: Math.max(pattern.urgency, ai.urgency),
      confusion: Math.max(pattern.confusion, ai.confusion)
    };
  }
}