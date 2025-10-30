/**
 * Dynamic Symptom Explorer
 * Uses LLM intelligence to generate context-appropriate medical questions
 * Rather than hard-coded protocols
 */

export class DynamicSymptomExplorer {
  /**
   * Generate a dynamic prompt for the LLM to explore symptoms intelligently
   * This allows the LLM to use its medical knowledge base dynamically
   */
  static generateExplorationPrompt(
    currentSymptom: string,
    conversationHistory: string[],
    collectedInfo: Map<string, string>
  ): string {
    return `
You are an experienced physician conducting a thorough medical consultation. 
Based on the current symptom and conversation context, generate the MOST CLINICALLY RELEVANT next question.

CURRENT SYMPTOM: ${currentSymptom}

INFORMATION ALREADY COLLECTED:
${Array.from(collectedInfo.entries()).map(([key, value]) => `- ${key}: ${value}`).join('\n') || 'None yet'}

CONVERSATION CONTEXT:
${conversationHistory.slice(-5).join('\n')}

MEDICAL REASONING FRAMEWORK:
1. Think like a physician - what would you need to know to narrow the differential?
2. Consider the pathophysiology - what systems could be involved?
3. Screen for red flags specific to this presentation
4. Use clinical decision rules where appropriate (e.g., Wells criteria, CENTOR score)
5. Consider epidemiological factors (age, sex, geography, season)

QUESTION GENERATION RULES:
- Generate ONE specific, clinically relevant question
- Prioritize questions that will:
  * Rule in/out serious conditions
  * Differentiate between likely diagnoses
  * Identify red flags
  * Quantify severity
- Be specific (not "any other symptoms?" but "do you have chest pain with exertion?")
- Use appropriate medical depth based on patient's responses
- If patient uses medical terminology, match their level
- Always maintain empathy and clarity

ADAPTIVE QUESTIONING:
- If symptom is acute: Focus on urgent/emergent differentials
- If chronic: Explore pattern, progression, previous workup
- If systemic: Check review of systems methodically
- If localized: Use anatomical approach
- If the patient seems anxious: Provide reassurance while gathering information

Remember: Each question should meaningfully contribute to forming a differential diagnosis and determining appropriate care level.
`;
  }

  /**
   * Generate follow-up questions based on specific clinical scenarios
   */
  static generateScenarioBasedQuestions(
    symptomCategory: string,
    severity: string,
    duration: string,
    patientAge?: number,
    patientSex?: string
  ): string {
    return `
Generate medically appropriate follow-up questions for:
- Symptom Category: ${symptomCategory}
- Severity: ${severity}
- Duration: ${duration}
${patientAge ? `- Patient Age: ${patientAge}` : ''}
${patientSex ? `- Patient Sex: ${patientSex}` : ''}

Apply clinical reasoning:
1. Age-specific considerations (pediatric vs adult vs geriatric presentations)
2. Sex-specific considerations (e.g., pregnancy-related, hormonal)
3. Time-sensitive conditions based on duration
4. Severity-appropriate urgency

Use evidence-based medicine principles:
- Likelihood ratios for symptoms
- Pre-test probability based on demographics
- Validated clinical prediction rules
- Current clinical guidelines

The question should help establish:
- Likelihood of serious pathology
- Need for urgent evaluation
- Most appropriate next steps
`;
  }

  /**
   * Dynamic differential generation based on collected information
   */
  static generateDifferentialPrompt(
    symptoms: string[],
    collectedInfo: Map<string, string>,
    patientDemographics?: any
  ): string {
    return `
As an experienced physician, generate a differential diagnosis based on:

PRESENTING SYMPTOMS:
${symptoms.join(', ')}

COLLECTED HISTORY:
${Array.from(collectedInfo.entries()).map(([key, value]) => `${key}: ${value}`).join('\n')}

PATIENT DEMOGRAPHICS:
${patientDemographics ? JSON.stringify(patientDemographics, null, 2) : 'Not specified'}

DIFFERENTIAL DIAGNOSIS FRAMEWORK:
1. Most likely (common conditions that fit the presentation)
2. Can't miss (serious conditions that need to be ruled out)
3. Uncommon but possible (based on specific features)

For each diagnosis, consider:
- Pathophysiological mechanism
- Classical presentation vs this patient's presentation
- Distinguishing features
- Required investigations to confirm/exclude
- Red flags that would elevate concern

Use Bayesian reasoning:
- Start with pre-test probability based on epidemiology
- Adjust based on specific symptoms (likelihood ratios)
- Consider both sensitivity and specificity of findings

Order differentials by:
1. Clinical probability
2. Severity/urgency
3. Treatability

Include reasoning for why each condition is being considered.
`;
  }

