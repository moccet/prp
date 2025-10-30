import { Pinecone } from '@pinecone-database/pinecone';

// Initialize Pinecone client for the general chatbot (NOT AI Doctor)
export const initPineconeChatbot = async () => {
  const pinecone = new Pinecone({
    apiKey: process.env.PINECONE_API_KEY!,
  });

  return pinecone;
};

// Chatbot index configuration - separate from AI Doctor
// We'll use the same index but different namespace to keep data separated
export const CHATBOT_INDEX_NAME = process.env.PINECONE_INDEX_NAME || 'wellness-chatbot';  // Use the existing index
export const CHATBOT_NAMESPACE = 'chatbot-general';     // New namespace for general chatbot (AI Doctor uses 'production')
export const CHATBOT_DIMENSION = 1536; // OpenAI embedding dimension

// Get chatbot index
export const getChatbotIndex = async () => {
  const pinecone = await initPineconeChatbot();
  const index = pinecone.index(CHATBOT_INDEX_NAME);
  return index;
};

// AI Doctor uses these (keeping them separate):
// - Index: wellness-chatbot (from .env PINECONE_INDEX_NAME)
// - Namespace: production (from .env PINECONE_NAMESPACE)

// General Chatbot uses these:
// - Index: wellness-services
// - Namespace: chatbot-general

// Services knowledge base uses:
// - Index: wellness-services
// - Namespace: services-knowledge-base