import OpenAI from 'openai';
import fitnessKnowledgeBase from '@/data/fitness-knowledge-base.json';
import { selectOptimalPrompt, integrateRAGContext, personalizePrompt, UserContext } from './fitness-prompts';

// Initialize OpenAI client for embeddings
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export interface KnowledgeItem {
  id: string;
  category: 'fitness' | 'nutrition';
  title: string;
  content: string;
  embedding?: number[];
}

export interface RAGResult {
  relevantContext: string;
  sources: string[];
}

// Simple cosine similarity function
function cosineSimilarity(a: number[], b: number[]): number {
  const dotProduct = a.reduce((sum, val, i) => sum + val * b[i], 0);
  const magnitudeA = Math.sqrt(a.reduce((sum, val) => sum + val * val, 0));
  const magnitudeB = Math.sqrt(b.reduce((sum, val) => sum + val * val, 0));
  return dotProduct / (magnitudeA * magnitudeB);
}

// Cache for embeddings to avoid recomputing
let embeddingsCache: Map<string, number[]> | null = null;

// Initialize embeddings cache
async function initializeEmbeddings(): Promise<Map<string, number[]>> {
  if (embeddingsCache) {
    return embeddingsCache;
  }

  embeddingsCache = new Map();
  
  try {
    // Create embeddings for all knowledge base items
    const embeddings = await Promise.all(
      fitnessKnowledgeBase.map(async (item) => {
        const response = await openai.embeddings.create({
          model: 'text-embedding-ada-002',
          input: `${item.title}: ${item.content}`,
        });
        return {
          id: item.id,
          embedding: response.data[0].embedding,
        };
      })
    );

    embeddings.forEach(({ id, embedding }) => {
      embeddingsCache!.set(id, embedding);
    });

    console.log('Embeddings initialized for', embeddings.length, 'items');
    return embeddingsCache;
  } catch (error) {
    console.error('Failed to initialize embeddings:', error);
    embeddingsCache = new Map(); // Return empty map on error
    return embeddingsCache;
  }
}

// Get relevant context using RAG
export async function getRelevantContext(query: string, topK: number = 3): Promise<RAGResult> {
  try {
    // Initialize embeddings if not already done
    const embeddings = await initializeEmbeddings();
    
    // Get embedding for the query
    const queryEmbeddingResponse = await openai.embeddings.create({
      model: 'text-embedding-ada-002',
      input: query,
    });
    const queryEmbedding = queryEmbeddingResponse.data[0].embedding;

    // Calculate similarities and rank
    const similarities = fitnessKnowledgeBase.map((item) => {
      const itemEmbedding = embeddings.get(item.id);
      if (!itemEmbedding) {
        return { item, similarity: 0 };
      }
      
      const similarity = cosineSimilarity(queryEmbedding, itemEmbedding);
      return { item, similarity };
    });

    // Sort by similarity and take top K
    const topItems = similarities
      .sort((a, b) => b.similarity - a.similarity)
      .slice(0, topK)
      .filter(({ similarity }) => similarity > 0.7); // Only include relevant items

    // Build context and sources
    const relevantContext = topItems
      .map(({ item }) => `${item.title}: ${item.content}`)
      .join('\n\n');

    const sources = topItems.map(({ item }) => item.title);

    return {
      relevantContext,
      sources,
    };
  } catch (error) {
    console.error('Error in RAG retrieval:', error);
    return {
      relevantContext: '',
      sources: [],
    };
  }
}

// Enhanced system prompt with fitness focus and intelligent prompt selection
export function createFitnessSystemPrompt(
  query: string, 
  relevantContext: string, 
  userContext?: UserContext
): string {
  // Select the most appropriate base prompt based on query analysis
  const basePrompt = selectOptimalPrompt(query);
  
  // Integrate RAG context
  const contextEnhancedPrompt = integrateRAGContext(basePrompt, relevantContext);
  
  // Personalize based on user context if available
  const finalPrompt = userContext 
    ? personalizePrompt(contextEnhancedPrompt, userContext)
    : contextEnhancedPrompt;

  return finalPrompt;
}

// Fitness-specific query enhancement
export function enhanceFitnessQuery(query: string): string {
  // Add fitness/nutrition context keywords to help with better retrieval
  const fitnessKeywords = ['fitness', 'nutrition', 'exercise', 'workout', 'health', 'wellness'];
  
  // Check if query already contains fitness-related terms
  const hasContext = fitnessKeywords.some(keyword => 
    query.toLowerCase().includes(keyword)
  );

  if (!hasContext) {
    return `fitness and nutrition: ${query}`;
  }

  return query;
}