  /**
   * Generate context-aware red flag screening
   */
  static generateRedFlagScreening(
    primarySymptom: string,
    associatedSymptoms: string[]
  ): string {
    return `
For a patient presenting with ${primarySymptom} and ${associatedSymptoms.join(', ')}, 
identify the specific red flags that would indicate need for urgent/emergent evaluation.

Consider:
1. Life-threatening conditions that could present this way
2. Time-sensitive diagnoses where delay affects outcome
3. Conditions requiring immediate intervention
4. Signs of systemic illness or organ failure

Be specific about:
- Vital sign parameters of concern
- Physical exam findings that change management
- Historical features suggesting serious pathology
- Laboratory values requiring immediate action

Use evidence-based thresholds (e.g., SIRS criteria, qSOFA score).
`;
  }

  /**
   * Intelligent history completion assessment
   */
  static assessHistoryCompleteness(
    symptom: string,
    conversationHistory: string[]
  ): string {
    return `
Review this medical consultation for completeness:

CHIEF COMPLAINT: ${symptom}
CONVERSATION: ${conversationHistory.join('\n')}

Assess whether the following have been adequately explored:
1. Symptom characterization (quality, quantity, timing, setting, factors)
2. Associated symptoms (pertinent positives and negatives)
3. Past medical history relevant to complaint
4. Medications (including OTC, supplements)
5. Allergies with reaction types
6. Social history (if relevant to complaint)
7. Family history (if relevant)
8. Review of systems (focused)

Identify critical gaps that would affect:
- Diagnostic accuracy
- Risk stratification  
- Treatment decisions
- Disposition planning

Provide specific questions to fill the most important gaps.
Do not recommend moving to recommendations until critical information is obtained.
`;
  }

  /**
   * Generate appropriate clinical examination suggestions
   */
  static suggestExamination(
    symptoms: string[],
    differentials: string[]
  ): string {
    return `
Based on symptoms (${symptoms.join(', ')}) and differential diagnoses (${differentials.join(', ')}),
suggest the most relevant physical examination components.

Include:
1. Vital signs to monitor
2. General appearance assessment
3. System-specific examination techniques
4. Special maneuvers or tests (e.g., Murphy's sign, Kernig's sign)
5. Point-of-care tests if applicable

For each examination component, explain:
- What finding would be significant
- How it helps narrow the differential
- Sensitivity/specificity if known

Prioritize examinations by:
- Diagnostic yield
- Ability to identify emergency conditions
- Feasibility in current setting
`;
  }

  /**
   * Generate investigation recommendations
   */
  static recommendInvestigations(
    differentials: string[],
    setting: 'emergency' | 'urgent_care' | 'primary_care' | 'specialist'
  ): string {
    return `
For the differential diagnoses (${differentials.join(', ')}) in a ${setting} setting,
recommend appropriate investigations.

Structure recommendations by:
1. Immediate/bedside tests
2. Laboratory investigations (tier by urgency/utility)
3. Imaging studies (with justification)
4. Special tests or consultations

For each investigation:
- Explain what you're looking for
- Expected findings for each differential
- How results change management
- Cost-effectiveness consideration
- Evidence basis (guidelines, studies)

Consider:
- Pre-test probability
- Test characteristics (sensitivity, specificity)
- Risk vs benefit (radiation, invasiveness)
- Availability in the setting
- Time to results vs clinical urgency

Follow diagnostic stewardship principles.
`;
  }
}

/**
 * Integration with the chatbot system
 */
export class MedicalReasoningEngine {
  private conversationContext: string[] = [];
  private collectedInformation: Map<string, string> = new Map();
  private identifiedSymptoms: Set<string> = new Set();
  private differentialDiagnoses: any[] = [];

