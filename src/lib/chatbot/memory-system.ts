import { ChatMessage, MedicalHistoryState } from './types';
import { VectorStore } from '../rag/types';

export interface Memory {
  id: string;
  content: string;
  timestamp: Date;
  type: 'working' | 'episodic' | 'semantic';
  metadata?: any;
}

export interface WorkingMemoryContext {
  recentMessages: ChatMessage[];
  currentTopic: string;
  activeSymptoms: string[];
  pendingClarifications: string[];
}

export interface EpisodicMemory {
  interaction: ChatMessage[];
  outcome: string;
  satisfaction: number;
  medicalInfo: Record<string, any>;
}

export interface SemanticMemory {
  symptoms: Map<string, SymptomInfo>;
  conditions: Map<string, ConditionInfo>;
  medications: Set<string>;
  allergies: Set<string>;
  timeline: TimelineEvent[];
}

export interface SymptomInfo {
  name: string;
  firstMentioned: Date;
  severity?: number;
  duration?: string;
  pattern?: string;
  associatedSymptoms: string[];
}

export interface ConditionInfo {
  name: string;
  diagnosed: boolean;
  date?: Date;
  treatment?: string;
}

export interface TimelineEvent {
  date: Date;
  event: string;
  type: 'symptom_onset' | 'diagnosis' | 'treatment' | 'improvement' | 'worsening';
}

export interface EnrichedContext {
  immediate: WorkingMemoryContext;
  historical: EpisodicMemory[];
  medical: MedicalProfile;
  emotional: EmotionalContext;
}

export interface MedicalProfile {
  chiefComplaint: string;
  symptoms: SymptomInfo[];
  conditions: ConditionInfo[];
  medications: string[];
  allergies: string[];
  riskFactors: string[];
}

export interface EmotionalContext {
  currentMood: string;
  anxietyLevel: number;
  frustrationLevel: number;
  trustLevel: number;
  trajectory: 'improving' | 'stable' | 'declining';
}

export class ContextualMemorySystem {
  private workingMemory: WorkingMemory;
  private episodicMemory: EpisodicMemoryStore;
  private semanticMemory: SemanticMemoryStore;
  private vectorStore?: VectorStore;
  
  constructor(vectorStore?: VectorStore) {
    this.workingMemory = new WorkingMemory();
    this.episodicMemory = new EpisodicMemoryStore();
    this.semanticMemory = new SemanticMemoryStore();
    this.vectorStore = vectorStore;
  }
  
  async processMessage(message: ChatMessage, state?: MedicalHistoryState): Promise<EnrichedContext> {
    // Update working memory with immediate context
    this.workingMemory.update(message);
    
    // Extract medical facts for semantic memory
    const medicalFacts = await this.extractMedicalFacts(message);
    this.semanticMemory.store(medicalFacts);
    
    // Retrieve relevant past interactions
    const relevantMemories = await this.episodicMemory.retrieve(
      message.content,
      { limit: 5, similarity_threshold: 0.7 }
    );
    
    // Build enriched context
    return {
      immediate: this.workingMemory.getContext(),
      historical: relevantMemories,
      medical: this.semanticMemory.getMedicalProfile(),
      emotional: this.detectEmotionalState(message)
    };
  }
  
  async extractMedicalFacts(message: ChatMessage): Promise<Record<string, any>> {
    const facts: Record<string, any> = {};
    const content = message.content.toLowerCase();
    
    // Extract symptoms
    const symptomPatterns = [
      /(?:pain|ache|hurt|sore|tender)/gi,
      /(?:cough|wheeze|breathless|short of breath)/gi,
      /(?:tired|fatigue|exhausted|weak)/gi,
      /(?:fever|chills|sweating)/gi,
      /(?:nausea|vomit|dizzy)/gi
    ];
    
    const symptoms: string[] = [];
    symptomPatterns.forEach(pattern => {
      const matches = content.match(pattern);
      if (matches) symptoms.push(...matches);
    });
    
    if (symptoms.length > 0) {
      facts.symptoms = symptoms;
    }
    
    // Extract medications
    const medicationPattern = /(?:taking|take|using|prescribed)\s+(\w+)/gi;
    const medicationMatches = content.matchAll(medicationPattern);
    const medications = Array.from(medicationMatches).map(m => m[1]);
    if (medications.length > 0) {
      facts.medications = medications;
    }
    
    // Extract conditions
    const conditionPatterns = [
      /(?:diagnosed with|have|suffer from)\s+(\w+(?:\s+\w+)?)/gi,
      /(?:asthma|diabetes|hypertension|anxiety|depression)/gi
    ];
    
    const conditions: string[] = [];
    conditionPatterns.forEach(pattern => {
      const matches = content.match(pattern);
      if (matches) conditions.push(...matches);
    });
    
    if (conditions.length > 0) {
      facts.conditions = conditions;
    }
    
    return facts;
  }
  
  detectEmotionalState(message: ChatMessage): EmotionalContext {
    const content = message.content.toLowerCase();
    let anxietyLevel = 0;
    let frustrationLevel = 0;
    let trustLevel = 0.5;
    
    // Anxiety indicators
    if (/worried|scared|anxious|nervous|afraid|panic/i.test(content)) {
      anxietyLevel = 0.7;
    }
    if (/terrified|freaking out|emergency/i.test(content)) {
      anxietyLevel = 0.9;
    }
    
    // Frustration indicators
    if (/frustrated|annoyed|irritated|fed up|enough/i.test(content)) {
      frustrationLevel = 0.7;
    }
    if (/angry|furious|hate this|stupid/i.test(content)) {
      frustrationLevel = 0.9;
    }
    
    // Trust indicators
    if (/thank you|helpful|appreciate|great/i.test(content)) {
      trustLevel = 0.8;
    }
    if (/don't trust|skeptical|doubt/i.test(content)) {
      trustLevel = 0.3;
    }
    
    // Determine trajectory based on recent history
    const trajectory = this.calculateEmotionalTrajectory();
    
    return {
      currentMood: this.determineMood(anxietyLevel, frustrationLevel),
      anxietyLevel,
      frustrationLevel,
      trustLevel,
      trajectory
    };
  }
  
