import OpenAI from 'openai';
import { getServicesIndex, SERVICES_NAMESPACE } from './services-config';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

export interface RetrievedContext {
  text: string;
  score: number;
  type: 'service' | 'faq';
  metadata: Record<string, any>;
}

// Generate embedding for query
async function generateQueryEmbedding(query: string): Promise<number[]> {
  const response = await openai.embeddings.create({
    model: 'text-embedding-ada-002',
    input: query,
  });
  return response.data[0].embedding;
}

// Retrieve relevant context from Pinecone
export async function retrieveServiceContext(
  query: string,
  topK: number = 5
): Promise<RetrievedContext[]> {
  try {
    // Generate embedding for the query
    const queryEmbedding = await generateQueryEmbedding(query);

    // Query Pinecone
    const index = await getServicesIndex();
    const namespace = index.namespace(SERVICES_NAMESPACE);
    
    const queryResponse = await namespace.query({
      vector: queryEmbedding,
      topK,
      includeMetadata: true,
    });

    // Format results
    const contexts: RetrievedContext[] = [];
    
    if (queryResponse.matches) {
      for (const match of queryResponse.matches) {
        if (match.metadata && match.score && match.score > 0.7) {
          contexts.push({
            text: match.metadata.text as string,
            score: match.score,
            type: match.metadata.type as 'service' | 'faq',
            metadata: match.metadata,
          });
        }
      }
    }

    return contexts;
  } catch (error) {
    console.error('Error retrieving context:', error);
    return [];
  }
}

// Format context for inclusion in prompt
export function formatContextForPrompt(contexts: RetrievedContext[]): string {
  if (contexts.length === 0) {
    return 'No specific service information available.';
  }

  const formattedContexts = contexts.map((ctx, index) => {
    if (ctx.type === 'service') {
      return `Service Information ${index + 1}:\n${ctx.text}`;
    } else if (ctx.type === 'faq') {
      return `FAQ ${index + 1}:\n${ctx.text}`;
    }
    return ctx.text;
  });

  return formattedContexts.join('\n\n---\n\n');
}

// Check if query is asking about services we offer
export function isServiceQuery(query: string): boolean {
  const serviceKeywords = [
    'service', 'treatment', 'offer', 'provide', 'available',
    'prp', 'hair', 'vitamin', 'b12', 'consultation',
    'wellness', 'what do you', 'tell me about', 'information',
    'procedure', 'process', 'how does', 'benefits', 'results',
    'cost', 'price', 'book', 'appointment', 'schedule'
  ];

  const lowerQuery = query.toLowerCase();
  return serviceKeywords.some(keyword => lowerQuery.includes(keyword));
}