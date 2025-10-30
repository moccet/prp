import { MedicalHistoryState, ChatMessage } from './types';
import { Intent } from './intent-classifier';
import Anthropic from '@anthropic-ai/sdk';
import OpenAI from 'openai';

export interface Question {
  id: string;
  text: string;
  priority: number;
  category: string;
  followUps?: string[];
  adaptedFrom?: string;
}

export interface InformationGap {
  field: string;
  importance: 'critical' | 'important' | 'optional';
  category: string;
  suggestedQuestions: string[];
}

export interface ConversationContext {
  history: ChatMessage[];
  medicalState: MedicalHistoryState;
  lastIntent: Intent;
  emotionalTone: string;
  userEngagement: number;
}

export class AdaptiveQuestionGenerator {
  private anthropic: Anthropic | null;
  private openai: OpenAI | null;
  private questionBank: Map<string, Question[]>;
  
  constructor(anthropic?: Anthropic | null, openai?: OpenAI | null) {
    this.anthropic = anthropic || null;
    this.openai = openai || null;
    this.questionBank = this.initializeQuestionBank();
  }
  
  async generateNextQuestion(
    context: ConversationContext,
    userResponse: string
  ): Promise<Question> {
    // Extract key information from response
    const extracted = await this.extractMedicalInfo(userResponse);
    
    // Identify information gaps
    const gaps = this.identifyInformationGaps(context, extracted);
    
    // Check if we should batch questions
    if (this.shouldBatchQuestions(context, gaps)) {
      return this.createBatchedQuestion(gaps.slice(0, 2), context);
    }
    
    // Prioritize gaps based on context
    const prioritizedGaps = this.prioritizeGaps(gaps, context);
    
    if (prioritizedGaps.length === 0) {
      return this.generateSummaryQuestion(context);
    }
    
    // Generate natural question for top priority gap
    return this.generateNaturalQuestion(prioritizedGaps[0], context);
  }
  
  private async extractMedicalInfo(response: string): Promise<Record<string, any>> {
    const extracted: Record<string, any> = {};
    
    // Duration extraction
    const durationMatch = response.match(/(\d+)\s*(day|week|month|year|hour)s?/i);
    if (durationMatch) {
      extracted.duration = durationMatch[0];
    }
    
    // Severity extraction
    const severityMatch = response.match(/(\d+)\s*(?:out of|\/)\s*10/i);
    if (severityMatch) {
      extracted.severity = parseInt(severityMatch[1]);
    } else if (/severe|terrible|awful|unbearable/i.test(response)) {
      extracted.severity = 8;
    } else if (/moderate|medium/i.test(response)) {
      extracted.severity = 5;
    } else if (/mild|slight|minor/i.test(response)) {
      extracted.severity = 3;
    }
    
    // Pattern extraction
    if (/worse\s*(?:at|in|during)/i.test(response)) {
      extracted.pattern = 'temporal';
    }
    if (/better\s*(?:when|after)/i.test(response)) {
      extracted.relievingFactors = true;
    }
    
    return extracted;
  }
  
  private identifyInformationGaps(
    context: ConversationContext,
    extracted: Record<string, any>
  ): InformationGap[] {
    const gaps: InformationGap[] = [];
    const answered = context.medicalState.answeredQuestions;
    
    // Critical information gaps
    if (!answered.duration && !extracted.duration) {
      gaps.push({
        field: 'duration',
        importance: 'critical',
        category: 'timing',
        suggestedQuestions: [
          "How long have you been experiencing this?",
          "When did these symptoms first start?",
          "Can you tell me how long this has been going on?"
        ]
      });
    }
    
    if (!answered.severity && !extracted.severity) {
      gaps.push({
        field: 'severity',
        importance: 'critical',
        category: 'severity',
        suggestedQuestions: [
          "On a scale of 1-10, how would you rate your discomfort?",
          "How much is this affecting your daily activities?",
          "Would you describe this as mild, moderate, or severe?"
        ]
      });
    }
    
    // Important information gaps
    if (!answered.pattern) {
      gaps.push({
        field: 'pattern',
        importance: 'important',
        category: 'timing',
        suggestedQuestions: [
          "Have you noticed any pattern to when this occurs?",
          "Is it constant or does it come and go?",
          "Are there specific times when it's worse?"
        ]
      });
    }
    
    if (!answered.associated_symptoms) {
      gaps.push({
        field: 'associated_symptoms',
        importance: 'important',
        category: 'symptoms',
        suggestedQuestions: [
          "Have you noticed any other symptoms?",
          "Is there anything else bothering you?",
          "Do you have any other concerns?"
        ]
      });
    }
    
    // Medical history gaps
    if (!answered.medications) {
      gaps.push({
        field: 'medications',
        importance: 'important',
        category: 'medical_history',
        suggestedQuestions: [
          "Are you currently taking any medications?",
          "Do you use any regular medications or supplements?",
          "What medications are you on, if any?"
        ]
      });
    }
    
    return gaps;
  }
  
