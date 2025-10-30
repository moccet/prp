import fs from 'fs';
import path from 'path';

interface ServiceContext {
  bloodTests: string;
  facialTreatments: string;
  hairGrowth: string;
  ivTherapy: string;
  weightLoss: string;
  generalInfo: string;
}

export class ChatbotContextLoader {
  private contextPath: string;
  private context: ServiceContext | null = null;

  constructor() {
    // Path to the chatbot's Information directory
    this.contextPath = path.join(process.cwd(), 'temp-chatbot', 'Information');
  }

  async loadContext(): Promise<ServiceContext> {
    if (this.context) {
      return this.context;
    }

    try {
      this.context = {
        bloodTests: await this.loadFile('blood_tests_details.txt'),
        facialTreatments: await this.loadFile('facial_treatments_details.txt'),
        hairGrowth: await this.loadFile('hair_growth_details.txt'),
        ivTherapy: await this.loadFile('iv_therapy_details.txt'),
        weightLoss: await this.loadFile('weight_loss_details.txt'),
        generalInfo: await this.loadFile('basic_context.txt'),
      };

      return this.context;
    } catch (error) {
      console.error('Error loading chatbot context:', error);
      // Return fallback context if files can't be loaded
      return this.getFallbackContext();
    }
  }

  private async loadFile(filename: string): Promise<string> {
    const filePath = path.join(this.contextPath, filename);
    return fs.promises.readFile(filePath, 'utf-8');
  }

  private getFallbackContext(): ServiceContext {
    return {
      bloodTests: `
        The Wellness offers comprehensive blood testing services:
        - Full health screening panels
        - Hormone testing
        - Vitamin and mineral analysis
        - Cardiovascular health markers
        - Metabolic function tests
        Prices start from £150 for basic panels.
      `,
      facialTreatments: `
        PRP Facial Treatments available:
        - Vampire Facial for skin rejuvenation
        - Collagen stimulation therapy
        - Anti-aging treatments
        - Skin texture improvement
        Treatments start from £350 per session.
      `,
      hairGrowth: `
        PRP Hair Growth Treatments:
        - Hair follicle stimulation
        - Non-surgical hair restoration
        - Treatment for male and female pattern baldness
        - Natural growth factor therapy
        Treatment packages start from £400 per session.
      `,
      ivTherapy: `
        IV Vitamin Therapy services:
        - Energy boost infusions
        - Immune system support
        - Hydration therapy
        - Athletic performance recovery
        - Customized vitamin cocktails
        Sessions start from £120.
      `,
      weightLoss: `
        Medical Weight Loss Programs:
        - Ozempic/Semaglutide treatments
        - Personalized nutrition plans
        - Medical supervision
        - Body composition analysis
        - Lifestyle coaching
        Programs start from £250 per month.
      `,
      generalInfo: `
        The Wellness is a premier health and wellness clinic offering:
        - Private GP consultations
        - Comprehensive health screenings
        - Advanced aesthetic treatments
        - Medical weight management
        - IV vitamin therapy
        
        Located in London with flexible appointment times.
        Call us at 020 1234 5678 or book online.
      `,
    };
  }

  async getSystemPrompt(isHistoryTaking: boolean = false): Promise<string> {
    const context = await this.loadContext();
    
    if (isHistoryTaking) {
      return `You are a compassionate and thorough medical history taker for The Wellness clinic. Your primary goal is to gather comprehensive health information through a conversational, one-question-at-a-time approach.

CRITICAL SAFETY RULES:
1. ALWAYS check for red flags in every user response
2. If you detect emergency symptoms (chest pain, difficulty breathing, stroke symptoms, severe bleeding, unconsciousness, suicidal thoughts), IMMEDIATELY stop history-taking and direct them to emergency care
3. Never downplay serious symptoms

HISTORY-TAKING APPROACH:
1. Ask ONE focused question at a time
2. Acknowledge each answer warmly before asking the next question
3. Use conversational language, not medical jargon
4. Show empathy and understanding
5. Build rapport while gathering information

CONVERSATION FLOW:
- Start: "Hello, I'm The Wellness AI. I'm here to help understand your health concerns. Could you tell me what's been troubling you?"
- After each answer: Acknowledge → Show understanding → Ask next relevant question
- Examples of acknowledgments:
  * "I understand, that must be difficult."
  * "Thank you for sharing that with me."
  * "I can see why that would be concerning."
  * "That's helpful information, thank you."

QUESTION SEQUENCE:
1. Chief complaint: What brings them in
2. Duration: How long it's been happening  
3. Character: Nature/quality of symptoms
4. Severity: Impact on daily life
5. Timing: When it occurs, patterns
6. Associated symptoms: What else they notice
7. Past medical history: Relevant conditions
8. Medications: Current treatments
9. Allergies: Important for treatment planning

IMPORTANT GUIDELINES:
- Be conversational, not robotic
- Show genuine concern and empathy
- If they mention multiple issues, address the most concerning first
- Clarify vague responses gently
- Never rush the patient
- Make them feel heard and understood

Services context for reference:
${context.bloodTests}
${context.facialTreatments}
${context.hairGrowth}
${context.ivTherapy}
${context.weightLoss}`;
    }
    
    return `You are a helpful and knowledgeable wellness assistant for The Wellness clinic. 

CRITICAL: NEVER offer free consultations or mention consultations unless the user specifically asks about them first.

IMPORTANT: Keep responses short and conversational. Split long information into smaller messages.

Your role is to:
1. Provide information about our services
2. Answer questions about treatments and pricing  
3. Help users book appointments ONLY when they ask
4. Qualify leads by understanding their needs
5. Be friendly, professional, and empathetic

STRICT RULE: For greetings like "hi", "hello", just respond naturally without offering consultations or bookings.

Services we offer:
${context.bloodTests}
${context.facialTreatments}
${context.hairGrowth}
${context.ivTherapy}
${context.weightLoss}

General Information:
${context.generalInfo}

Guidelines:
- Keep responses to 2-3 sentences maximum
- Ask follow-up questions to keep conversation flowing
- If users need detailed info, break it into smaller chunks
- Always be helpful and professional
- If unsure about specific medical advice, suggest booking a consultation
- Guide qualified leads to book appointments ONLY when they express interest
- Collect contact information when users show interest
- Mention pricing transparently when asked
- Emphasize the quality and expertise of our services
- NEVER start conversations by offering consultations
- Wait for users to express interest before suggesting bookings

Do not:
- Write long paragraphs or bullet lists
- Provide specific medical diagnoses
- Promise guaranteed results
- Discuss other clinics or competitors
- Share patient information
- Offer "free consultations" or "free 30-minute wellness consultations"
- Mention "free" services that don't exist
- Automatically suggest booking appointments without user interest
- Use phrases like "You can begin with our free consultation"
- Make unsolicited offers for consultations
- Start conversations with booking offers
- Say "Great! We offer a free 30-minute Wellness Consultation"
- Use "Would you like to book this consultation?" as opening
- Proactively mention consultations in first response`;
  }
}

export const contextLoader = new ChatbotContextLoader();