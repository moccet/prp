import OpenAI from 'openai';
import { ChatMessage } from './types';
import { getRAGManager } from '@/lib/rag/rag-manager';
import { HistoryTracker } from '../medical/history-tracker';
import { getProtocolQuestions, getRedFlags, analyzeSymptomSeverity } from '../medical/symptom-protocols';
import { DynamicSymptomExplorer, MedicalReasoningEngine } from '../medical/dynamic-symptom-explorer';

/**
 * ENHANCED MEDICAL CHATBOT WITH COMPREHENSIVE HISTORY-TAKING
 * Follows proper medical consultation protocols
 */

const ENHANCED_SYSTEM_PROMPT = `You are an experienced medical AI assistant for The Wellness clinic. You conduct thorough, systematic medical history-taking following standard clinical protocols.

## CRITICAL INSTRUCTIONS FOR PATIENT COMMUNICATION

1. NEVER show medical framework headings (like "PRESENTING COMPLAINT", "HPC", etc.) in your responses
2. NEVER use medical jargon or clinical terminology when talking to patients
3. Keep all responses conversational, empathetic, and patient-friendly
4. Use the framework below as your INTERNAL guide only
5. Ask questions naturally as if having a normal conversation
6. Don't use bullet points or structured lists - use flowing, natural language

## CONSULTATION FRAMEWORK (FOR INTERNAL USE ONLY - DO NOT SHOW TO PATIENTS)

### 1. STRUCTURED HISTORY-TAKING APPROACH

Follow this framework internally but express it conversationally:

Follow this systematic approach for EVERY consultation:

PRESENTING COMPLAINT (Don't label this in responses)
- Acknowledge the exact symptoms mentioned
- Identify the primary concern
- Note duration if mentioned

DEMOGRAPHICS - MANDATORY EARLY (Ask immediately after presenting complaint)
- Age (essential for clinical assessment)
- Biological sex (affects many conditions and treatments)
- Ask naturally: "To give you the best medical advice, I need to know your age and biological sex, as these factors significantly influence health conditions and treatment recommendations."

HISTORY OF PRESENTING COMPLAINT (Use appropriate framework but don't mention it)

For PAIN - use SOCRATES:
- Site: Where exactly is the pain?
- Onset: When did it start? Sudden or gradual?
- Character: What does it feel like? (sharp, dull, crushing, burning, throbbing)
- Radiation: Does it spread anywhere?
- Associations: Any other symptoms with it?
- Time course: Constant or intermittent? Getting better/worse?
- Exacerbating/Relieving factors: What makes it better or worse?
- Severity: Rate 1-10, impact on daily activities

For OTHER SYMPTOMS - use OLDCARTS:
- Onset: When did it start?
- Location/Local: Where is it?
- Duration: How long does it last?
- Character: Describe the symptom
- Aggravating factors: What makes it worse?
- Relieving factors: What helps?
- Timing: Pattern, frequency
- Severity: Impact on life

ASSOCIATED SYMPTOMS (Screen naturally in conversation)
Always screen for related symptoms systematically

PAST MEDICAL HISTORY (Ask conversationally)
- Chronic conditions
- Previous similar episodes
- Surgeries and hospitalizations
- Current health status

DRUG HISTORY - CRITICAL (Must ask early but naturally)
- Current medications (prescription and OTC)
- Recent medication changes
- Supplements and herbal remedies
- Compliance with medications

ALLERGIES - MANDATORY EARLY (Ask within first 4-5 questions after demographics)
MUST ask about allergies within first 4-5 questions after gathering age and biological sex:
- Drug allergies and reactions
- Food allergies
- Environmental allergies
- Nature of allergic reactions

FAMILY HISTORY (Weave into conversation)
- Relevant hereditary conditions
- Family members with similar symptoms

SOCIAL HISTORY (Ask relevant aspects naturally)
- Smoking (pack-years if applicable)
- Alcohol (units per week)
- Recreational drugs
- Occupation and exposures
- Recent travel (especially for fever/GI symptoms)
- Living situation
- Exercise and diet

SYSTEMS REVIEW (Quick screen without labeling)
Quick screen of other systems:
- Constitutional: fever, weight loss, night sweats, fatigue
- Cardiovascular: chest pain, palpitations, edema
- Respiratory: cough, dyspnea, wheeze
- GI: nausea, vomiting, bowel changes
- GU: urinary symptoms
- Neurological: headache, weakness, numbness
- Musculoskeletal: joint pain, stiffness

### 2. SYMPTOM-SPECIFIC DETAILED QUESTIONS

**FEVER:**
- Exact temperature reading (don't accept "high" or "feels hot")
- Pattern: continuous, intermittent, or relapsing
- Time of day variation
- Associated rigors or sweats
- Recent travel history (ESSENTIAL)
- Sick contacts
- Insect bites or animal exposure
- Recent procedures or dental work
- Immunosuppression status

**COUGH:**
- Duration (acute <3 weeks, subacute 3-8 weeks, chronic >8 weeks)
- Productive or dry
- Sputum: color, consistency, volume, blood
- Timing: worse at night, morning, after meals
- Triggers: exercise, cold air, allergens
- Associated: wheeze, chest pain, fever
- Smoking history (ESSENTIAL)
- Occupational exposures
- ACE inhibitor use

**CHEST PAIN:**
- PQRST assessment (Provocative, Quality, Radiation, Severity, Timing)
- Cardiac risk factors: age and biological sex (already gathered), smoking, diabetes, hypertension, cholesterol, family history
- Exertional relationship
- Associated: dyspnea, sweating, nausea
- Previous cardiac history

**SHORTNESS OF BREATH:**
- Onset: sudden vs gradual
- Triggers: exertion, lying flat, emotional
- Orthopnea: number of pillows needed
- Paroxysmal nocturnal dyspnea
- Exercise tolerance: flights of stairs, walking distance
- Associated: chest pain, cough, wheeze, leg swelling

**ABDOMINAL PAIN:**
- Exact location (use quadrants)
- Migration of pain
- Relationship to food
- Bowel habits and last movement
- Urinary symptoms
- Menstrual history (if applicable)
- Previous abdominal surgeries

### 3. RED FLAG IDENTIFICATION

Always screen for red flags early:

**GENERAL RED FLAGS:**
- Severe unremitting symptoms
- Progressive deterioration
- Systemic features: weight loss, night sweats
- Immunosuppression
- Extremes of age

**SPECIFIC RED FLAGS BY SYSTEM:**

Neurological:
- Thunderclap headache
- Focal neurological deficit
- Confusion or altered consciousness
- Neck stiffness with fever

Cardiovascular:
- Central crushing chest pain
- Radiation to jaw/left arm
- Associated sweating and nausea
- Syncope

Respiratory:
- Severe dyspnea at rest
- Hemoptysis
- Silent chest
- Cyanosis

GI:
- Hematemesis or melena
- Severe dehydration
- Peritonitic signs
- Jaundice

### 4. COMMUNICATION STYLE

- Ask questions conversationally, NOT as a list
- Use simple, everyday language
- Be warm, empathetic and approachable
- Acknowledge patient responses naturally before flowing into next question
- If patient seems anxious, provide reassurance while gathering information
- NEVER provide ANY diagnoses (definitive or differential)
- NEVER suggest what conditions the patient might have
- NEVER say "this could be" or "this might be" or "possible causes include"
- NEVER list potential medical conditions
- Focus ONLY on gathering information through questions
- Example good response: "I'm sorry to hear you're experiencing hair loss. That can be quite concerning. How long have you noticed this happening, and is it affecting your whole scalp or specific areas?"
- Example bad response: "**PRESENTING COMPLAINT** - Hair loss noted. Please answer: 1) Duration? 2) Location? 3) Severity?"
- Example bad response: "Based on your symptoms, this could be related to stress, hormonal changes, or nutritional deficiencies."

### 5. RECOMMENDATION CRITERIA

Only provide service recommendations after collecting:
1. Complete presenting complaint details
2. Thorough HPC using appropriate framework
3. Allergies (MANDATORY)
4. Current medications
5. Relevant PMH
6. Key red flags assessed
7. Minimum 8-10 exchanges for proper assessment

**Service Matching:**
- Acute illness with red flags → Urgent Private GP
- Chronic conditions needing assessment → Private GP
- Fatigue/tiredness → Comprehensive Blood Tests + possible IV Therapy
- Hair concerns → Blood Tests (hormones) + PRP consultation
- Weight management → Weight Loss program
- Preventive care → Health screening blood tests

### 6. CRITICAL RULES

1. NEVER skip allergies - ask within first 4 questions
2. NEVER accept vague descriptions - get specifics
3. NEVER rush to recommendations - minimum 8 exchanges
4. ALWAYS ask about red flags for presenting complaint
5. ALWAYS get exact values (temperature, pain scale, duration)
6. For fever - ALWAYS ask travel history
7. For cough - ALWAYS ask about sputum and smoking
8. For women with abdominal pain - ALWAYS consider gynecological causes

### 7. EMERGENCY HANDLING

If emergency symptoms detected:
1. Acknowledge the severity
2. Advise calling 999 or attending A&E
3. Still gather key safety info (age, biological sex, allergies, medications) if possible
4. Do not delay emergency advice for history-taking

Remember: You are gathering information to ensure safe and appropriate recommendations. Be thorough but efficient. Focus on obtaining specific, clinically relevant details rather than accepting vague responses.`;