  private shouldBatchQuestions(context: ConversationContext, gaps: InformationGap[]): boolean {
    // Don't batch if user is showing impatience
    if (context.lastIntent.emotionalState?.frustration && context.lastIntent.emotionalState.frustration > 0.5) {
      return false;
    }
    
    // Don't batch if engagement is low
    if (context.userEngagement < 0.4) {
      return false;
    }
    
    // Batch if we have multiple related gaps
    const relatedGaps = gaps.filter(g => g.category === gaps[0]?.category);
    return relatedGaps.length >= 2;
  }
  
  private createBatchedQuestion(gaps: InformationGap[], context: ConversationContext): Question {
    const questions = gaps.map(g => g.suggestedQuestions[0]);
    const batchedText = `I'd like to understand a bit more. ${questions.join(' Also, ')}`;
    
    return {
      id: `batch_${gaps.map(g => g.field).join('_')}`,
      text: batchedText,
      priority: 0.8,
      category: gaps[0].category,
      followUps: gaps.flatMap(g => g.suggestedQuestions.slice(1))
    };
  }
  
  private prioritizeGaps(gaps: InformationGap[], context: ConversationContext): InformationGap[] {
    return gaps.sort((a, b) => {
      // Priority scoring
      const importanceScore = {
        critical: 3,
        important: 2,
        optional: 1
      };
      
      let scoreA = importanceScore[a.importance];
      let scoreB = importanceScore[b.importance];
      
      // Adjust based on user intent
      if (context.lastIntent.primary === 'treatment_request') {
        // Prioritize severity and impact questions
        if (a.field === 'severity') scoreA += 2;
        if (b.field === 'severity') scoreB += 2;
      }
      
      // Adjust based on emotional state
      if (context.lastIntent.emotionalState?.anxiety && context.lastIntent.emotionalState.anxiety > 0.6) {
        // Prioritize reassuring questions
        if (a.category === 'medical_history') scoreA -= 1;
        if (b.category === 'medical_history') scoreB -= 1;
      }
      
      return scoreB - scoreA;
    });
  }
  
  private async generateNaturalQuestion(gap: InformationGap, context: ConversationContext): Promise<Question> {
    // If AI is available, generate contextual question
    if (this.anthropic || this.openai) {
      const generated = await this.generateWithAI(gap, context);
      if (generated) return generated;
    }
    
    // Select best question variant based on context
    return this.selectBestVariation(gap, context);
  }
  
