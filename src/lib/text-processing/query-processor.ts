/**
 * Smart query processor that handles typos, synonyms, and enhances user queries
 * before they're sent to Pinecone or the AI
 */

import { FuzzyMatcher } from './fuzzy-matcher';
import { MedicalDictionary, SERVICE_SYNONYMS } from './medical-dictionary';
import { serviceSynonymMapper } from './service-synonym-mapper';
import { medicalOntology } from '../medical/symptom-ontology';

export interface ProcessedQuery {
  original: string;
  corrected: string;
  expandedTerms: string[];
  detectedSymptoms: string[];
  detectedServices: string[];
  medicalTerms: string[];
  corrections: Array<{ from: string; to: string; confidence: number }>;
  intent?: 'symptom_inquiry' | 'service_inquiry' | 'general_health' | 'appointment';
}

export class QueryProcessor {
  private medicalDict: MedicalDictionary;
  
  constructor() {
    this.medicalDict = new MedicalDictionary();
  }
  
  /**
   * Process user query with all enhancements
   */
  processQuery(userQuery: string): ProcessedQuery {
    const words = this.tokenize(userQuery);
    const corrections: Array<{ from: string; to: string; confidence: number }> = [];
    
    // Step 1: Correct individual words
    const correctedWords = words.map(word => {
      // Check medical dictionary first
      const medicalCorrection = this.medicalDict.correctTerm(word);
      if (medicalCorrection !== word) {
        corrections.push({ from: word, to: medicalCorrection, confidence: 1.0 });
        return medicalCorrection;
      }
      
      // Check symptom ontology
      const symptomNode = medicalOntology.findSymptomNode(word);
      if (symptomNode) {
        return symptomNode.primaryTerms[0];
      }
      
      // Fuzzy match against known medical terms
      const candidates = this.getAllKnownTerms();
      const fuzzyMatch = FuzzyMatcher.findBestMatch(word, candidates, 0.75);
      if (fuzzyMatch.match && fuzzyMatch.match !== word) {
        corrections.push({ from: word, to: fuzzyMatch.match, confidence: fuzzyMatch.score });
        return fuzzyMatch.match;
      }
      
      return word;
    });
    
    const correctedQuery = correctedWords.join(' ');
    
    // Step 2: Detect symptoms
    const detectedSymptoms = this.detectSymptoms(correctedQuery);
    
    // Step 3: Detect services
    const detectedServices = this.detectServices(correctedQuery);
    
    // Step 4: Extract medical terms
    const medicalTerms = this.extractMedicalTerms(correctedQuery);
    
    // Step 5: Expand query with synonyms
    const expandedTerms = this.expandQuery(correctedQuery, detectedSymptoms, detectedServices);
    
    // Step 6: Detect intent
    const intent = this.detectIntent(correctedQuery, detectedSymptoms, detectedServices);
    
    return {
      original: userQuery,
      corrected: correctedQuery,
      expandedTerms,
      detectedSymptoms,
      detectedServices,
      medicalTerms,
      corrections,
      intent
    };
  }
  
  /**
   * Tokenize query intelligently
   */
  private tokenize(query: string): string[] {
    // Preserve phrases like "chest pain", "blood pressure"
    const preservedPhrases = [
      'chest pain', 'blood pressure', 'heart attack', 'weight loss',
      'iv therapy', 'blood test', 'private gp', 'hair loss'
    ];
    
    let modifiedQuery = query.toLowerCase();
    const replacements: { [key: string]: string } = {};
    
    // Replace preserved phrases with placeholders
    preservedPhrases.forEach((phrase, index) => {
      const placeholder = `__PHRASE_${index}__`;
      if (modifiedQuery.includes(phrase)) {
        replacements[placeholder] = phrase;
        modifiedQuery = modifiedQuery.replace(new RegExp(phrase, 'g'), placeholder);
      }
    });
    
    // Tokenize
    const tokens = modifiedQuery.split(/\s+/);
    
    // Restore phrases
    return tokens.map(token => replacements[token] || token);
  }
  
  /**
   * Detect symptoms in the query
   */
  private detectSymptoms(query: string): string[] {
    const symptoms = new Set<string>();
    const normalized = query.toLowerCase();
    
    // Check against symptom ontology
    for (const [key, node] of Object.entries(medicalOntology['ontology'])) {
      const allTerms = [
        ...node.primaryTerms,
        ...node.patientTerms,
        ...node.medicalSynonyms
      ];
      
      for (const term of allTerms) {
        if (normalized.includes(term.toLowerCase())) {
          symptoms.add(node.primaryTerms[0]);
        }
      }
    }
    
    return Array.from(symptoms);
  }
  