  private determineMood(anxiety: number, frustration: number): string {
    if (anxiety > 0.7) return 'anxious';
    if (frustration > 0.7) return 'frustrated';
    if (anxiety > 0.4 || frustration > 0.4) return 'concerned';
    return 'neutral';
  }
  
  private calculateEmotionalTrajectory(): 'improving' | 'stable' | 'declining' {
    // Simplified - in real implementation would track over time
    return 'stable';
  }
  
  storeInteraction(messages: ChatMessage[], outcome: string, satisfaction: number): void {
    this.episodicMemory.store({
      interaction: messages,
      outcome,
      satisfaction,
      medicalInfo: this.semanticMemory.getMedicalProfile()
    });
  }
}

class WorkingMemory {
  private buffer: ChatMessage[] = [];
  private maxSize = 10;
  
  update(message: ChatMessage): void {
    this.buffer.push(message);
    if (this.buffer.length > this.maxSize) {
      this.buffer.shift();
    }
  }
  
  getContext(): WorkingMemoryContext {
    const recentMessages = this.buffer.slice(-5);
    const topics = this.extractTopics(recentMessages);
    const symptoms = this.extractSymptoms(recentMessages);
    
    return {
      recentMessages,
      currentTopic: topics[0] || 'general',
      activeSymptoms: symptoms,
      pendingClarifications: []
    };
  }
  
  private extractTopics(messages: ChatMessage[]): string[] {
    // Simplified topic extraction
    const topics: string[] = [];
    messages.forEach(msg => {
      if (/pain/.test(msg.content)) topics.push('pain');
      if (/medication/.test(msg.content)) topics.push('medication');
      if (/treatment/.test(msg.content)) topics.push('treatment');
    });
    return [...new Set(topics)];
  }
  
  private extractSymptoms(messages: ChatMessage[]): string[] {
    const symptoms: string[] = [];
    const symptomPattern = /(?:pain|ache|cough|fever|tired|nausea|dizzy)/gi;
    
    messages.forEach(msg => {
      const matches = msg.content.match(symptomPattern);
      if (matches) symptoms.push(...matches);
    });
    
    return [...new Set(symptoms)];
  }
}

class EpisodicMemoryStore {
  private memories: EpisodicMemory[] = [];
  
  store(memory: EpisodicMemory): void {
    this.memories.push(memory);
    // In production, would persist to database
  }
  
  async retrieve(query: string, options: { limit: number; similarity_threshold: number }): Promise<EpisodicMemory[]> {
    // Simplified retrieval - in production would use vector similarity
    return this.memories
      .filter(m => this.calculateSimilarity(query, m) > options.similarity_threshold)
      .slice(0, options.limit);
  }
  
  private calculateSimilarity(query: string, memory: EpisodicMemory): number {
    // Simplified similarity - in production would use embeddings
    const queryLower = query.toLowerCase();
    const memoryText = memory.interaction.map(m => m.content).join(' ').toLowerCase();
    
    const commonWords = queryLower.split(' ').filter(word => memoryText.includes(word));
    return commonWords.length / queryLower.split(' ').length;
  }
}

class SemanticMemoryStore {
  private symptoms: Map<string, SymptomInfo> = new Map();
  private conditions: Map<string, ConditionInfo> = new Map();
  private medications: Set<string> = new Set();
  private allergies: Set<string> = new Set();
  private timeline: TimelineEvent[] = [];
  
  store(facts: Record<string, any>): void {
    if (facts.symptoms) {
      facts.symptoms.forEach((symptom: string) => {
        if (!this.symptoms.has(symptom)) {
          this.symptoms.set(symptom, {
            name: symptom,
            firstMentioned: new Date(),
            associatedSymptoms: []
          });
        }
      });
    }
    
    if (facts.medications) {
      facts.medications.forEach((med: string) => this.medications.add(med));
    }
    
    if (facts.conditions) {
      facts.conditions.forEach((condition: string) => {
        if (!this.conditions.has(condition)) {
          this.conditions.set(condition, {
            name: condition,
            diagnosed: true,
            date: new Date()
          });
        }
      });
    }
  }
  
  getMedicalProfile(): MedicalProfile {
    return {
      chiefComplaint: this.symptoms.size > 0 ? Array.from(this.symptoms.values())[0].name : '',
      symptoms: Array.from(this.symptoms.values()),
      conditions: Array.from(this.conditions.values()),
      medications: Array.from(this.medications),
      allergies: Array.from(this.allergies),
      riskFactors: this.identifyRiskFactors()
    };
  }
  
  private identifyRiskFactors(): string[] {
    const riskFactors: string[] = [];
    
    // Check for chronic conditions
    if (this.conditions.has('diabetes')) riskFactors.push('diabetes');
    if (this.conditions.has('hypertension')) riskFactors.push('cardiovascular');
    
    // Check for concerning symptoms
    if (this.symptoms.has('chest pain')) riskFactors.push('cardiac');
    if (this.symptoms.has('shortness of breath')) riskFactors.push('respiratory');
    
    return riskFactors;
  }
}