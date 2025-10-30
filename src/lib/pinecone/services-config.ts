import { Pinecone } from '@pinecone-database/pinecone';

// Initialize Pinecone client for services
export const initPineconeServices = async () => {
  const pinecone = new Pinecone({
    apiKey: process.env.PINECONE_API_KEY!,
  });

  return pinecone;
};

// Services index configuration
export const SERVICES_INDEX_NAME = 'wellness-services';
export const SERVICES_NAMESPACE = 'services-knowledge-base';
export const SERVICES_DIMENSION = 1536; // OpenAI embedding dimension

// Get services index
export const getServicesIndex = async () => {
  const pinecone = await initPineconeServices();
  const index = pinecone.index(SERVICES_INDEX_NAME);
  return index;
};