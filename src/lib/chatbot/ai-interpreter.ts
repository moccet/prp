import Anthropic from '@anthropic-ai/sdk';
import OpenAI from 'openai';
import { MedicalHistoryState } from './types';

export interface ResponseInterpretation {
  mainConcern: string;
  emotionalTone: 'anxious' | 'calm' | 'frustrated' | 'scared' | 'neutral';
  severity: 'mild' | 'moderate' | 'severe' | 'critical';
  extractedInfo: {
    duration?: string;
    timing?: string;
    location?: string;
    quality?: string;
    triggers?: string[];
    relievingFactors?: string[];
    associatedSymptoms?: string[];
  };
  appropriateAcknowledgment: string;
  suggestedNextStep: string;
  requiresUrgentAttention: boolean;
}

export type AcknowledgmentStyle = 'empathetic' | 'neutral' | 'brief';

export class AIInterpreter {
  constructor(
    private anthropic: Anthropic | null,
    private openai: OpenAI | null
  ) {}

  /**
   * Interpret user's response with full context understanding
   */
  async interpretResponse(
    userMessage: string,
    context: MedicalHistoryState,
    isInitialComplaint: boolean = false,
    acknowledgmentStyle: AcknowledgmentStyle = 'neutral'
  ): Promise<ResponseInterpretation> {
    const prompt = this.buildInterpretationPrompt(userMessage, context, isInitialComplaint, acknowledgmentStyle);
    
    try {
      let response: string;
      const model = process.env.CHATBOT_MODEL || 'openai';
      
      if (model === 'claude' && this.anthropic) {
        const result = await this.anthropic.messages.create({
          model: 'claude-3-haiku-20240307',
          max_tokens: 800,
          messages: [{ role: 'user', content: prompt }],
        });
        response = result.content[0].type === 'text' ? result.content[0].text : '';
      } else if (this.openai) {
        const result = await this.openai.chat.completions.create({
          model: 'gpt-4-turbo-preview',
          messages: [{ role: 'user', content: prompt }],
          max_tokens: 800,
        });
        response = result.choices[0]?.message?.content || '';
      } else {
        // Fallback if no AI available
        return this.getFallbackInterpretation(userMessage, isInitialComplaint);
      }
      
      return this.parseAIResponse(response, userMessage);
    } catch (error) {
      console.error('AI interpretation failed:', error);
      return this.getFallbackInterpretation(userMessage, isInitialComplaint);
    }
  }

  private buildInterpretationPrompt(
    message: string,
    context: MedicalHistoryState,
    isInitialComplaint: boolean,
    acknowledgmentStyle: AcknowledgmentStyle
  ): string {
    const contextInfo = context.chiefComplaint 
      ? `Current chief complaint: ${context.chiefComplaint}`
      : 'This is the initial complaint';

    const styleGuide = this.getAcknowledgmentStyleGuide(acknowledgmentStyle);

    return `You are a medical intake assistant. Analyze this patient response with STRICT ACCURACY.

## CRITICAL MEDICAL ACCURACY RULES

### Rule 1: Absolute Symptom Accuracy
- You MUST acknowledge ONLY the symptoms the patient explicitly states
- Use the EXACT words the patient uses for their symptoms
- NEVER substitute medical terminology for patient's words
- NEVER infer related symptoms unless explicitly mentioned

### Rule 2: Symptom Distinction
These are DIFFERENT symptoms - NEVER conflate them:
- "Cough" ≠ "Breathing difficulty" or "breathing problems" (completely different)
- "Headache" ≠ "Dizziness" (different symptoms)
- "Tired" ≠ "Weak" or "fatigue" (patient's exact word matters)
- "Nausea" ≠ "Vomiting" (different stages)
- "Pain" ≠ "Discomfort" (different severities)
- "Pain when I wee" = urinary pain (keep exact phrasing)

### Rule 3: Prohibited Assumptions
NEVER assume:
- Related symptoms (cough does NOT imply breathing problems)
- Severity unless stated by patient
- Duration unless explicitly mentioned
- Any symptom the patient didn't say

### Rule 4: Use Patient's Exact Words
- If patient says "cough", you say "cough" (NOT "respiratory issues")
- If patient says "tired", you say "tired" (NOT "fatigue")
- If patient says "head hurts", you say "head hurts" (NOT "headache")

Patient said: "${message}"

Context: ${contextInfo}
${isInitialComplaint ? 'This is their initial presentation.' : `Current question topic: ${context.currentQuestionId || 'general'}`}

Provide a JSON response with:
{
  "mainConcern": "EXACT symptom using patient's words",
  "emotionalTone": "anxious|calm|frustrated|scared|neutral",
  "severity": "mild|moderate|severe|critical",
  "extractedInfo": {
    "duration": "if mentioned (e.g., '3 days', '2 weeks')",
    "timing": "if mentioned (e.g., 'morning', 'after meals')",
    "location": "if mentioned (body part/area)",
    "quality": "if mentioned (e.g., 'sharp', 'dull', 'burning')",
    "triggers": ["any mentioned triggers"],
    "relievingFactors": ["any mentioned relief methods"],
    "associatedSymptoms": ["ONLY symptoms patient explicitly mentioned"]
  },
  "appropriateAcknowledgment": "acknowledgment using PATIENT'S EXACT WORDS (1-2 sentences). For ambiguous symptoms like 'pain when I wee', ask clarifying questions about location (burning sensation vs abdominal pain)",
  "suggestedNextStep": "what to ask next based on medical history taking",
  "requiresUrgentAttention": boolean,
  "accuracyCheck": {
    "patientWords": ["exact words patient used for symptoms"],
    "acknowledgedWords": ["exact words you used in acknowledgment"],
    "match": boolean
  }
}

EXAMPLES:
✓ Patient: "I have a cough" → Acknowledgment: "I understand you have a cough"
✗ Patient: "I have a cough" → Acknowledgment: "I see you're having breathing difficulties"

✓ Patient: "My head hurts" → Acknowledgment: "I understand your head hurts"  
✗ Patient: "My head hurts" → Acknowledgment: "I see you have a headache and dizziness"

✓ Patient: "I've got pain when I wee" → Acknowledgment: "I understand you have pain when you wee"
✗ Patient: "I've got pain when I wee" → Acknowledgment: "I see you mentioned got in when"

Guidelines for acknowledgment (${acknowledgmentStyle} style):
${styleGuide}
- Use patient's EXACT symptom words
- Don't add symptoms they didn't mention
- Keep it natural but accurate

FINAL CHECK: Your acknowledgment MUST contain the exact symptom words the patient used.`;
  }

