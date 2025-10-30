/**
 * Medical History Completeness Tracker
 * Ensures comprehensive history-taking before making recommendations
 */

import { ChatMessage } from '../chatbot/types';

export interface HistoryComponent {
  category: string;
  items: string[];
  required: boolean;
  collected: boolean;
}

export interface HistoryCompleteness {
  presentingComplaint: HistoryComponent;
  historyOfPresentingComplaint: HistoryComponent;
  pastMedicalHistory: HistoryComponent;
  drugHistory: HistoryComponent;
  allergies: HistoryComponent;
  familyHistory: HistoryComponent;
  socialHistory: HistoryComponent;
  systemsReview: HistoryComponent;
}

export class HistoryTracker {
  private history: HistoryCompleteness;
  private detectedSymptoms: Set<string>;
  private collectedDetails: Map<string, string>;

  constructor() {
    this.history = this.initializeHistory();
    this.detectedSymptoms = new Set();
    this.collectedDetails = new Map();
  }

  private initializeHistory(): HistoryCompleteness {
    return {
      presentingComplaint: {
        category: 'Presenting Complaint',
        items: ['main symptom', 'duration', 'severity'],
        required: true,
        collected: false
      },
      historyOfPresentingComplaint: {
        category: 'History of Presenting Complaint',
        items: [
          'onset',
          'character/quality',
          'radiation',
          'associations',
          'timing/pattern',
          'exacerbating factors',
          'relieving factors',
          'severity scale'
        ],
        required: true,
        collected: false
      },
      pastMedicalHistory: {
        category: 'Past Medical History',
        items: ['chronic conditions', 'previous surgeries', 'hospitalizations'],
        required: true,
        collected: false
      },
      drugHistory: {
        category: 'Drug History',
        items: ['current medications', 'recently stopped medications', 'over-the-counter drugs'],
        required: true,
        collected: false
      },
      allergies: {
        category: 'Allergies',
        items: ['drug allergies', 'food allergies', 'environmental allergies'],
        required: true,
        collected: false
      },
      familyHistory: {
        category: 'Family History',
        items: ['relevant family conditions', 'hereditary diseases'],
        required: false,
        collected: false
      },
      socialHistory: {
        category: 'Social History',
        items: ['smoking', 'alcohol', 'occupation', 'travel history'],
        required: true,
        collected: false
      },
      systemsReview: {
        category: 'Systems Review',
        items: [
          'constitutional symptoms',
          'cardiovascular',
          'respiratory',
          'gastrointestinal',
          'genitourinary',
          'neurological',
          'musculoskeletal'
        ],
        required: false,
        collected: false
      }
    };
  }

  /**
   * Analyze conversation to track what history has been collected
   */
  analyzeConversation(messages: ChatMessage[]): void {
    const conversationText = messages.map(m => m.content).join(' ').toLowerCase();
    
    // Check presenting complaint
    if (this.checkForSymptoms(conversationText)) {
      this.history.presentingComplaint.collected = true;
    }

    // Check history of presenting complaint
    const hpcKeywords = [
      'how long', 'when did', 'duration', 'started',
      'describe', 'feels like', 'character',
      'worse', 'better', 'triggers', 'relieves',
      'scale', 'severity', 'mild', 'moderate', 'severe'
    ];
    if (this.countMatches(conversationText, hpcKeywords) >= 3) {
      this.history.historyOfPresentingComplaint.collected = true;
    }

    // Check past medical history
    const pmhKeywords = [
      'medical history', 'chronic', 'conditions',
      'diabetes', 'hypertension', 'asthma', 'heart',
      'surgeries', 'operations', 'hospitalized'
    ];
    if (this.checkKeywords(conversationText, pmhKeywords)) {
      this.history.pastMedicalHistory.collected = true;
    }

    // Check drug history
    const drugKeywords = [
      'medications', 'taking any', 'drugs', 'pills',
      'prescription', 'medicine', 'treatment'
    ];
    if (this.checkKeywords(conversationText, drugKeywords)) {
      this.history.drugHistory.collected = true;
    }

    // Check allergies - CRITICAL
    const allergyKeywords = [
      'allerg', 'reaction', 'intoleran', 'sensitive'
    ];
    if (this.checkKeywords(conversationText, allergyKeywords)) {
      this.history.allergies.collected = true;
    }

    // Check social history
    const socialKeywords = [
      'smoke', 'smoking', 'cigarette', 'tobacco',
      'alcohol', 'drink', 'occupation', 'work', 'job',
      'travel', 'abroad', 'recent trip'
    ];
    if (this.countMatches(conversationText, socialKeywords) >= 2) {
      this.history.socialHistory.collected = true;
    }

    // Check family history
    const familyKeywords = [
      'family', 'parents', 'siblings', 'hereditary',
      'runs in', 'genetic'
    ];
    if (this.checkKeywords(conversationText, familyKeywords)) {
      this.history.familyHistory.collected = true;
    }

    // Systems review
    const systemsKeywords = [
      'other symptoms', 'anything else', 'additionally',
      'chest', 'breathing', 'heart', 'stomach', 'bowel',
      'urine', 'headache', 'dizzy', 'weakness'
    ];
    if (this.countMatches(conversationText, systemsKeywords) >= 2) {
      this.history.systemsReview.collected = true;
    }
  }

