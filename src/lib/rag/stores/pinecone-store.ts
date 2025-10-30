import { Pinecone } from '@pinecone-database/pinecone';
import { Document, VectorStore } from '../types';

export class PineconeVectorStore implements VectorStore {
  private pinecone: Pinecone;
  private indexName: string;
  private namespace: string;

  constructor(apiKey: string, indexName: string, namespace: string = 'default') {
    this.pinecone = new Pinecone({ apiKey });
    this.indexName = indexName;
    this.namespace = namespace;
  }

  async initialize(): Promise<void> {
    // Pinecone doesn't require explicit initialization
    // Index should be created in Pinecone dashboard
  }

  async upsert(documents: Document[]): Promise<void> {
    const index = this.pinecone.index(this.indexName);
    
    const vectors = documents.map(doc => {
      // Convert Date objects to ISO strings for Pinecone compatibility
      const metadata: any = { ...doc.metadata };
      if (metadata.lastUpdated instanceof Date) {
        metadata.lastUpdated = metadata.lastUpdated.toISOString();
      }
      if (metadata.loadedAt instanceof Date) {
        metadata.loadedAt = metadata.loadedAt.toISOString();
      }
      
      return {
        id: doc.id,
        values: doc.embedding!,
        metadata: {
          content: doc.content,
          ...metadata
        }
      };
    });

    await index.namespace(this.namespace).upsert(vectors);
  }

  async query(embedding: number[], topK: number = 5): Promise<Document[]> {
    const index = this.pinecone.index(this.indexName);
    
    const results = await index.namespace(this.namespace).query({
      vector: embedding,
      topK,
      includeMetadata: true,
      includeValues: true
    });

    return results.matches?.map(match => ({
      id: match.id,
      content: match.metadata?.content as string || '',
      metadata: {
        type: match.metadata?.type as any,
        title: match.metadata?.title as string,
        category: match.metadata?.category as string,
        price: match.metadata?.price as string,
        duration: match.metadata?.duration as string,
        tags: match.metadata?.tags as string[],
        url: match.metadata?.url as string,
      },
      embedding: match.values
    })) || [];
  }

  async delete(ids: string[]): Promise<void> {
    const index = this.pinecone.index(this.indexName);
    await index.namespace(this.namespace).deleteMany(ids);
  }
}