  /**
   * Detect services in the query
   */
  private detectServices(query: string): string[] {
    const services = serviceSynonymMapper.extractServices(query);
    return [...new Set(services.map(s => s.service.officialName))];
  }
  
  /**
   * Extract medical terms
   */
  private extractMedicalTerms(query: string): string[] {
    const terms = new Set<string>();
    const words = query.toLowerCase().split(/\s+/);
    
    words.forEach(word => {
      if (this.medicalDict.isMedicalTerm(word)) {
        terms.add(this.medicalDict.correctTerm(word));
      }
    });
    
    return Array.from(terms);
  }
  
  /**
   * Expand query with synonyms and related terms
   */
  private expandQuery(query: string, symptoms: string[], services: string[]): string[] {
    const expanded = new Set<string>();
    
    // Add original query
    expanded.add(query);
    
    // Expand symptoms
    symptoms.forEach(symptom => {
      const node = medicalOntology.findSymptomNode(symptom);
      if (node) {
        node.patientTerms.forEach(term => expanded.add(term));
        node.medicalSynonyms.forEach(term => expanded.add(term));
      }
    });
    
    // Expand services
    services.forEach(service => {
      const serviceData = serviceSynonymMapper.getSearchTerms(service);
      serviceData.forEach(term => expanded.add(term));
    });
    
    // Add medical variations
    const words = query.split(/\s+/);
    words.forEach(word => {
      const variations = this.medicalDict.getVariations(word);
      variations.forEach(v => expanded.add(v));
    });
    
    return Array.from(expanded);
  }
  
  /**
   * Detect user intent
   */
  private detectIntent(
    query: string, 
    symptoms: string[], 
    services: string[]
  ): 'symptom_inquiry' | 'service_inquiry' | 'general_health' | 'appointment' {
    const normalized = query.toLowerCase();
    
    // Appointment intent
    if (normalized.includes('appointment') || 
        normalized.includes('book') || 
        normalized.includes('schedule')) {
      return 'appointment';
    }
    
    // Service inquiry
    if (services.length > 0 || 
        normalized.includes('cost') || 
        normalized.includes('price') ||
        normalized.includes('treatment')) {
      return 'service_inquiry';
    }
    
    // Symptom inquiry
    if (symptoms.length > 0 || 
        normalized.includes('pain') || 
        normalized.includes('feel') ||
        normalized.includes('symptom')) {
      return 'symptom_inquiry';
    }
    
    return 'general_health';
  }
  
  /**
   * Get all known terms for fuzzy matching
   */
  private getAllKnownTerms(): string[] {
    const terms = new Set<string>();
    
    // Add medical dictionary terms
    const medicalTerms = [
      'headache', 'fever', 'cough', 'fatigue', 'nausea', 'dizziness',
      'diabetes', 'hypertension', 'asthma', 'anxiety', 'depression'
    ];
    medicalTerms.forEach(term => terms.add(term));
    
    // Add service terms
    Object.keys(SERVICE_SYNONYMS).forEach(term => terms.add(term));
    
    return Array.from(terms);
  }
  
  /**
   * Generate search-optimized query for Pinecone
   */
  generateSearchQuery(processedQuery: ProcessedQuery): string {
    // Prioritize corrected query but include key expansions
    const searchTerms = [processedQuery.corrected];
    
    // Add top 3 most relevant expanded terms
    const relevantExpansions = processedQuery.expandedTerms
      .filter(term => term !== processedQuery.corrected)
      .slice(0, 3);
    
    searchTerms.push(...relevantExpansions);
    
    return searchTerms.join(' ');
  }
  
  /**
   * Generate enhanced context for AI
   */
  generateAIContext(processedQuery: ProcessedQuery): string {
    const parts: string[] = [];
    
    if (processedQuery.corrections.length > 0) {
      parts.push(`User likely meant: ${processedQuery.corrected}`);
    }
    
    if (processedQuery.detectedSymptoms.length > 0) {
      parts.push(`Symptoms mentioned: ${processedQuery.detectedSymptoms.join(', ')}`);
    }
    
    if (processedQuery.detectedServices.length > 0) {
      parts.push(`Services of interest: ${processedQuery.detectedServices.join(', ')}`);
    }
    
    if (processedQuery.intent) {
      parts.push(`Query type: ${processedQuery.intent.replace('_', ' ')}`);
    }
    
    return parts.join('\n');
  }
}

// Export singleton instance
export const queryProcessor = new QueryProcessor();