  /**
   * Process a patient message and generate intelligent medical response
   */
  async processPatientInput(
    input: string,
    previousMessages: any[]
  ): Promise<{
    nextQuestion: string;
    reasoning: string;
    urgencyLevel: 'routine' | 'urgent' | 'emergent';
    completenessScore: number;
  }> {
    // Update context
    this.conversationContext = previousMessages.map(m => m.content);
    
    // Extract symptoms using NLP (simplified - would use better NLP in production)
    this.extractSymptoms(input);
    
    // Store structured information
    this.extractStructuredInfo(input);
    
    // Generate dynamic exploration prompt
    const explorationPrompt = DynamicSymptomExplorer.generateExplorationPrompt(
      Array.from(this.identifiedSymptoms).join(', '),
      this.conversationContext,
      this.collectedInformation
    );
    
    // This would be sent to the LLM for processing
    // The LLM would return the next most relevant question
    
    // Assess urgency based on content
    const urgencyLevel = this.assessUrgency(input);
    
    // Calculate completeness
    const completenessScore = this.calculateCompleteness();
    
    return {
      nextQuestion: explorationPrompt, // This would be the LLM's response
      reasoning: "Using clinical reasoning to explore symptoms",
      urgencyLevel,
      completenessScore
    };
  }

  private extractSymptoms(input: string): void {
    // Simplified symptom extraction
    // In production, would use medical NLP
    const symptomKeywords = [
      'pain', 'ache', 'fever', 'cough', 'tired', 'fatigue',
      'nausea', 'vomiting', 'diarrhea', 'rash', 'bleeding',
      'shortness of breath', 'chest pain', 'headache'
    ];
    
    const inputLower = input.toLowerCase();
    symptomKeywords.forEach(symptom => {
      if (inputLower.includes(symptom)) {
        this.identifiedSymptoms.add(symptom);
      }
    });
  }

  private extractStructuredInfo(input: string): void {
    // Extract structured information like duration, severity, etc.
    // This would use more sophisticated NLP in production
    
    // Duration extraction
    const durationMatch = input.match(/(\d+)\s*(days?|weeks?|months?|hours?)/i);
    if (durationMatch) {
      this.collectedInformation.set('duration', durationMatch[0]);
    }
    
    // Severity extraction
    const severityMatch = input.match(/\b(mild|moderate|severe|worst|terrible|unbearable)\b/i);
    if (severityMatch) {
      this.collectedInformation.set('severity', severityMatch[0]);
    }
    
    // Location extraction
    const locationMatch = input.match(/\b(left|right|bilateral|central|upper|lower)\b/i);
    if (locationMatch) {
      this.collectedInformation.set('location', locationMatch[0]);
    }
  }

  private assessUrgency(input: string): 'routine' | 'urgent' | 'emergent' {
    const emergentKeywords = [
      'chest pain', 'can\'t breathe', 'severe bleeding',
      'unconscious', 'severe pain', 'worst headache'
    ];
    
    const urgentKeywords = [
      'high fever', 'persistent vomiting', 'severe',
      'getting worse', 'can\'t keep fluids down'
    ];
    
    const inputLower = input.toLowerCase();
    
    if (emergentKeywords.some(keyword => inputLower.includes(keyword))) {
      return 'emergent';
    }
    
    if (urgentKeywords.some(keyword => inputLower.includes(keyword))) {
      return 'urgent';
    }
    
    return 'routine';
  }

  private calculateCompleteness(): number {
    const requiredElements = [
      'chief_complaint',
      'duration',
      'severity',
      'associated_symptoms',
      'medications',
      'allergies',
      'past_medical_history'
    ];
    
    let collected = 0;
    requiredElements.forEach(element => {
      if (this.collectedInformation.has(element)) {
        collected++;
      }
    });
    
    return Math.round((collected / requiredElements.length) * 100);
  }

  /**
   * Generate a differential diagnosis based on collected information
   */
  async generateDifferential(): Promise<any[]> {
    const prompt = DynamicSymptomExplorer.generateDifferentialPrompt(
      Array.from(this.identifiedSymptoms),
      this.collectedInformation,
      {} // patient demographics
    );
    
    // This would be sent to the LLM
    // Return would be structured differential diagnosis
    
    return this.differentialDiagnoses;
  }
}