/**
 * Service synonym mapper for The Wellness clinic
 * Maps user queries to actual service names
 */

import { FuzzyMatcher } from './fuzzy-matcher';

export interface ServiceMapping {
  officialName: string;
  code: string;
  synonyms: string[];
  misspellings: string[];
  brandNames?: string[];
  colloquialTerms?: string[];
}

export const SERVICE_MAPPINGS: ServiceMapping[] = [
  // IV Therapy Services
  {
    officialName: 'IV Therapy',
    code: 'iv-therapy',
    synonyms: ['intravenous therapy', 'iv treatment', 'infusion therapy', 'vitamin infusion'],
    misspellings: ['iv theraphy', 'iv therepy', 'iv therapie'],
    colloquialTerms: ['drip', 'vitamin drip', 'iv drip', 'drip therapy', 'vitamin shot in vein']
  },
  {
    officialName: 'Deluxe Recovery IV',
    code: 'deluxe-recovery',
    synonyms: ['recovery iv', 'deluxe iv', 'premium iv', 'full spectrum iv'],
    misspellings: ['delux recovery', 'deluxe recovry', 'deluxe rekovery'],
    colloquialTerms: ['best iv', 'strongest iv', 'everything iv']
  },
  {
    officialName: 'Immunity Boost IV',
    code: 'immunity-boost',
    synonyms: ['immune boost', 'immunity iv', 'immune system boost', 'vitamin c iv'],
    misspellings: ['imunity boost', 'immunity bost', 'imune boost'],
    colloquialTerms: ['cold prevention iv', 'flu fighter', 'sickness prevention']
  },
  {
    officialName: 'NAD+ Therapy',
    code: 'nad-plus',
    synonyms: ['nad plus', 'nad infusion', 'nad iv', 'nad treatment'],
    misspellings: ['nad theraphy', 'nad therepy'],
    colloquialTerms: ['anti aging iv', 'longevity drip', 'brain boost iv']
  },
  
  // Weight Loss Services
  {
    officialName: 'GLP-1 Programme',
    code: 'glp1-weight',
    synonyms: ['glp-1 treatment', 'glp1 program', 'glp-1 weight loss'],
    misspellings: ['glp 1', 'glp one', 'glp1 programe'],
    brandNames: ['ozempic', 'wegovy', 'semaglutide', 'mounjaro', 'tirzepatide'],
    colloquialTerms: ['weight loss injection', 'diabetes injection for weight loss', 'celebrity weight loss drug']
  },
  {
    officialName: 'Weight Management',
    code: 'weight-loss',
    synonyms: ['weight loss program', 'weight reduction', 'weight control'],
    misspellings: ['weight managment', 'weight mangement', 'wieght loss'],
    colloquialTerms: ['diet program', 'lose weight', 'fat loss', 'slimming']
  },
  
  // Blood Tests
  {
    officialName: 'Blood Test Panels',
    code: 'blood-tests',
    synonyms: ['blood tests', 'blood panel', 'blood screening', 'blood analysis'],
    misspellings: ['blood test', 'blod test', 'blood tets'],
    colloquialTerms: ['blood work', 'lab work', 'blood draw', 'check my blood']
  },
  {
    officialName: 'Lifestyle Panel',
    code: 'lifestyle-panel',
    synonyms: ['basic blood test', 'health check blood test', 'general blood test'],
    misspellings: ['lifestile panel', 'lifestyle panal'],
    colloquialTerms: ['basic health check', 'routine blood work']
  },
  {
    officialName: 'Hormone Panel',
    code: 'lifestyle-hormone',
    synonyms: ['hormone test', 'hormone blood test', 'hormone check'],
    misspellings: ['hormon panel', 'hormone panal'],
    colloquialTerms: ['check my hormones', 'hormone levels', 'testosterone test']
  },
  
  // PRP Services
  {
    officialName: 'PRP Treatments',
    code: 'prp',
    synonyms: ['platelet rich plasma', 'prp therapy', 'prp treatment'],
    misspellings: ['prp tretment', 'prp theraphy'],
    colloquialTerms: ['plasma treatment', 'blood spinning treatment']
  },
  {
    officialName: 'Vampire Facial',
    code: 'facial-prp',
    synonyms: ['prp facial', 'vampire face treatment', 'blood facial'],
    misspellings: ['vampyre facial', 'vampire facail'],
    colloquialTerms: ['kim k facial', 'blood face treatment', 'plasma facial']
  },
  {
    officialName: 'Hair PRP',
    code: 'hair-prp',
    synonyms: ['prp for hair', 'hair restoration prp', 'scalp prp'],
    misspellings: ['hair prp', 'hare prp'],
    colloquialTerms: ['hair loss treatment', 'balding treatment', 'hair regrowth']
  },
  
  // Hair Services
  {
    officialName: 'Prescription Hair Foam',
    code: 'hair-foam',
    synonyms: ['hair foam treatment', 'medical hair foam', 'hair loss foam'],
    misspellings: ['hair fome', 'hair foem'],
    brandNames: ['minoxidil', 'rogaine'],
    colloquialTerms: ['hair growth foam', 'balding foam']
  },
  
  // GP Services
  {
    officialName: 'Private GP Services',
    code: 'private-gp',
    synonyms: ['private doctor', 'gp appointment', 'gp consultation'],
    misspellings: ['privat gp', 'private gp servise'],
    colloquialTerms: ['see a doctor', 'doctor appointment', 'medical consultation']
  },
  
  // Facial Treatments
  {
    officialName: 'Medical Facials',
    code: 'facial-treatments',
    synonyms: ['facial treatments', 'clinical facials', 'medical grade facials'],
    misspellings: ['facial tretments', 'facail treatments'],
    colloquialTerms: ['face treatments', 'skin treatments']
  },
  {
    officialName: 'Korean Glass Skin',
    code: 'korean-glass',
    synonyms: ['glass skin facial', 'korean facial', 'k-beauty facial'],
    misspellings: ['korean glas skin', 'corean glass skin'],
    colloquialTerms: ['glass skin', 'korean skin treatment', 'dewy skin facial']
  },
  
  // General
  {
    officialName: 'Free Consultation',
    code: 'free-consultation',
    synonyms: ['consultation', 'wellness consultation', 'initial consultation'],
    misspellings: ['consultaton', 'consulatation'],
    colloquialTerms: ['free appointment', 'free check up', 'free assessment']
  }
];