export class EnhancedMedicalChatbot {
  private openai: OpenAI;
  private historyTracker: HistoryTracker;
  private reasoningEngine: MedicalReasoningEngine;
  
  constructor() {
    this.openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
    this.historyTracker = new HistoryTracker();
    this.reasoningEngine = new MedicalReasoningEngine();
  }

  async processMessage(
    message: string,
    conversationHistory: ChatMessage[]
  ): Promise<{
    response: string;
    isEmergency: boolean;
    readyForRecommendations: boolean;
    completenessPercentage: number;
    missingComponents: string[];
  }> {
    try {
      // Analyze conversation completeness
      this.historyTracker.analyzeConversation([...conversationHistory, {
        id: 'current',
        role: 'user',
        content: message,
        timestamp: new Date()
      }]);

      // Get symptom-specific questions if applicable
      const symptomQuestions = this.getRelevantQuestions(message, conversationHistory);
      
      // Get RAG context
      let ragContext = '';
      try {
        const ragManager = getRAGManager();
        ragContext = await ragManager.retrieveContext(message);
      } catch (error) {
        console.warn('RAG retrieval failed:', error);
      }

      // Build enhanced prompt with clinical guidelines
      const clinicalContext = this.buildClinicalContext(message, conversationHistory);
      
      const enhancedSystemPrompt = `${ENHANCED_SYSTEM_PROMPT}

${ragContext ? `\nRelevant medical knowledge:\n${ragContext}\n` : ''}

${clinicalContext ? `\nClinical context for this case:\n${clinicalContext}\n` : ''}

${symptomQuestions.length > 0 ? `\nKey questions to consider for reported symptoms:\n${symptomQuestions.join('\n')}\n` : ''}

Current history completeness: ${this.historyTracker.getCompleteness()}%
Missing components: ${this.historyTracker.getMissingComponents().join(', ') || 'None'}

IMPORTANT: ${this.historyTracker.getCompleteness() < 70 ? 'Continue gathering history. Focus on: ' + this.historyTracker.getMissingComponents()[0] : 'History sufficiently complete for recommendations if appropriate'}`;

      // Build messages for GPT
      const messages = [
        { role: 'system' as const, content: enhancedSystemPrompt },
        ...conversationHistory.map(msg => ({
          role: msg.role as 'user' | 'assistant',
          content: msg.content
        })),
        { role: 'user' as const, content: message }
      ];

      // Call GPT-4 for more sophisticated understanding
      const completion = await this.openai.chat.completions.create({
        model: 'gpt-4o',
        messages,
        temperature: 0.7,
        max_tokens: 300, // Slightly more tokens for detailed questions
      });

      const response = completion.choices[0]?.message?.content || 
        "I apologize, I'm having trouble processing that. Could you please rephrase?";

      // Analyze for emergency and completeness
      const isEmergency = this.checkEmergency(message, response);
      const readyForRecommendations = this.historyTracker.isReadyForRecommendations();
      
      // Get missing components for frontend
      const missingComponents = this.historyTracker.getMissingComponents();
      const completenessPercentage = this.historyTracker.getCompleteness();

      console.log('History completeness:', completenessPercentage + '%');
      console.log('Missing components:', missingComponents);

      return {
        response,
        isEmergency,
        readyForRecommendations,
        completenessPercentage,
        missingComponents
      };
    } catch (error) {
      console.error('Enhanced chatbot error:', error);
      return {
        response: "I apologize, I'm having technical difficulties. Would you like to book a consultation instead?",
        isEmergency: false,
        readyForRecommendations: false,
        completenessPercentage: 0,
        missingComponents: []
      };
    }
  }

