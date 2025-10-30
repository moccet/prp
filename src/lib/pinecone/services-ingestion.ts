import OpenAI from 'openai';
import { getServicesIndex, SERVICES_NAMESPACE } from './services-config';
import { wellnessServices, serviceFAQs, ServiceData } from './services-data';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

// Generate embeddings for text
async function generateEmbedding(text: string): Promise<number[]> {
  const response = await openai.embeddings.create({
    model: 'text-embedding-ada-002',
    input: text,
  });
  return response.data[0].embedding;
}

// Prepare service data for embedding
function prepareServiceText(service: ServiceData): string {
  const parts = [
    `Service: ${service.title}`,
    `Category: ${service.category}`,
    `Description: ${service.description}`,
  ];

  if (service.benefits.length > 0) {
    parts.push(`Benefits: ${service.benefits.join(', ')}`);
  }

  if (service.process) {
    parts.push(`Process: ${service.process}`);
  }

  if (service.duration) {
    parts.push(`Duration: ${service.duration}`);
  }

  if (service.recovery) {
    parts.push(`Recovery: ${service.recovery}`);
  }

  if (service.results) {
    parts.push(`Results: ${service.results}`);
  }

  if (service.suitableFor && service.suitableFor.length > 0) {
    parts.push(`Suitable for: ${service.suitableFor.join(', ')}`);
  }

  if (service.price) {
    parts.push(`Price: ${service.price}`);
  }
  
  if (service.price_range) {
    parts.push(`Pricing options: ${service.price_range}`);
  }

  return parts.join('\n');
}

// Ingest services into Pinecone
export async function ingestServices() {
  try {
    console.log('Starting service data ingestion...');
    const index = await getServicesIndex();
    const namespace = index.namespace(SERVICES_NAMESPACE);

    // Process services
    const serviceVectors = [];
    for (const service of wellnessServices) {
      const text = prepareServiceText(service);
      const embedding = await generateEmbedding(text);
      
      const metadata: Record<string, any> = {
        type: 'service',
        category: service.category,
        title: service.title,
        description: service.description,
        benefits: JSON.stringify(service.benefits),
        process: service.process || '',
        duration: service.duration || '',
        recovery: service.recovery || '',
        results: service.results || '',
        text: text, // Store full text for retrieval
      };
      
      serviceVectors.push({
        id: service.id,
        values: embedding,
        metadata: metadata,
      });
    }

    // Process FAQs
    const faqVectors = [];
    for (let i = 0; i < serviceFAQs.length; i++) {
      const faq = serviceFAQs[i];
      const text = `Question: ${faq.question}\nAnswer: ${faq.answer}`;
      const embedding = await generateEmbedding(text);
      
      const metadata: Record<string, any> = {
        type: 'faq',
        question: faq.question,
        answer: faq.answer,
        text: text,
      };
      
      faqVectors.push({
        id: `faq-${i}`,
        values: embedding,
        metadata: metadata,
      });
    }

    // Upsert to Pinecone in batches
    const allVectors = [...serviceVectors, ...faqVectors];
    const batchSize = 100;
    
    for (let i = 0; i < allVectors.length; i += batchSize) {
      const batch = allVectors.slice(i, i + batchSize);
      await namespace.upsert(batch);
      console.log(`Uploaded batch ${i / batchSize + 1}/${Math.ceil(allVectors.length / batchSize)}`);
    }

    console.log('Service data ingestion complete!');
    return { success: true, count: allVectors.length };
  } catch (error) {
    console.error('Error during ingestion:', error);
    throw error;
  }
}

// Delete all service data (useful for cleanup)
export async function deleteAllServices() {
  try {
    const index = await getServicesIndex();
    const namespace = index.namespace(SERVICES_NAMESPACE);
    await namespace.deleteAll();
    console.log('All service data deleted');
  } catch (error) {
    console.error('Error deleting services:', error);
    throw error;
  }
}