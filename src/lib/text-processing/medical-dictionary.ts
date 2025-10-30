/**
 * Medical dictionary with common misspellings and variations
 */

export interface MedicalTerm {
  correct: string;
  variations: string[];
  category: 'symptom' | 'condition' | 'treatment' | 'anatomy' | 'medication';
}

export const MEDICAL_DICTIONARY: MedicalTerm[] = [
  // Common Symptoms with misspellings
  {
    correct: 'headache',
    variations: ['headace', 'hedache', 'hedake', 'head ache', 'headach', 'headeche'],
    category: 'symptom'
  },
  {
    correct: 'nausea',
    variations: ['nausious', 'nausia', 'naushia', 'nausea', 'nashia', 'nasuea'],
    category: 'symptom'
  },
  {
    correct: 'diarrhea',
    variations: ['diarhea', 'diarrea', 'diarea', 'diarrhoea', 'diahrea', 'diarrhia'],
    category: 'symptom'
  },
  {
    correct: 'fatigue',
    variations: ['fatige', 'fatique', 'fatig', 'fateeg', 'fatiuge'],
    category: 'symptom'
  },
  {
    correct: 'cough',
    variations: ['coff', 'cogh', 'coughf', 'caugh', 'couf'],
    category: 'symptom'
  },
  {
    correct: 'fever',
    variations: ['feaver', 'feavor', 'feber', 'fevor', 'feverr'],
    category: 'symptom'
  },
  {
    correct: 'dizziness',
    variations: ['dizzyness', 'dizzines', 'diziness', 'dissiness', 'dizzyniss'],
    category: 'symptom'
  },
  {
    correct: 'vomiting',
    variations: ['vomitting', 'vommiting', 'vometing', 'vomiting', 'vomitng'],
    category: 'symptom'
  },
  
  // Common Conditions with misspellings
  {
    correct: 'diabetes',
    variations: ['diabetis', 'diabeties', 'diabetese', 'diabetus', 'diabites'],
    category: 'condition'
  },
  {
    correct: 'hypertension',
    variations: ['hipertension', 'hypertention', 'hypertenshun', 'high blood pressure', 'hbp'],
    category: 'condition'
  },
  {
    correct: 'asthma',
    variations: ['asma', 'ashma', 'asthama', 'astma', 'athsma'],
    category: 'condition'
  },
  {
    correct: 'arthritis',
    variations: ['arthiritis', 'arthritus', 'artritis', 'artheritis', 'arthraitis'],
    category: 'condition'
  },
  {
    correct: 'migraine',
    variations: ['migrane', 'migriane', 'migrain', 'magraine', 'migrene'],
    category: 'condition'
  },
  {
    correct: 'pneumonia',
    variations: ['neumonia', 'pnumonia', 'pneumonea', 'pnemonia', 'newmonia'],
    category: 'condition'
  },
  {
    correct: 'anxiety',
    variations: ['anxeity', 'anxity', 'anksiety', 'anciety', 'anxietty'],
    category: 'condition'
  },
  {
    correct: 'depression',
    variations: ['depresion', 'deppression', 'depreshun', 'dipression', 'deprestion'],
    category: 'condition'
  },
  
  // Common Medications
  {
    correct: 'ibuprofen',
    variations: ['ibuprofin', 'ibuprofen', 'iboprofen', 'ibuproffen', 'advil'],
    category: 'medication'
  },
  {
    correct: 'acetaminophen',
    variations: ['acetominophen', 'acetamenophen', 'acetaminophin', 'tylenol', 'paracetamol'],
    category: 'medication'
  },
  {
    correct: 'antibiotic',
    variations: ['antibiodic', 'antibiotik', 'antibiotic', 'anti biotic', 'antibiotics'],
    category: 'medication'
  },
  
  // Anatomical terms
  {
    correct: 'stomach',
    variations: ['stomache', 'stomac', 'stumach', 'tummy', 'belly'],
    category: 'anatomy'
  },
  {
    correct: 'throat',
    variations: ['throte', 'throate', 'throt', 'throght', 'throught'],
    category: 'anatomy'
  },
  {
    correct: 'muscle',
    variations: ['mussle', 'muscal', 'mussel', 'musle', 'muscul'],
    category: 'anatomy'
  }
];

/**
 * Common patient phrases mapped to medical terms
 */