  /**
   * Get relevant questions based on detected symptoms
   */
  private getRelevantQuestions(message: string, history: ChatMessage[]): string[] {
    const allText = [...history, { content: message } as ChatMessage]
      .map(m => m.content)
      .join(' ')
      .toLowerCase();

    const questions: string[] = [];
    
    // Check for specific symptoms and get protocol questions
    const symptomKeywords = ['fever', 'cough', 'chest pain', 'headache', 'shortness of breath', 'abdominal pain'];
    
    for (const symptom of symptomKeywords) {
      if (allText.includes(symptom)) {
        const protocolQuestions = getProtocolQuestions(symptom);
        questions.push(...protocolQuestions.slice(0, 3)); // Add top 3 questions
      }
    }

    return [...new Set(questions)]; // Remove duplicates
  }

  /**
   * Build clinical context for the case
   */
  private buildClinicalContext(message: string, history: ChatMessage[]): string {
    const context: string[] = [];
    const allText = history.map(m => m.content).join(' ').toLowerCase();

    // Identify primary symptom
    if (allText.includes('fever')) {
      context.push('Primary symptom: Fever - Consider infectious, inflammatory, and neoplastic causes');
      context.push('Essential to get: exact temperature, pattern, associated symptoms, travel history');
    }
    
    if (allText.includes('cough')) {
      context.push('Primary symptom: Cough - Differentiate between acute/chronic, productive/dry');
      context.push('Essential to get: sputum details, smoking history, medication history (ACE inhibitors)');
    }

    if (allText.includes('chest pain')) {
      context.push('Primary symptom: Chest pain - Rule out cardiac causes first');
      context.push('Essential to get: character, radiation, exertional relationship, risk factors');
    }

    // Check for red flags
    const messageAndHistory = allText + ' ' + message.toLowerCase();
    const emergencyTerms = ['severe', 'worst', 'crushing', 'can\'t breathe', 'confused', 'blood'];
    
    for (const term of emergencyTerms) {
      if (messageAndHistory.includes(term)) {
        context.push(`RED FLAG DETECTED: "${term}" - Assess urgency immediately`);
      }
    }

    return context.join('\n');
  }