  /**
   * Check for symptom keywords
   */
  private checkForSymptoms(text: string): boolean {
    const symptoms = [
      'pain', 'ache', 'fever', 'cough', 'breathing',
      'chest', 'headache', 'dizzy', 'nausea', 'vomit',
      'diarrhea', 'constipation', 'rash', 'tired', 'fatigue',
      'weakness', 'numbness', 'swelling', 'bleeding'
    ];
    
    for (const symptom of symptoms) {
      if (text.includes(symptom)) {
        this.detectedSymptoms.add(symptom);
      }
    }
    
    return this.detectedSymptoms.size > 0;
  }

  /**
   * Check if keywords are present
   */
  private checkKeywords(text: string, keywords: string[]): boolean {
    return keywords.some(keyword => text.includes(keyword));
  }

  /**
   * Count matching keywords
   */
  private countMatches(text: string, keywords: string[]): number {
    return keywords.filter(keyword => text.includes(keyword)).length;
  }

  /**
   * Get completeness percentage
   */
  getCompleteness(): number {
    const components = Object.values(this.history);
    const requiredComponents = components.filter(c => c.required);
    const collectedRequired = requiredComponents.filter(c => c.collected).length;
    
    return Math.round((collectedRequired / requiredComponents.length) * 100);
  }

  /**
   * Check if minimum history is collected for recommendations
   */
  isReadyForRecommendations(): boolean {
    // Must have at least:
    // 1. Presenting complaint
    // 2. History of presenting complaint (at least partial)
    // 3. Allergies (critical for safety)
    // 4. Drug history
    // 5. Key red flags ruled out
    
    const essentials = [
      this.history.presentingComplaint.collected,
      this.history.historyOfPresentingComplaint.collected,
      this.history.allergies.collected,
      this.history.drugHistory.collected
    ];
    
    return essentials.every(e => e === true) && this.getCompleteness() >= 70;
  }

  /**
   * Get missing components
   */
  getMissingComponents(): string[] {
    const missing: string[] = [];
    
    for (const [key, component] of Object.entries(this.history)) {
      if (component.required && !component.collected) {
        missing.push(component.category);
      }
    }
    
    return missing;
  }

  /**
   * Get next questions to ask based on missing components
   */
  getNextQuestions(): string[] {
    const questions: string[] = [];
    const missing = this.getMissingComponents();
    
    if (missing.includes('Allergies')) {
      questions.push("Do you have any allergies to medications or other substances?");
    }
    
    if (missing.includes('Drug History')) {
      questions.push("Are you currently taking any medications (prescription or over-the-counter)?");
    }
    
    if (missing.includes('History of Presenting Complaint')) {
      if (this.detectedSymptoms.has('fever')) {
        questions.push("What is your exact temperature reading?");
        questions.push("Have you had any night sweats or shaking chills?");
      }
      if (this.detectedSymptoms.has('cough')) {
        questions.push("Is your cough dry or are you bringing up phlegm?");
        questions.push("If productive, what color is the sputum?");
      }
      if (this.detectedSymptoms.has('pain')) {
        questions.push("Can you describe the character of the pain (sharp, dull, crushing, burning)?");
        questions.push("What makes the pain better or worse?");
      }
    }
    
    if (missing.includes('Social History')) {
      questions.push("Do you smoke or have you smoked in the past?");
      questions.push("Have you traveled anywhere recently?");
    }
    
    if (missing.includes('Past Medical History')) {
      questions.push("Do you have any chronic medical conditions?");
    }
    
    return questions.slice(0, 1); // Return one question at a time
  }

  /**
   * Store collected detail
   */
  storeDetail(key: string, value: string): void {
    this.collectedDetails.set(key, value);
  }

  /**
   * Get collected details
   */
  getCollectedDetails(): Map<string, string> {
    return this.collectedDetails;
  }

  /**
   * Reset tracker
   */
  reset(): void {
    this.history = this.initializeHistory();
    this.detectedSymptoms.clear();
    this.collectedDetails.clear();
  }
}