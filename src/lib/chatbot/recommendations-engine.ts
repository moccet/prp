import { MedicalHistoryState } from './types';
import Anthropic from '@anthropic-ai/sdk';
import OpenAI from 'openai';

export interface ServiceRecommendation {
  type: 'consultation' | 'blood-test' | 'wellness-service' | 'urgent-care';
  service: string;
  reason: string;
  urgency: 'routine' | 'prompt' | 'urgent';
  bookingUrl?: string;
}

export interface RecommendationResult {
  summary: string;
  recommendations: ServiceRecommendation[];
  nextSteps: string[];
  bookingActions?: Array<{
    label: string;
    url: string;
    icon: string;
  }>;
}

export class RecommendationsEngine {
  constructor(
    private anthropic: Anthropic | null,
    private openai: OpenAI | null
  ) {}

  /**
   * Generate recommendations based on completed history
   */
  async generateRecommendations(
    state: MedicalHistoryState
  ): Promise<RecommendationResult> {
    // Generate comprehensive summary first
    const summary = this.generateDetailedSummary(state);
    
    // Use AI to analyze and recommend
    const aiRecommendations = await this.getAIRecommendations(summary, state);
    
    // Add specific service recommendations based on symptoms
    const serviceRecommendations = this.getServiceRecommendations(state);
    
    // Combine AI and rule-based recommendations
    const finalRecommendations = this.mergeRecommendations(
      aiRecommendations.recommendations,
      serviceRecommendations
    );
    
    // Generate booking actions
    const bookingActions = this.generateBookingActions(finalRecommendations);
    
    return {
      summary: aiRecommendations.summary,
      recommendations: finalRecommendations,
      nextSteps: aiRecommendations.nextSteps,
      bookingActions
    };
  }

  /**
   * Generate detailed summary of history
   */
  private generateDetailedSummary(state: MedicalHistoryState): string {
    const parts: string[] = [];
    
    // Chief complaint and duration
    if (state.chiefComplaint) {
      parts.push(`Chief Complaint: ${state.chiefComplaint}`);
      if (state.duration) {
        parts.push(`Duration: ${state.duration}`);
      }
    }
    
    // Key symptoms
    if (state.symptomStack && state.symptomStack.length > 0) {
      const symptoms = state.symptomStack.map(s => s.symptom).join(', ');
      parts.push(`Symptoms: ${symptoms}`);
    }
    
    // Medical history
    if (state.medicalHistory) {
      if (state.medicalHistory.conditions?.length) {
        parts.push(`Medical History: ${state.medicalHistory.conditions.join(', ')}`);
      }
      if (state.medicalHistory.medications?.length) {
        parts.push(`Current Medications: ${state.medicalHistory.medications.join(', ')}`);
      }
    }
    
    // Lifestyle factors
    if (state.smokingHistory) {
      parts.push(`Smoking: ${state.smokingHistory}`);
    }
    if (state.alcoholHistory) {
      parts.push(`Alcohol: ${state.alcoholHistory}`);
    }
    
    // Key findings from answers
    const relevantAnswers = this.extractKeyFindings(state);
    if (relevantAnswers.length > 0) {
      parts.push('Key Findings:');
      parts.push(...relevantAnswers);
    }
    
    return parts.join('\n');
  }

  /**
   * Get AI-based recommendations
   */
  private async getAIRecommendations(
    summary: string,
    state: MedicalHistoryState
  ): Promise<{
    summary: string;
    recommendations: ServiceRecommendation[];
    nextSteps: string[];
  }> {
    const prompt = `You are a medical triage assistant for The Wellness clinic. Based on this patient history, provide recommendations.

Patient History:
${summary}

Available Services at The Wellness:
1. Doctor Consultations (in-person and telehealth)
2. Blood Tests (comprehensive panels, specific markers)
3. Mental Health Support
4. Nutritional Counseling
5. Sleep Studies
6. Preventive Health Screening

Provide recommendations in JSON format:
{
  "summary": "Brief 2-3 sentence summary of the patient's condition and main concerns",
  "recommendations": [
    {
      "type": "consultation|blood-test|wellness-service|urgent-care",
      "service": "specific service name",
      "reason": "why this is recommended",
      "urgency": "routine|prompt|urgent"
    }
  ],
  "nextSteps": ["clear action items for the patient"]
}

Guidelines:
- Recommend doctor consultation for unexplained symptoms lasting >2 weeks
- Suggest blood tests for fatigue, especially with other symptoms
- Consider mental health support for stress/mood issues
- Be conservative - when in doubt, recommend medical evaluation
- For red flags, recommend urgent care`;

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
        return this.getFallbackRecommendations(state);
      }
      