  private async generateWithAI(gap: InformationGap, context: ConversationContext): Promise<Question | null> {
    const prompt = `Generate a natural, conversational medical history question for the following:

Information needed: ${gap.field}
Category: ${gap.category}
Importance: ${gap.importance}

Recent conversation:
${context.history.slice(-3).map(m => `${m.role}: ${m.content}`).join('\n')}

User's emotional state: ${JSON.stringify(context.lastIntent.emotionalState)}

Generate a warm, empathetic question that feels natural in this conversation. The question should:
1. Acknowledge what they've already shared if relevant
2. Be conversational, not clinical
3. Match the urgency/tone of the conversation
4. Be concise and clear

Respond with just the question text.`;

    try {
      // Prioritize OpenAI over Anthropic
      if (this.openai) {
        const response = await this.openai.chat.completions.create({
          model: 'gpt-3.5-turbo',
          messages: [{ role: 'user', content: prompt }],
          max_tokens: 100
        });
        
        const content = response.choices[0].message.content;
        if (content) {
          return {
            id: gap.field,
            text: content.trim(),
            priority: gap.importance === 'critical' ? 1 : 0.7,
            category: gap.category,
            adaptedFrom: 'ai_generated'
          };
        }
      } else if (this.anthropic) {
        const response = await this.anthropic.messages.create({
          model: 'claude-3-haiku-20240307',
          max_tokens: 100,
          messages: [{ role: 'user', content: prompt }]
        });
        
        const content = response.content[0];
        if (content.type === 'text') {
          return {
            id: gap.field,
            text: content.text.trim(),
            priority: gap.importance === 'critical' ? 1 : 0.7,
            category: gap.category,
            adaptedFrom: 'ai_generated'
          };
        }
      }
    } catch (error) {
      console.error('AI question generation failed:', error);
    }
    
    return null;
  }
  
  private selectBestVariation(gap: InformationGap, context: ConversationContext): Question {
    const variations = gap.suggestedQuestions;
    let selectedIndex = 0;
    
    // Select based on emotional tone
    if (context.lastIntent.emotionalState?.anxiety && context.lastIntent.emotionalState.anxiety > 0.6) {
      // Choose more reassuring phrasing
      selectedIndex = variations.findIndex(q => /tell me|help me understand/i.test(q)) || 0;
    } else if (context.lastIntent.emotionalState?.frustration && context.lastIntent.emotionalState.frustration > 0.5) {
      // Choose more direct phrasing
      selectedIndex = variations.findIndex(q => q.length < 50) || 0;
    }
    
    return {
      id: gap.field,
      text: variations[selectedIndex],
      priority: gap.importance === 'critical' ? 1 : 0.7,
      category: gap.category,
      followUps: variations.filter((_, i) => i !== selectedIndex)
    };
  }
  
  private generateSummaryQuestion(context: ConversationContext): Question {
    const summaryQuestions = [
      "Is there anything else you'd like me to know about your health?",
      "Before we discuss options, is there anything else concerning you?",
      "Have I covered everything that's been bothering you?"
    ];
    
    return {
      id: 'summary',
      text: summaryQuestions[0],
      priority: 0.5,
      category: 'closing',
      followUps: summaryQuestions.slice(1)
    };
  }
  
  private initializeQuestionBank(): Map<string, Question[]> {
    const bank = new Map<string, Question[]>();
    
    // Duration questions
    bank.set('duration', [
      {
        id: 'duration_friendly',
        text: "How long have you been experiencing this?",
        priority: 1,
        category: 'timing'
      },
      {
        id: 'duration_specific',
        text: "When did these symptoms first start?",
        priority: 1,
        category: 'timing'
      }
    ]);
    
    // Severity questions
    bank.set('severity', [
      {
        id: 'severity_scale',
        text: "On a scale of 1-10, how would you rate your discomfort?",
        priority: 1,
        category: 'severity'
      },
      {
        id: 'severity_impact',
        text: "How much is this affecting your daily activities?",
        priority: 1,
        category: 'severity'
      }
    ]);
    
    // Pattern questions
    bank.set('pattern', [
      {
        id: 'pattern_general',
        text: "Have you noticed any pattern to when this occurs?",
        priority: 0.8,
        category: 'timing'
      },
      {
        id: 'pattern_triggers',
        text: "What seems to trigger or worsen your symptoms?",
        priority: 0.8,
        category: 'timing'
      }
    ]);
    
    return bank;
  }
  
  calculateUserEngagement(history: ChatMessage[]): number {
    if (history.length < 2) return 0.5;
    
    const recentMessages = history.slice(-5).filter(m => m.role === 'user');
    const avgLength = recentMessages.reduce((sum, m) => sum + m.content.length, 0) / recentMessages.length;
    
    // Engagement based on response length and frequency
    let engagement = Math.min(avgLength / 100, 1); // Normalize to 0-1
    
    // Reduce engagement if responses are very short
    if (avgLength < 20) engagement *= 0.5;
    
    return engagement;
  }
}