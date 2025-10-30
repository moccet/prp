import Anthropic from '@anthropic-ai/sdk';
import OpenAI from 'openai';

export interface TemplateMatch {
  primaryTemplate: string;
  secondaryTemplate?: string;
  confidence: number;
  reasoning: string;
  suggestedQuestions?: string[];
}

export interface MedicalTemplateInfo {
  id: string;
  name: string;
  description: string;
  keywords: string[];
  redFlags: string[];
  url?: string;
}

// Define available templates based on Geeky Medics
export const MEDICAL_TEMPLATES: MedicalTemplateInfo[] = [
  {
    id: 'chest-pain',
    name: 'Chest Pain History',
    description: 'For patients presenting with chest pain or discomfort',
    keywords: ['chest pain', 'chest discomfort', 'chest tightness', 'angina', 'heart pain'],
    redFlags: ['crushing chest pain', 'radiating to jaw/arm', 'associated with sweating', 'shortness of breath'],
    url: 'https://geekymedics.com/chest-pain-history/'
  },
  {
    id: 'hair-loss',
    name: 'Dermatology - Hair Loss',
    description: 'For hair loss, alopecia, or scalp conditions',
    keywords: ['hair loss', 'hair falling', 'baldness', 'alopecia', 'thinning hair', 'receding hairline'],
    redFlags: ['sudden complete hair loss', 'associated with systemic symptoms'],
    url: 'https://geekymedics.com/dermatology-history-taking-osce-guide/'
  },
  {
    id: 'respiratory',
    name: 'Respiratory History',
    description: 'For breathing difficulties, cough, or respiratory symptoms',
    keywords: ['short of breath', 'breathing', 'breathless', 'cough', 'wheezing', 'asthma', 'chest tightness', 'difficulty breathing', 'can\'t breathe', 'out of breath'],
    redFlags: ['sudden severe breathlessness', 'chest pain with breathing', 'coughing blood', 'blue lips'],
    url: 'https://geekymedics.com/respiratory-history-taking/'
  },
  {
    id: 'fatigue',
    name: 'Tiredness History',
    description: 'For chronic fatigue, exhaustion, or low energy',
    keywords: ['tired', 'fatigue', 'exhausted', 'no energy', 'worn out', 'lethargic'],
    redFlags: ['weight loss with fatigue', 'night sweats', 'persistent fever'],
    url: 'https://geekymedics.com/tiredness-history-taking-osce-guide/'
  },
  {
    id: 'headache',
    name: 'Headache History',
    description: 'For headaches, migraines, or head pain',
    keywords: ['headache', 'migraine', 'head pain', 'temple pain', 'tension headache'],
    redFlags: ['thunderclap headache', 'worst headache ever', 'neurological symptoms', 'fever with neck stiffness'],
    url: 'https://geekymedics.com/headache-history-taking/'
  },
  {
    id: 'respiratory',
    name: 'Respiratory History',
    description: 'For breathing problems, cough, or respiratory symptoms',
    keywords: ['cough', 'breathing', 'shortness of breath', 'wheezing', 'breathless', 'can\'t breathe'],
    redFlags: ['severe breathing difficulty', 'coughing blood', 'chest pain with breathing'],
    url: 'https://geekymedics.com/respiratory-history-taking/'
  },
  {
    id: 'mental-health',
    name: 'Depression/Anxiety History',
    description: 'For mental health concerns including depression, anxiety, stress',
    keywords: ['depressed', 'anxious', 'stressed', 'mood', 'panic', 'worried', 'sad', 'mental health'],
    redFlags: ['suicidal thoughts', 'self-harm', 'psychosis'],
    url: 'https://geekymedics.com/depression-history-taking/'
  },
  {
    id: 'abdominal-pain',
    name: 'Abdominal Pain History',
    description: 'For stomach pain, abdominal discomfort, or GI symptoms',
    keywords: ['stomach pain', 'abdominal pain', 'belly ache', 'tummy pain', 'gut pain'],
    redFlags: ['severe pain', 'rigid abdomen', 'vomiting blood', 'black stools'],
    url: 'https://geekymedics.com/abdominal-pain-history-taking-osce-guide/'
  },
  {
    id: 'urinary',
    name: 'Urinary Symptoms History',
    description: 'For urinary symptoms, pain when urinating, or bladder issues',
    keywords: ['pain when wee', 'pain when pee', 'hurts when i wee', 'hurts when i pee', 'burning urination', 'dysuria', 'urinary', 'bladder pain', 'painful urination', 'uti', 'cystitis'],
    redFlags: ['blood in urine', 'fever with urinary symptoms', 'severe flank pain', 'unable to pass urine'],
    url: 'https://geekymedics.com/urological-history-taking/'
  },
  {
    id: 'weight-loss',
    name: 'Unintentional Weight Loss',
    description: 'For unexplained weight loss or weight management concerns',
    keywords: ['weight loss', 'losing weight', 'weight dropping', 'getting thinner'],
    redFlags: ['rapid weight loss', 'night sweats', 'loss of appetite'],
    url: 'https://geekymedics.com/unintentional-weight-loss-history-taking-osce-guide/'
  },
  {
    id: 'skin',
    name: 'Dermatology History',
    description: 'For skin conditions, rashes, or dermatological concerns',
    keywords: ['rash', 'skin', 'itching', 'eczema', 'spots', 'moles', 'lesions'],
    redFlags: ['rapidly spreading rash', 'purple rash', 'blistering'],
    url: 'https://geekymedics.com/dermatology-history-taking-osce-guide/'
  },
  {
    id: 'general',
    name: 'General Systemic Enquiry',
    description: 'For non-specific symptoms or multiple system involvement',
    keywords: ['general', 'multiple symptoms', 'not sure', 'various problems'],
    redFlags: [],
    url: 'https://geekymedics.com/systemic-enquiry-osce-guide/'
  }
];

