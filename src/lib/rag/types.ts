export interface Document {
  id: string;
  content: string;
  metadata: {
    type: 'service' | 'treatment' | 'faq' | 'article' | 'condition' | 'symptom' | 'wellness_tip' | 'medical_info' | 'protocol' | 'pricing' | 'membership' | 'policy' | 'location' | 'contact' | 'safety' | 'health_guidance' | 'case_study' | 'qa';
    title: string;
    category?: string;
    subcategory?: string;
    price?: string;
    duration?: string;
    tags?: string[];
    url?: string;
    severity?: 'mild' | 'moderate' | 'severe';
    relatedConditions?: string[];
    relatedSymptoms?: string[];
    treatments?: string[];
    preventionTips?: string[];
    priority?: number;
    lastUpdated?: Date;
    source?: string;
    relatedDocIds?: string[];
    searchKeywords?: string[];
    documentIndex?: number;
    totalDocuments?: number;
    chunkIndex?: number;
    totalChunks?: number;
    isChunked?: boolean;
    parentDocId?: string;
    loadedFrom?: string;
    loadedAt?: Date;
  };
  embedding?: number[];
}

export interface VectorStore {
  upsert(documents: Document[]): Promise<void>;
  query(embedding: number[], topK?: number): Promise<Document[]>;
  delete(ids: string[]): Promise<void>;
  initialize(): Promise<void>;
}

export interface EmbeddingProvider {
  generate(text: string): Promise<number[]>;
  generateBatch(texts: string[]): Promise<number[][]>;
}