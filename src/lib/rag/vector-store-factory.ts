import { VectorStore } from './types';
import { MemoryVectorStore } from './stores/memory-store';
import { PineconeVectorStore } from './stores/pinecone-store';

export class VectorStoreFactory {
  static create(): VectorStore {
    const storeType = process.env.VECTOR_STORE_TYPE || 'memory';

    switch (storeType) {
      case 'pinecone':
        if (!process.env.PINECONE_API_KEY || !process.env.PINECONE_INDEX_NAME) {
          throw new Error('Pinecone configuration missing');
        }
        return new PineconeVectorStore(
          process.env.PINECONE_API_KEY,
          process.env.PINECONE_INDEX_NAME,
          process.env.PINECONE_NAMESPACE || 'wellness'
        );
      
      case 'memory':
      case 'local':
      default:
        return new MemoryVectorStore();
    }
  }
}