      // Parse response
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        return {
          summary: parsed.summary || 'Based on your symptoms, here are my recommendations.',
          recommendations: parsed.recommendations || [],
          nextSteps: parsed.nextSteps || ['Book a consultation to discuss your symptoms']
        };
      }
    } catch (error) {
      console.error('Failed to get AI recommendations:', error);
    }
    
    return this.getFallbackRecommendations(state);
  }

  /**
   * Get service recommendations based on symptoms
   */
  private getServiceRecommendations(state: MedicalHistoryState): ServiceRecommendation[] {
    const recommendations: ServiceRecommendation[] = [];
    const complaint = state.chiefComplaint?.toLowerCase() || '';
    
    // Fatigue recommendations
    if (complaint.includes('tired') || complaint.includes('fatigue')) {
      recommendations.push({
        type: 'blood-test',
        service: 'Hormone Panel',
        reason: 'To check for underlying causes like thyroid issues, cortisol imbalances, or vitamin deficiencies',
        urgency: 'prompt'
      });
      
      if (state.answeredQuestions['stress'] || state.answeredQuestions['mood']) {
        recommendations.push({
          type: 'wellness-service',
          service: 'Stress Management Consultation',
          reason: 'To address stress-related fatigue',
          urgency: 'routine'
        });
      }
    }
    
    // Mental health recommendations
    if (complaint.includes('stress') || complaint.includes('anxiety') || complaint.includes('depressed')) {
      recommendations.push({
        type: 'consultation',
        service: 'Mental Health Assessment',
        reason: 'To evaluate and support your mental wellbeing',
        urgency: 'prompt'
      });
    }
    
    // General consultation for complex cases
    if (state.symptomStack && state.symptomStack.length > 3) {
      recommendations.push({
        type: 'consultation',
        service: 'Comprehensive Medical Consultation',
        reason: 'Multiple symptoms require thorough medical evaluation',
        urgency: 'prompt'
      });
    }
    
    return recommendations;
  }

  /**
   * Merge and deduplicate recommendations
   */
  private mergeRecommendations(
    aiRecs: ServiceRecommendation[],
    ruleRecs: ServiceRecommendation[]
  ): ServiceRecommendation[] {
    const merged = [...aiRecs];
    
    // Add rule-based recommendations if not duplicates
    for (const rec of ruleRecs) {
      if (!merged.some(r => r.service === rec.service)) {
        merged.push(rec);
      }
    }
    
    // Sort by urgency
    const urgencyOrder = { urgent: 0, prompt: 1, routine: 2 };
    merged.sort((a, b) => urgencyOrder[a.urgency] - urgencyOrder[b.urgency]);
    
    return merged.slice(0, 3); // Limit to top 3 recommendations
  }

  /**
   * Generate booking actions
   */
  private generateBookingActions(
    recommendations: ServiceRecommendation[]
  ): RecommendationResult['bookingActions'] {
    const actions = [];
    
    // Add primary booking action
    if (recommendations.length > 0) {
      const primary = recommendations[0];
      actions.push({
        label: `Book ${primary.service}`,
        url: '/services/private-gp?service=' + encodeURIComponent(primary.service),
        icon: this.getServiceIcon(primary.type)
      });
    }
    
    // Always add general consultation option
    actions.push({
      label: 'Book General Consultation',
      url: '/services/private-gp',
      icon: '👨‍⚕️'
    });
    
    return actions;
  }

  /**
   * Get icon for service type
   */
  private getServiceIcon(type: ServiceRecommendation['type']): string {
    const icons = {
      'consultation': '👨‍⚕️',
      'blood-test': '🩸',
      'wellness-service': '🌟',
      'urgent-care': '🚨'
    };
    return icons[type] || '📋';
  }

  /**
   * Extract key findings from answers
   */
  private extractKeyFindings(state: MedicalHistoryState): string[] {
    const findings: string[] = [];
    
    // Look for concerning answers
    const answers = state.answeredQuestions;
    
    if (answers['impact']?.toLowerCase().includes('can\'t') || 
        answers['impact']?.toLowerCase().includes('unable')) {
      findings.push(`- Significant functional impact: ${answers['impact']}`);
    }
    
    if (answers['sleep']?.toLowerCase().includes('not refreshed') ||
        answers['sleep']?.toLowerCase().includes('tired')) {
      findings.push('- Non-restorative sleep');
    }
    
    if (answers['mood']?.toLowerCase().includes('depressed') ||
        answers['mood']?.toLowerCase().includes('anxious')) {
      findings.push(`- Mood concerns: ${answers['mood']}`);
    }
    
    return findings;
  }

  /**
   * Fallback recommendations
   */
  private getFallbackRecommendations(state: MedicalHistoryState): {
    summary: string;
    recommendations: ServiceRecommendation[];
    nextSteps: string[];
  } {
    return {
      summary: 'Based on your symptoms, I recommend speaking with a healthcare provider for proper evaluation.',
      recommendations: [{
        type: 'consultation',
        service: 'Medical Consultation',
        reason: 'To properly evaluate your symptoms',
        urgency: 'prompt'
      }],
      nextSteps: [
        'Book a consultation to discuss your symptoms',
        'Keep track of your symptoms and any changes',
        'Bring a list of current medications to your appointment'
      ]
    };
  }
}