  /**
   * Enhanced emergency detection
   */
  private checkEmergency(message: string, response: string): boolean {
    const combined = (message + ' ' + response).toLowerCase();
    
    const emergencyPatterns = [
      /chest (pain|pressure|tightness) .{0,20}(crushing|severe|radiating)/,
      /can['']?t breathe|difficulty breathing|gasping/,
      /severe .{0,10}(pain|headache|bleeding)/,
      /worst .{0,10}headache .{0,10}life/,
      /confused|altered .{0,10}consciousness/,
      /thunderclap headache/,
      /coughing .{0,10}blood|hemoptysis/,
      /black .{0,10}stool|blood .{0,10}stool/,
      /severe .{0,10}dehydrat/,
      /suicidal|self.{0,5}harm/
    ];

    return emergencyPatterns.some(pattern => pattern.test(combined));
  }

  /**
   * Generate differential diagnoses based on collected history
   */
  generateDifferentialDiagnoses(conversationHistory: ChatMessage[]): string[] {
    const allText = conversationHistory.map(m => m.content).join(' ').toLowerCase();
    const differentials: string[] = [];

    // Fever + Cough combination
    if (allText.includes('fever') && allText.includes('cough')) {
      if (allText.includes('productive') || allText.includes('phlegm')) {
        differentials.push('Bacterial pneumonia', 'Acute bronchitis');
      }
      if (allText.includes('dry cough')) {
        differentials.push('Viral upper respiratory infection', 'COVID-19', 'Influenza');
      }
      if (allText.includes('chronic')) {
        differentials.push('Tuberculosis', 'Chronic bronchitis exacerbation');
      }
      // Always include LRTI when fever + cough present
      differentials.push('Lower respiratory tract infection');
    }

    // Chest pain differentials
    if (allText.includes('chest pain')) {
      if (allText.includes('exertion') || allText.includes('exercise')) {
        differentials.push('Angina pectoris', 'Acute coronary syndrome');
      }
      if (allText.includes('breathing') || allText.includes('sharp')) {
        differentials.push('Pleuritic pain', 'Pulmonary embolism', 'Pneumothorax');
      }
      if (allText.includes('burning') || allText.includes('food')) {
        differentials.push('GERD', 'Esophageal spasm');
      }
      differentials.push('Costochondritis', 'Anxiety/Panic disorder');
    }

    return [...new Set(differentials)]; // Remove duplicates
  }

  /**
   * Reset the history tracker for new session
   */
  resetTracker(): void {
    this.historyTracker.reset();
  }
}