export const PATIENT_TO_MEDICAL: Record<string, string> = {
  // Colloquial to medical
  'tummy ache': 'abdominal pain',
  'belly ache': 'abdominal pain',
  'stomach bug': 'gastroenteritis',
  'pink eye': 'conjunctivitis',
  'shingles': 'herpes zoster',
  'flu': 'influenza',
  'strep throat': 'streptococcal pharyngitis',
  'water pills': 'diuretics',
  'blood thinners': 'anticoagulants',
  'sugar pills': 'placebo',
  'sleeping pills': 'sedatives',
  'pain killers': 'analgesics',
  'heart attack': 'myocardial infarction',
  'stroke': 'cerebrovascular accident',
  'high blood pressure': 'hypertension',
  'low blood pressure': 'hypotension',
  'sugar diabetes': 'diabetes mellitus',
  'breathing problems': 'dyspnea',
  'chest cold': 'acute bronchitis',
  'head cold': 'upper respiratory infection',
  'runny nose': 'rhinorrhea',
  'stuffy nose': 'nasal congestion',
  'throwing up': 'vomiting',
  'can\'t sleep': 'insomnia',
  'feeling down': 'depression symptoms',
  'worried all the time': 'anxiety symptoms',
  'heart burn': 'acid reflux',
  'acid reflux': 'gastroesophageal reflux disease'
};

/**
 * Service-specific synonyms for The Wellness clinic
 */
export const SERVICE_SYNONYMS: Record<string, string[]> = {
  'IV therapy': ['iv drip', 'vitamin drip', 'drip therapy', 'infusion', 'iv infusion', 'vitamin infusion', 'iv treatment'],
  'weight loss': ['weight management', 'fat loss', 'slimming', 'weight reduction', 'lose weight', 'diet program'],
  'GLP-1': ['ozempic', 'wegovy', 'semaglutide', 'weight loss injection', 'diabetes injection', 'glp1', 'glp 1'],
  'blood test': ['blood work', 'blood panel', 'lab work', 'blood draw', 'blood analysis', 'blood screening'],
  'PRP': ['platelet rich plasma', 'prp therapy', 'prp treatment', 'prp injection', 'vampire facial', 'prp facial'],
  'hair loss': ['hair thinning', 'balding', 'alopecia', 'hair fall', 'hair restoration', 'hair regrowth'],
  'consultation': ['appointment', 'meeting', 'session', 'visit', 'check up', 'assessment'],
  'private GP': ['private doctor', 'gp appointment', 'doctor visit', 'medical consultation', 'gp service'],
  'vitamin': ['vitamins', 'supplement', 'nutrient', 'mineral', 'multivitamin'],
  'hydration': ['rehydration', 'fluid therapy', 'hydration therapy', 'hydration drip', 'saline drip'],
  'immune boost': ['immunity boost', 'immune support', 'immune system boost', 'immunity IV', 'immune drip'],
  'NAD+': ['nad plus', 'nad therapy', 'nad treatment', 'nad infusion', 'anti aging drip'],
  'facial': ['face treatment', 'facial treatment', 'skin treatment', 'face therapy', 'facial therapy']
};

export class MedicalDictionary {
  private termMap: Map<string, string> = new Map();
  
  constructor() {
    this.buildTermMap();
  }
  
  private buildTermMap(): void {
    // Add all variations to map
    MEDICAL_DICTIONARY.forEach(term => {
      term.variations.forEach(variation => {
        this.termMap.set(variation.toLowerCase(), term.correct);
      });
      // Also add the correct term
      this.termMap.set(term.correct.toLowerCase(), term.correct);
    });
    
    // Add patient phrases
    Object.entries(PATIENT_TO_MEDICAL).forEach(([patient, medical]) => {
      this.termMap.set(patient.toLowerCase(), medical);
    });
  }
  
  /**
   * Correct a single medical term
   */
  correctTerm(term: string): string {
    const normalized = term.toLowerCase().trim();
    return this.termMap.get(normalized) || term;
  }
  
  /**
   * Get all known variations of a term
   */
  getVariations(term: string): string[] {
    const normalized = term.toLowerCase();
    const medicalTerm = MEDICAL_DICTIONARY.find(
      t => t.correct.toLowerCase() === normalized || 
          t.variations.some(v => v.toLowerCase() === normalized)
    );
    
    if (medicalTerm) {
      return [medicalTerm.correct, ...medicalTerm.variations];
    }
    
    return [term];
  }
  
  /**
   * Check if a term is medical
   */
  isMedicalTerm(term: string): boolean {
    const normalized = term.toLowerCase();
    return this.termMap.has(normalized) || 
           MEDICAL_DICTIONARY.some(t => t.correct.toLowerCase() === normalized);
  }
}