  private parseAIResponse(response: string, originalMessage: string): ResponseInterpretation {
    try {
      // Extract JSON from response
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        throw new Error('No JSON found in response');
      }
      
      const parsed = JSON.parse(jsonMatch[0]);
      
      // Validate accuracy if accuracyCheck is present
      if (parsed.accuracyCheck && !parsed.accuracyCheck.match) {
        console.warn('AI acknowledgment does not match patient words:', {
          patient: parsed.accuracyCheck.patientWords,
          ai: parsed.accuracyCheck.acknowledgedWords
        });
        
        // Force correction to use patient's exact words
        const patientSymptom = parsed.accuracyCheck.patientWords?.[0] || originalMessage;
        parsed.appropriateAcknowledgment = `I understand you have ${patientSymptom}.`;
      }
      
      return {
        mainConcern: parsed.mainConcern || originalMessage,
        emotionalTone: parsed.emotionalTone || 'neutral',
        severity: parsed.severity || 'moderate',
        extractedInfo: parsed.extractedInfo || {},
        appropriateAcknowledgment: parsed.appropriateAcknowledgment || 
          "Thank you for sharing that with me.",
        suggestedNextStep: parsed.suggestedNextStep || 
          "Can you tell me more about when this started?",
        requiresUrgentAttention: parsed.requiresUrgentAttention || false
      };
    } catch (error) {
      console.error('Failed to parse AI response:', error);
      return this.getFallbackInterpretation(originalMessage, false);
    }
  }

  private getFallbackInterpretation(
    message: string,
    isInitialComplaint: boolean
  ): ResponseInterpretation {
    // Simple fallback that doesn't use keywords
    return {
      mainConcern: message,
      emotionalTone: 'neutral',
      severity: 'moderate',
      extractedInfo: {},
      appropriateAcknowledgment: isInitialComplaint
        ? "Thank you for sharing that with me. I'd like to understand better."
        : "I appreciate that information.",
      suggestedNextStep: "When did this start?",
      requiresUrgentAttention: false
    };
  }

  /**
   * Generate a contextual question based on AI understanding
   */
  async generateNextQuestion(
    currentState: MedicalHistoryState,
    interpretation: ResponseInterpretation
  ): Promise<string> {
    // If duration was mentioned, skip duration question
    if (interpretation.extractedInfo.duration && !currentState.duration) {
      currentState.duration = interpretation.extractedInfo.duration;
    }

    // Use AI suggestion or fall back to template
    return interpretation.suggestedNextStep;
  }

  /**
   * Get acknowledgment style guide based on style
   */
  private getAcknowledgmentStyleGuide(style: AcknowledgmentStyle): string {
    switch (style) {
      case 'empathetic':
        return `- Be empathetic and professional
- Acknowledge their specific concern with understanding
- Examples:
  * For pain: "I understand you're experiencing pain. That must be difficult."
  * For fever: "I'm sorry to hear you have a fever."
  * For anxiety: "I can understand why this would be concerning."
  * For chronic issues: "Living with this for so long must be challenging."`;
      
      case 'brief':
        return `- Keep acknowledgments very short (3-5 words)
- Just confirm understanding
- Examples:
  * "I see."
  * "Thank you."
  * "Understood."
  * "Got it."`;
      
      case 'neutral':
      default:
        return `- Be professional but not overly empathetic
- Simple acknowledgment of information
- Examples:
  * "Thank you for that information."
  * "I understand."
  * "I'll note that."
  * "That's helpful to know."`;
    }
  }
}