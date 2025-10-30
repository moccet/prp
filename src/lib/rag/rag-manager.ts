import { VectorStore, Document } from './types';
import { VectorStoreFactory } from './vector-store-factory';
import { OpenAIEmbeddingProvider } from './embedding-provider';
import { DocumentLoader } from './document-loader';
import { queryProcessor } from '../text-processing/query-processor';

export class RAGManager {
  private vectorStore: VectorStore;
  private embeddingProvider: OpenAIEmbeddingProvider;
  private initialized = false;

  constructor() {
    this.vectorStore = VectorStoreFactory.create();
    this.embeddingProvider = new OpenAIEmbeddingProvider(process.env.OPENAI_API_KEY!);
  }

  async initialize(): Promise<void> {
    if (this.initialized) return;

    try {
      await this.vectorStore.initialize();
      
      // Check if we need to load initial documents
      // This is a simple check - in production you might want a more sophisticated approach
      const testQuery = await this.embeddingProvider.generate("test");
      const results = await this.vectorStore.query(testQuery, 1);
      
      if (results.length === 0) {
        console.log('Loading initial wellness documents...');
        await this.indexDocuments();
      }
      
      this.initialized = true;
    } catch (error) {
      console.error('Failed to initialize RAG manager:', error);
      // Don't throw - allow chatbot to work without RAG
      this.initialized = false;
    }
  }

  async indexDocuments(): Promise<void> {
    const documents = await DocumentLoader.loadWellnessDocuments();
    
    // Generate embeddings in batches
    const batchSize = 10;
    for (let i = 0; i < documents.length; i += batchSize) {
      const batch = documents.slice(i, i + batchSize);
      const texts = batch.map(doc => doc.content);
      const embeddings = await this.embeddingProvider.generateBatch(texts);
      
      // Add embeddings to documents
      batch.forEach((doc, index) => {
        doc.embedding = embeddings[index];
      });
      
      await this.vectorStore.upsert(batch);
    }
    
    console.log(`Indexed ${documents.length} wellness documents`);
  }

  async retrieveContext(query: string, topK: number = 5): Promise<string> {
    if (!this.initialized) {
      await this.initialize();
    }

    if (!this.initialized) {
      // RAG failed to initialize, return empty context
      return '';
    }

    try {
      // Process query for better matching
      const processedQuery = queryProcessor.processQuery(query);
      const searchQuery = queryProcessor.generateSearchQuery(processedQuery);
      
      // Log query processing for debugging
      if (processedQuery.corrections.length > 0) {
        console.log('Query corrections:', processedQuery.corrections);
      }
      if (processedQuery.detectedServices.length > 0) {
        console.log('Detected services:', processedQuery.detectedServices);
      }
      if (processedQuery.detectedSymptoms.length > 0) {
        console.log('Detected symptoms:', processedQuery.detectedSymptoms);
      }
      
      const queryEmbedding = await this.embeddingProvider.generate(searchQuery);
      const relevantDocs = await this.vectorStore.query(queryEmbedding, topK);
      
      if (relevantDocs.length === 0) {
        return '';
      }

      // Format the context for the LLM based on document type
      const context = relevantDocs.map(doc => {
        let formatted = `${doc.metadata.title}`;
        
        // Add type-specific formatting
        switch (doc.metadata.type) {
          case 'service':
          case 'treatment':
            if (doc.metadata.price) formatted += ` - Price: ${doc.metadata.price}`;
            if (doc.metadata.duration) formatted += ` - Duration: ${doc.metadata.duration}`;
            break;
          case 'condition':
            if (doc.metadata.severity) formatted += ` (${doc.metadata.severity} severity)`;
            break;
          case 'symptom':
            if (doc.metadata.severity) formatted += ` (${doc.metadata.severity})`;
            break;
          case 'wellness_tip':
            if (doc.metadata.category) formatted += ` [${doc.metadata.category}]`;
            break;
        }
        
        formatted += `\n${doc.content}`;
        return formatted;
      }).join('\n\n');

      // Add query processing context
      const processingContext = queryProcessor.generateAIContext(processedQuery);
      const finalContext = processingContext ? 
        `${processingContext}\n\nBased on our knowledge base:\n\n${context}` :
        `Based on our knowledge base:\n\n${context}`;
      
      return finalContext;
    } catch (error) {
      console.error('Error retrieving context:', error);
      return '';
    }
  }

  async addDocument(document: Document): Promise<void> {
    if (!this.initialized) {
      await this.initialize();
    }

    const embedding = await this.embeddingProvider.generate(document.content);
    document.embedding = embedding;
    await this.vectorStore.upsert([document]);
  }
}

// Singleton instance
let ragManager: RAGManager | null = null;

export function getRAGManager(): RAGManager {
  if (!ragManager) {
    ragManager = new RAGManager();
  }
  return ragManager;
}