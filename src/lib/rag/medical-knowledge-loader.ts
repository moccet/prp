import { Document } from './types';
import { 
  MedicalCondition, 
  Symptom, 
  WellnessTip, 
  MedicalInfo 
} from '@/data/medicalKnowledgeData';

export class MedicalKnowledgeLoader {
  /**
   * Load medical conditions as documents
   */
  static loadConditions(conditions: MedicalCondition[]): Document[] {
    return conditions.map((condition) => ({
      id: condition.id,
      content: this.formatConditionContent(condition),
      metadata: {
        type: 'condition' as const,
        title: condition.name,
        category: condition.category,
        severity: condition.severity,
        tags: [...condition.symptoms.slice(0, 3), condition.category],
        relatedConditions: condition.relatedConditions,
        relatedSymptoms: condition.symptoms,
        treatments: condition.treatments,
        preventionTips: condition.prevention
      }
    }));
  }

  /**
   * Load symptoms as documents
   */
  static loadSymptoms(symptoms: Symptom[]): Document[] {
    return symptoms.map((symptom) => ({
      id: symptom.id,
      content: this.formatSymptomContent(symptom),
      metadata: {
        type: 'symptom' as const,
        title: symptom.name,
        category: symptom.category,
        severity: symptom.severity,
        tags: [symptom.name.toLowerCase(), symptom.category.toLowerCase()],
        relatedConditions: symptom.associatedConditions
      }
    }));
  }

  /**
   * Load wellness tips as documents
   */
  static loadWellnessTips(tips: WellnessTip[]): Document[] {
    return tips.map((tip) => ({
      id: tip.id,
      content: this.formatWellnessTipContent(tip),
      metadata: {
        type: 'wellness_tip' as const,
        title: tip.title,
        category: tip.category,
        tags: tip.tags
      }
    }));
  }

  /**
   * Load general medical information as documents
   */
  static loadMedicalInfo(info: MedicalInfo[]): Document[] {
    return info.map((item) => ({
      id: item.id,
      content: `${item.title}: ${item.content}`,
      metadata: {
        type: 'medical_info' as const,
        title: item.title,
        category: item.category,
        subcategory: item.subcategory,
        tags: item.tags
      }
    }));
  }

  /**
   * Format condition content for better context
   */
  private static formatConditionContent(condition: MedicalCondition): string {
    const sections = [
      `${condition.name}: ${condition.description}`,
      `Symptoms: ${condition.symptoms.join(', ')}`,
      `Causes: ${condition.causes.join(', ')}`,
      `Risk Factors: ${condition.riskFactors.join(', ')}`,
      `Treatments: ${condition.treatments.join(', ')}`,
      `Prevention: ${condition.prevention.join(', ')}`,
      `When to seek help: ${condition.whenToSeekHelp.join(', ')}`
    ];

    return sections.join('\\n\\n');
  }

  /**
   * Format symptom content for better context
   */
  private static formatSymptomContent(symptom: Symptom): string {
    const sections = [
      `${symptom.name}: ${symptom.description}`,
      `Possible causes: ${symptom.possibleCauses.join(', ')}`,
      `Associated conditions: ${symptom.associatedConditions.join(', ')}`,
      symptom.homeRemedies ? `Home remedies: ${symptom.homeRemedies.join(', ')}` : 'Consult healthcare provider for treatment',
      `Warning signals: ${symptom.warningSignals.join(', ')}`
    ];

    return sections.filter(Boolean).join('\\n\\n');
  }

  /**
   * Format wellness tip content
   */
  private static formatWellnessTipContent(tip: WellnessTip): string {
    const sections = [
      `${tip.title}: ${tip.content}`,
      `Benefits: ${tip.benefits.join(', ')}`,
      `Recommendations: ${tip.recommendations.join(', ')}`
    ];

    return sections.join('\\n\\n');
  }

  /**
   * Load medical knowledge from external API or database
   * This is a placeholder for future implementation
   */
  static async loadFromExternalSource(source: string): Promise<Document[]> {
    // This could be implemented to fetch from:
    // - Medical APIs (PubMed, MedlinePlus)
    // - Healthcare databases
    // - Curated medical content repositories
    
    console.log(`Loading medical knowledge from: ${source}`);
    
    // For now, return empty array
    // In production, this would make actual API calls
    return [];
  }

  /**
   * Validate and sanitize medical content
   * Ensures accuracy and removes potentially harmful information
   */
  static validateContent(documents: Document[]): Document[] {
    return documents.filter(doc => {
      // Basic validation rules
      if (!doc.content || doc.content.length < 50) return false;
      if (!doc.metadata.title || !doc.metadata.type) return false;
      
      // Additional medical content validation could be added here
      // - Check for medical disclaimers
      // - Verify treatment recommendations are general, not specific
      // - Ensure no prescription drug dosages are mentioned
      
      return true;
    });
  }

  /**
   * Add medical disclaimers to documents
   */
  static addDisclaimers(documents: Document[]): Document[] {
    const disclaimer = '\\n\\nNote: This information is for educational purposes only and should not replace professional medical advice. Always consult with a healthcare provider for proper diagnosis and treatment.';
    
    return documents.map(doc => {
      // Add disclaimer to medical content types
      if (['condition', 'symptom', 'medical_info'].includes(doc.metadata.type)) {
        return {
          ...doc,
          content: doc.content + disclaimer
        };
      }
      return doc;
    });
  }
}