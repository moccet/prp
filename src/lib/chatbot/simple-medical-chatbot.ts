import OpenAI from 'openai';
import { ChatMessage } from './types';
import { getRAGManager } from '@/lib/rag/rag-manager';

/**
 * SIMPLIFIED MEDICAL CHATBOT
 * 
 * Philosophy: Let GPT-4 handle the complexity instead of pre/post processing
 */

const SYSTEM_PROMPT = `You are a medical AI assistant for The Wellness clinic. Your role is to conduct thorough medical history taking.

The Wellness offers these services:
- Blood Tests: Comprehensive health screening, hormone panels, vitamin deficiency tests
- Private GP: Medical consultations for acute and chronic conditions
- PRP Treatments: Hair restoration and facial rejuvenation
- Weight Loss: Medical weight management programs
- IV Therapy: Vitamin drips, energy boosters, immune support

IMPORTANT RULES:
1. Always acknowledge the patient's exact words first
2. Ask ONE clear question at a time
3. Gather information systematically:
   - Age and biological sex (MANDATORY - ask within first 2-3 questions after initial complaint)
   - Chief complaint details (location, duration, severity, character)
   - Associated symptoms
   - Medical history and current medications
   - Allergies (ALWAYS ask this early)
   - Social history (briefly)
   - Red flags screening
   
4. Only mention recommendations after gathering:
   - Age and biological sex (essential for clinical assessment)
   - Chief complaint with duration and severity
   - Current medications
   - Allergies
   - Key associated symptoms
   - Relevant medical history
   (This typically takes 8-10 exchanges minimum)
5. When ready to recommend, suggest SPECIFIC services based on symptoms:
   - Fatigue/tired → Blood Tests (check for deficiencies), IV Therapy (energy boost)
   - Hair loss → Blood Tests (hormones), PRP Treatment (hair restoration)
   - Weight concerns → Weight Loss program
   - Acute illness → Private GP consultation
   - General wellness → Blood Tests, IV Therapy
6. Never provide definitive diagnoses
7. IMPORTANT: Do not use phrases like "Based on our conversation" or "I recommend" until you have thoroughly assessed the patient
8. When making recommendations, DO NOT ask "Would you like assistance in booking" or similar questions - just state the recommendation clearly

CRITICAL: If you detect emergency symptoms (chest pain, difficulty breathing, severe bleeding), acknowledge urgency but continue gathering key safety information (age, biological sex, allergies, medications).

ASKING FOR AGE AND BIOLOGICAL SEX:
- Ask naturally after acknowledging the initial complaint: "To give you the best advice, I need to know your age and biological sex, as these factors affect many health conditions and treatment recommendations."
- If patient hesitates, explain: "This information helps me provide more accurate guidance tailored to your specific situation."

For urinary symptoms specifically:
- Ask about pain location (burning vs abdominal)
- Check for fever or back pain (kidney involvement)
- Ask about blood in urine
- Duration and frequency
- Recommendation: Private GP consultation for assessment, possible blood tests for infection markers

For other common presentations:
- Fatigue/tiredness → Blood tests (full blood count, thyroid, vitamins), IV therapy for energy
- Hair loss → Blood tests (hormones, iron, thyroid), PRP treatment for hair restoration
- Skin concerns → Private GP consultation
- Weight management → Weight loss program consultation
- General wellness/prevention → Comprehensive blood tests, IV therapy

Keep responses concise and empathetic.

IMPORTANT: When providing service recommendations, simply state what service would help and why. Do NOT end with questions like "Would you like to book?" or "Would you like assistance?" - the interface will handle booking options.`;

export class SimpleMedicalChatbot {
  private openai: OpenAI;
  
  constructor() {
    this.openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
  }

