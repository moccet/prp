import OpenAI from 'openai';
import { getChatbotIndex, CHATBOT_NAMESPACE } from './chatbot-config';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

export interface ChatbotContext {
  text: string;
  score: number;
  type: 'document' | 'faq';
  category?: string;
  title?: string;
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

// Retrieve relevant context from Pinecone for chatbot
export async function retrieveChatbotContext(
  query: string,
  topK: number = 5,
  scoreThreshold: number = 0.7
): Promise<ChatbotContext[]> {
  try {
    // Generate embedding for the query
    const queryEmbedding = await generateQueryEmbedding(query);

    // Query Pinecone in the chatbot namespace
    const index = await getChatbotIndex();
    const namespace = index.namespace(CHATBOT_NAMESPACE);
    
    const queryResponse = await namespace.query({
      vector: queryEmbedding,
      topK,
      includeMetadata: true,
    });

    // Format and filter results
    const contexts: ChatbotContext[] = [];
    
    if (queryResponse.matches) {
      for (const match of queryResponse.matches) {
        if (match.metadata && match.score && match.score > scoreThreshold) {
          contexts.push({
            text: match.metadata.text as string || match.metadata.content as string,
            score: match.score,
            type: match.metadata.type as 'document' | 'faq',
            category: match.metadata.category as string,
            title: match.metadata.title as string,
            metadata: match.metadata,
          });
        }
      }
    }

    // Sort by score (highest first)
    contexts.sort((a, b) => b.score - a.score);

    return contexts;
  } catch (error) {
    console.error('Error retrieving chatbot context:', error);
    return [];
  }
}

// Format context for inclusion in prompt
export function formatChatbotContext(contexts: ChatbotContext[]): string {
  if (contexts.length === 0) {
    return '';
  }

  const formattedContexts = contexts.map((ctx, index) => {
    if (ctx.type === 'document') {
      return `[${ctx.category?.toUpperCase() || 'INFO'}] ${ctx.title || 'Information'}:\n${ctx.metadata.content || ctx.text}`;
    } else if (ctx.type === 'faq') {
      return `FAQ:\n${ctx.text}`;
    }
    return ctx.text;
  });

  return formattedContexts.join('\n\n---\n\n');
}

// Enhanced query analysis to determine if we should use RAG
export function shouldUseChatbotRAG(query: string): boolean {
  const lowerQuery = query.toLowerCase();
  
  // Keywords that indicate we should search our knowledge base
  const ragKeywords = [
    // Services
    'service', 'treatment', 'offer', 'provide', 'available',
    'blood', 'test', 'iv', 'drip', 'vitamin', 'injection',
    'weight', 'loss', 'mounjaro', 'wegovy', 'ozempic',
    'testosterone', 'hrt', 'hormone', 'therapy',
    'mental', 'health', 'adhd', 'autism', 'assessment',
    'prp', 'plasma', 'vampire', 'facial',
    'gp', 'doctor', 'consultation', 'appointment',
    'executive', 'health', 'check', 'screening',
    
    // Pricing
    'price', 'cost', 'fee', 'how much', 'expensive', 'afford',
    'payment', 'discount', 'offer', 'deal',
    
    // Booking
    'book', 'appointment', 'schedule', 'available', 'opening',
    'hours', 'when', 'time',
    
    // Company
    'wellness', 'clinic', 'about', 'location', 'where', 'address',
    'chelsea', 'contact', 'phone', 'whatsapp',
    
    // Questions
    'what', 'how', 'why', 'when', 'where', 'which',
    'tell me', 'explain', 'describe', 'information',
    
    // Medical
    'symptom', 'condition', 'diagnose', 'medicine', 'prescription',
    'results', 'report', 'referral'
  ];
  
  // Check if query contains any RAG keywords
  return ragKeywords.some(keyword => lowerQuery.includes(keyword));
}

// Get pricing information specifically
export async function getPricingContext(service?: string): Promise<string> {
  let query = 'pricing cost fee';
  if (service) {
    query = `${service} price cost fee`;
  }
  
  const contexts = await retrieveChatbotContext(query, 10, 0.6);
  
  // Filter for pricing-related contexts
  const pricingContexts = contexts.filter(ctx => 
    ctx.text.toLowerCase().includes('£') ||
    ctx.text.toLowerCase().includes('price') ||
    ctx.text.toLowerCase().includes('cost') ||
    ctx.category === 'pricing'
  );
  
  if (pricingContexts.length > 0) {
    return formatChatbotContext(pricingContexts);
  }
  
  // Return general pricing if no specific context found
  return formatChatbotContext(contexts);
}