/**
 * Configuration for external medical knowledge sources
 * These can be used to dynamically load additional medical information
 */

export interface MedicalSource {
  id: string;
  name: string;
  type: 'api' | 'database' | 'file';
  url?: string;
  apiKey?: string;
  updateFrequency?: 'daily' | 'weekly' | 'monthly';
  categories?: string[];
}

export const medicalSources: MedicalSource[] = [
  // Example sources - to be implemented in production
  {
    id: 'pubmed',
    name: 'PubMed Central',
    type: 'api',
    url: 'https://api.ncbi.nlm.nih.gov/lit/ctxp',
    updateFrequency: 'weekly',
    categories: ['research', 'clinical studies']
  },
  {
    id: 'medlineplus',
    name: 'MedlinePlus',
    type: 'api',
    url: 'https://medlineplus.gov/xml',
    updateFrequency: 'monthly',
    categories: ['patient education', 'conditions', 'medications']
  },
  {
    id: 'who',
    name: 'World Health Organization',
    type: 'api',
    url: 'https://www.who.int/data/gho',
    updateFrequency: 'monthly',
    categories: ['global health', 'disease outbreaks', 'health statistics']
  }
];

/**
 * Categories for organizing medical knowledge
 */
export const medicalCategories = {
  conditions: [
    'Cardiovascular',
    'Respiratory',
    'Neurological',
    'Mental Health',
    'Metabolic/Endocrine',
    'Infectious Diseases',
    'Cancer',
    'Autoimmune',
    'Musculoskeletal',
    'Digestive',
    'Skin Conditions'
  ],
  symptoms: [
    'General',
    'Pain',
    'Neurological',
    'Respiratory',
    'Cardiovascular',
    'Gastrointestinal',
    'Psychological'
  ],
  wellness: [
    'Nutrition',
    'Fitness',
    'Sleep',
    'Mental Health',
    'Prevention',
    'Lifestyle',
    'Aging'
  ],
  treatments: [
    'Medications',
    'Therapies',
    'Surgical',
    'Alternative Medicine',
    'Rehabilitation',
    'Emergency Care'
  ]
};

/**
 * Medical content validation rules
 */
export const validationRules = {
  minContentLength: 50,
  maxContentLength: 5000,
  requiredFields: ['id', 'title', 'content', 'type'],
  prohibitedTerms: [
    'guaranteed cure',
    'miracle treatment',
    'no side effects',
    'FDA approved' // unless verified
  ],
  requireDisclaimer: true
};

/**
 * Search optimization settings
 */
export const searchSettings = {
  // Boost factors for different document types
  typeBoosts: {
    service: 2.0,      // Prioritize clinic services
    treatment: 1.8,    // Then treatments
    condition: 1.5,    // Medical conditions
    symptom: 1.3,      // Symptoms
    wellness_tip: 1.2, // Wellness advice
    medical_info: 1.0, // General information
    faq: 1.5,         // FAQs are often helpful
    article: 1.0      // Articles
  },
  
  // Relevance thresholds
  minRelevanceScore: 0.7,
  maxResults: 10,
  
  // Context window settings
  defaultTopK: 5,
  maxTopK: 10
};