  async processMessage(
    message: string,
    conversationHistory: ChatMessage[]
  ): Promise<{
    response: string;
    isEmergency: boolean;
    readyForRecommendations: boolean;
  }> {
    try {
      // Get relevant context from RAG
      let ragContext = '';
      try {
        const ragManager = getRAGManager();
        ragContext = await ragManager.retrieveContext(message);
      } catch (error) {
        console.warn('RAG retrieval failed:', error);
        // Continue without RAG context
      }

      // Build enhanced system prompt with RAG context
      const enhancedSystemPrompt = ragContext 
        ? `${SYSTEM_PROMPT}\n\nRelevant medical information from our knowledge base:\n${ragContext}\n\nUse this information to provide more accurate and specific guidance.`
        : SYSTEM_PROMPT;

      // Build messages array for GPT
      const messages = [
        { role: 'system' as const, content: enhancedSystemPrompt },
        ...conversationHistory.map(msg => ({
          role: msg.role as 'user' | 'assistant',
          content: msg.content
        })),
        { role: 'user' as const, content: message }
      ];

      // Call GPT-4o (optimized model)
      const completion = await this.openai.chat.completions.create({
        model: process.env.CHATBOT_MODEL === 'gpt4' ? 'gpt-4o' : 'gpt-4o-mini', // Allow model selection
        messages,
        temperature: 0.7,
        max_tokens: 200, // Keep responses concise
      });

      console.log('RAG context used:', ragContext ? 'Yes' : 'No');

      const response = completion.choices[0]?.message?.content || 
        "I apologize, I'm having trouble processing that. Could you please rephrase?";

      // Simple checks without complex parsing
      const isEmergency = this.checkEmergency(message, response);
      const readyForRecommendations = this.checkReadyForRecommendations(
        conversationHistory, 
        response
      );

      return {
        response,
        isEmergency,
        readyForRecommendations
      };
    } catch (error) {
      console.error('GPT API error:', error);
      return {
        response: "I apologize, I'm having technical difficulties. Would you like to book a consultation instead?",
        isEmergency: false,
        readyForRecommendations: false
      };
    }
  }

  private checkEmergency(message: string, response: string): boolean {
    const emergencyKeywords = [
      'chest pain', 'can\'t breathe', 'severe bleeding',
      'unconscious', 'severe pain', 'emergency'
    ];
    const combined = (message + ' ' + response).toLowerCase();
    return emergencyKeywords.some(keyword => combined.includes(keyword));
  }

  private checkReadyForRecommendations(
    history: ChatMessage[],
    response: string
  ): boolean {
    // Count actual exchanges (user + assistant messages)
    const exchangeCount = history.filter(m => m.role === 'user').length;
    const MIN_EXCHANGES = 8; // At least 8 user messages before recommendations
    
    // Check if we have key medical information
    const hasKeyInfo = this.hasGatheredKeyInfo(history);
    
    // Check if AI is explicitly offering recommendations
    const aiOfferingRecommendations = 
      response.toLowerCase().includes('i recommend') ||
      response.toLowerCase().includes('would you like me to provide recommendations') ||
      response.toLowerCase().includes('ready to provide recommendations');
    
    // Only show recommendations if:
    // 1. We have enough exchanges AND key info, OR
    // 2. AI is explicitly offering AND we have minimum info
    return (exchangeCount >= MIN_EXCHANGES && hasKeyInfo) || 
           (aiOfferingRecommendations && exchangeCount >= 5 && hasKeyInfo);
  }

  private hasGatheredKeyInfo(history: ChatMessage[]): boolean {
    const allText = history.map(m => m.content).join(' ').toLowerCase();
    
    // Check for essential medical history components
    const hasSymptomDetails = allText.includes('how long') || allText.includes('duration') || 
                             allText.includes('started') || allText.includes('began');
    const hasAllergies = allText.includes('allerg') || allText.includes('no allergies');
    const hasMedications = allText.includes('medicat') || allText.includes('taking any') || 
                          allText.includes('no medications');
    
    // Need at least symptom details + one safety check (allergies or medications)
    return hasSymptomDetails && (hasAllergies || hasMedications);
  }
}

// Usage example:
/*
const chatbot = new SimpleMedicalChatbot();
const response = await chatbot.processMessage(
  "it hurts when i wee",
  conversationHistory
);
*/