export class AITemplateMatcher {
  constructor(
    private anthropic: Anthropic | null,
    private openai: OpenAI | null
  ) {}

  async matchTemplate(
    chiefComplaint: string,
    model: string = 'openai'
  ): Promise<TemplateMatch> {
    const prompt = this.buildPrompt(chiefComplaint);
    
    try {
      let response: string;
      
      if (model === 'claude' && this.anthropic) {
        const result = await this.anthropic.messages.create({
          model: 'claude-3-haiku-20240307',
          max_tokens: 500,
          messages: [{ role: 'user', content: prompt }],
        });
        response = result.content[0].type === 'text' ? result.content[0].text : '';
      } else if (model === 'openai' && this.openai) {
        const result = await this.openai.chat.completions.create({
          model: 'gpt-3.5-turbo',
          messages: [{ role: 'user', content: prompt }],
          max_tokens: 500,
        });
        response = result.choices[0]?.message?.content || '';
      } else {
        // Fallback to keyword matching
        return this.fallbackMatcher(chiefComplaint);
      }
      
      // Parse AI response
      return this.parseAIResponse(response, chiefComplaint);
    } catch (error) {
      console.error('AI template matching failed:', error);
      return this.fallbackMatcher(chiefComplaint);
    }
  }

  private buildPrompt(chiefComplaint: string): string {
    const templateList = MEDICAL_TEMPLATES.map(t => 
      `- ${t.id}: ${t.description} (keywords: ${t.keywords.slice(0, 3).join(', ')})`
    ).join('\n');

    return `Analyze this patient's chief complaint and select the most appropriate medical history-taking template.

Chief Complaint: "${chiefComplaint}"

Available Templates:
${templateList}

Instructions:
1. Identify the primary symptom or concern
2. Check for any red flags or urgent symptoms
3. Select the most specific template that matches
4. If multiple symptoms, identify primary and secondary templates
5. Consider "general" only if no specific template fits

Return a JSON response with this exact format:
{
  "primaryTemplate": "template-id",
  "secondaryTemplate": "template-id or null",
  "confidence": 0.0-1.0,
  "reasoning": "Brief explanation of your choice",
  "detectedSymptoms": ["symptom1", "symptom2"],
  "urgency": "immediate|high|normal"
}`;
  }

  private parseAIResponse(response: string, originalComplaint: string): TemplateMatch {
    try {
      // Extract JSON from response
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        throw new Error('No JSON found in response');
      }
      
      const parsed = JSON.parse(jsonMatch[0]);
      
      return {
        primaryTemplate: parsed.primaryTemplate || 'general',
        secondaryTemplate: parsed.secondaryTemplate,
        confidence: parsed.confidence || 0.5,
        reasoning: parsed.reasoning || 'Template selected based on symptom analysis',
        suggestedQuestions: this.getSuggestedQuestions(parsed.primaryTemplate)
      };
    } catch (error) {
      console.error('Failed to parse AI response:', error);
      return this.fallbackMatcher(originalComplaint);
    }
  }

  private fallbackMatcher(complaint: string): TemplateMatch {
    const lowerComplaint = complaint.toLowerCase();
    
    // Check each template's keywords
    for (const template of MEDICAL_TEMPLATES) {
      for (const keyword of template.keywords) {
        if (lowerComplaint.includes(keyword)) {
          return {
            primaryTemplate: template.id,
            confidence: 0.7,
            reasoning: `Matched based on keyword: ${keyword}`,
            suggestedQuestions: this.getSuggestedQuestions(template.id)
          };
        }
      }
    }
    
    // Default to general
    return {
      primaryTemplate: 'general',
      confidence: 0.5,
      reasoning: 'No specific template matched, using general assessment'
    };
  }

  private getSuggestedQuestions(templateId: string): string[] {
    // Return template-specific opening questions
    const questionMap: Record<string, string[]> = {
      'chest-pain': [
        'Can you describe the chest pain?',
        'Where exactly do you feel it?',
        'When did it start?'
      ],
      'hair-loss': [
        'Can you describe the pattern of hair loss?',
        'When did you first notice it?',
        'Is it affecting specific areas or all over?'
      ],
      'fatigue': [
        'How would you describe your tiredness?',
        'Is it physical, mental, or both?',
        'How long have you felt this way?'
      ],
      'general': [
        'Can you tell me more about your symptoms?',
        'When did this start?',
        'How is it affecting your daily life?'
      ]
    };
    
    return questionMap[templateId] || questionMap['general'];
  }

  // Check if complaint contains red flags
  checkRedFlags(complaint: string): string[] {
    const detectedRedFlags: string[] = [];
    const lowerComplaint = complaint.toLowerCase();
    
    for (const template of MEDICAL_TEMPLATES) {
      for (const redFlag of template.redFlags) {
        if (lowerComplaint.includes(redFlag.toLowerCase())) {
          detectedRedFlags.push(redFlag);
        }
      }
    }
    
    return detectedRedFlags;
  }
}