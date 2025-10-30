import { Document, VectorStore } from '../types';

interface StoredDocument extends Document {
  embedding: number[];
}

export class MemoryVectorStore implements VectorStore {
  private documents: Map<string, StoredDocument> = new Map();

  async initialize(): Promise<void> {
    // No initialization needed for in-memory store
  }

  async upsert(documents: Document[]): Promise<void> {
    for (const doc of documents) {
      if (!doc.embedding) {
        throw new Error('Document must have embedding');
      }
      this.documents.set(doc.id, { ...doc, embedding: doc.embedding });
    }
  }

  async query(embedding: number[], topK: number = 5): Promise<Document[]> {
    const scores: Array<{ doc: StoredDocument; score: number }> = [];

    // Calculate cosine similarity for each document
    for (const doc of this.documents.values()) {
      const score = this.cosineSimilarity(embedding, doc.embedding);
      scores.push({ doc, score });
    }

    // Sort by score descending and take top K
    scores.sort((a, b) => b.score - a.score);
    
    return scores
      .slice(0, topK)
      .map(({ doc }) => ({
        id: doc.id,
        content: doc.content,
        metadata: doc.metadata,
        embedding: doc.embedding
      }));
  }

  async delete(ids: string[]): Promise<void> {
    for (const id of ids) {
      this.documents.delete(id);
    }
  }

  private cosineSimilarity(a: number[], b: number[]): number {
    if (a.length !== b.length) {
      throw new Error('Vectors must have same length');
    }

    let dotProduct = 0;
    let normA = 0;
    let normB = 0;

    for (let i = 0; i < a.length; i++) {
      dotProduct += a[i] * b[i];
      normA += a[i] * a[i];
      normB += b[i] * b[i];
    }

    normA = Math.sqrt(normA);
    normB = Math.sqrt(normB);

    if (normA === 0 || normB === 0) {
      return 0;
    }

    return dotProduct / (normA * normB);
  }
}