export class ServiceSynonymMapper {
  private serviceMap: Map<string, ServiceMapping> = new Map();
  private allTerms: string[] = [];
  
  constructor() {
    this.buildMaps();
  }
  
  private buildMaps(): void {
    SERVICE_MAPPINGS.forEach(service => {
      // Add all variations to the map
      const allVariations = [
        service.officialName,
        ...service.synonyms,
        ...service.misspellings,
        ...(service.brandNames || []),
        ...(service.colloquialTerms || [])
      ];
      
      allVariations.forEach(term => {
        this.serviceMap.set(term.toLowerCase(), service);
      });
      
      // Add to allTerms for fuzzy matching
      this.allTerms.push(...allVariations);
    });
  }
  
  /**
   * Find the official service name from any variation
   */
  findService(userInput: string): { service: ServiceMapping | null; confidence: number } {
    const normalized = userInput.toLowerCase().trim();
    
    // Exact match
    const exactMatch = this.serviceMap.get(normalized);
    if (exactMatch) {
      return { service: exactMatch, confidence: 1.0 };
    }
    
    // Fuzzy match
    const fuzzyResult = FuzzyMatcher.findBestMatch(userInput, this.allTerms, 0.6);
    if (fuzzyResult.match) {
      const service = this.serviceMap.get(fuzzyResult.match.toLowerCase());
      return { service: service || null, confidence: fuzzyResult.score };
    }
    
    // Check if input contains any service terms
    for (const [term, service] of this.serviceMap.entries()) {
      if (normalized.includes(term) || term.includes(normalized)) {
        return { service, confidence: 0.7 };
      }
    }
    
    return { service: null, confidence: 0 };
  }
  
  /**
   * Get all possible search terms for a service
   */
  getSearchTerms(serviceCode: string): string[] {
    const service = SERVICE_MAPPINGS.find(s => s.code === serviceCode);
    if (!service) return [];
    
    return [
      service.officialName,
      ...service.synonyms,
      ...(service.brandNames || []),
      ...(service.colloquialTerms || [])
    ];
  }
  
  /**
   * Extract service mentions from user text
   */
  extractServices(text: string): Array<{ service: ServiceMapping; mention: string }> {
    const found: Array<{ service: ServiceMapping; mention: string }> = [];
    const normalized = text.toLowerCase();
    
    for (const service of SERVICE_MAPPINGS) {
      const allTerms = [
        service.officialName,
        ...service.synonyms,
        ...(service.brandNames || []),
        ...(service.colloquialTerms || [])
      ];
      
      for (const term of allTerms) {
        if (normalized.includes(term.toLowerCase())) {
          found.push({ service, mention: term });
        }
      }
    }
    
    return found;
  }
  
  /**
   * Suggest corrections for misspelled service names
   */
  suggestCorrection(userInput: string): string | null {
    const result = this.findService(userInput);
    if (result.service && result.confidence > 0.6) {
      return result.service.officialName;
    }
    return null;
  }
}

// Export singleton instance
export const serviceSynonymMapper = new ServiceSynonymMapper();