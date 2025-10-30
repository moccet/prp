import OpenAI from 'openai';
import { getChatbotIndex, CHATBOT_NAMESPACE } from './chatbot-config';
import { chatbotDocuments, additionalFAQs } from './chatbot-data';

// Generate embedding for text
async function generateEmbedding(text: string): Promise<number[]> {
  // Create OpenAI client when needed with current env
  const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY!,
  });
  
  const response = await openai.embeddings.create({
    model: 'text-embedding-ada-002',
    input: text,
  });
  return response.data[0].embedding;
}

// Prepare text for embedding from document
function prepareDocumentText(doc: typeof chatbotDocuments[0]): string {
  const parts = [
    doc.title,
    doc.content,
    `Category: ${doc.category}`,
    `Keywords: ${doc.keywords.join(', ')}`
  ];
  
  return parts.join('\n\n');
}

// Ingest chatbot data into Pinecone
export async function ingestChatbotData() {
  try {
    console.log('Starting chatbot data ingestion...');
    console.log(`Using namespace: ${CHATBOT_NAMESPACE} (separate from AI Doctor)`);
    
    const index = await getChatbotIndex();
    const namespace = index.namespace(CHATBOT_NAMESPACE);

    // Process main documents
    const documentVectors = [];
    for (const doc of chatbotDocuments) {
      const text = prepareDocumentText(doc);
      const embedding = await generateEmbedding(text);
      
      const metadata: Record<string, any> = {
        type: 'document',
        category: doc.category,
        title: doc.title,
        content: doc.content,
        keywords: doc.keywords.join(', '),
        text: text, // Store full text for retrieval
      };
      
      documentVectors.push({
        id: doc.id,
        values: embedding,
        metadata: metadata,
      });
      
      console.log(`Processed document: ${doc.title}`);
    }

    // Process additional FAQs
    const faqVectors = [];
    for (let i = 0; i < additionalFAQs.length; i++) {
      const faq = additionalFAQs[i];
      const text = `Question: ${faq.question}\n\nAnswer: ${faq.answer}`;
      const embedding = await generateEmbedding(text);
      
      const metadata: Record<string, any> = {
        type: 'faq',
        question: faq.question,
        answer: faq.answer,
        text: text,
      };
      
      faqVectors.push({
        id: `chatbot-faq-${i}`,
        values: embedding,
        metadata: metadata,
      });
      
      console.log(`Processed FAQ: ${faq.question.substring(0, 50)}...`);
    }

    // Combine all vectors
    const allVectors = [...documentVectors, ...faqVectors];
    
    // Upsert to Pinecone in batches
    const batchSize = 50;
    for (let i = 0; i < allVectors.length; i += batchSize) {
      const batch = allVectors.slice(i, i + batchSize);
      await namespace.upsert(batch);
      console.log(`Uploaded batch ${Math.floor(i / batchSize) + 1}/${Math.ceil(allVectors.length / batchSize)}`);
    }

    console.log(`\n✅ Chatbot data ingestion complete!`);
    console.log(`📊 Total documents ingested: ${allVectors.length}`);
    console.log(`📁 Namespace used: ${CHATBOT_NAMESPACE}`);
    console.log(`ℹ️  This is separate from the AI Doctor data which uses the 'production' namespace`);
    
    return { 
      success: true, 
      count: allVectors.length,
      namespace: CHATBOT_NAMESPACE 
    };
  } catch (error) {
    console.error('Error during chatbot data ingestion:', error);
    throw error;
  }
}

// Function to clear chatbot namespace (use with caution!)
export async function clearChatbotNamespace() {
  try {
    console.log(`⚠️  Clearing namespace: ${CHATBOT_NAMESPACE}`);
    const index = await getChatbotIndex();
    const namespace = index.namespace(CHATBOT_NAMESPACE);
    
    // Delete all vectors in the namespace
    await namespace.deleteAll();
    
    console.log(`✅ Namespace ${CHATBOT_NAMESPACE} cleared`);
    return { success: true };
  } catch (error) {
    console.error('Error clearing namespace:', error);
    throw error;
  }
}