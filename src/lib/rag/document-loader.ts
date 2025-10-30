import { Document } from './types';
import { servicesData } from '@/data/servicesData';
import { medicalConditions, symptoms, wellnessTips, medicalInfo } from '@/data/medicalKnowledgeData';
import { MedicalKnowledgeLoader } from './medical-knowledge-loader';

interface DocumentSection {
  id: string;
  content: string;
  metadata: {
    type: string;
    title: string;
    category?: string;
    subcategory?: string;
    tags?: string[];
    price?: string;
    duration?: string;
    priority?: number;
    lastUpdated?: Date;
    source?: string;
    relatedDocIds?: string[];
  };
}

export class DocumentLoader {
  private static readonly CHUNK_SIZE = 1000; // Characters per chunk for large documents
  private static readonly OVERLAP_SIZE = 200; // Overlap between chunks

  static async loadWellnessDocuments(): Promise<Document[]> {
    const documents: Document[] = [];

    try {
      // 1. Load service data with enhanced metadata
      documents.push(...this.loadServicesWithEnhancedMetadata());

      // 2. Load comprehensive Q&A knowledge base
      documents.push(...this.loadComprehensiveQA());

      // 3. Load FAQ documents with categorization
      documents.push(...this.loadCategorizedFAQs());

      // 4. Load medical knowledge using the dedicated loader
      const conditionDocs = MedicalKnowledgeLoader.loadConditions(medicalConditions);
      const symptomDocs = MedicalKnowledgeLoader.loadSymptoms(symptoms);
      const wellnessTipDocs = MedicalKnowledgeLoader.loadWellnessTips(wellnessTips);
      const medicalInfoDocs = MedicalKnowledgeLoader.loadMedicalInfo(medicalInfo);

      documents.push(...conditionDocs, ...symptomDocs, ...wellnessTipDocs, ...medicalInfoDocs);

      // 5. Load treatment protocols
      documents.push(...this.loadTreatmentProtocols());

      // 6. Load pricing and membership information
      documents.push(...this.loadPricingAndMembership());

      // 7. Load appointment and policy information
      documents.push(...this.loadPoliciesAndProcedures());

      // 8. Load location and contact information
      documents.push(...this.loadLocationAndContact());

      // 9. Load emergency procedures and safety protocols
      documents.push(...this.loadEmergencyAndSafety());

      // 10. Add comprehensive health guidance documents
      documents.push(...this.loadHealthGuidance());

      // 11. Load testimonials and success stories (if available)
      documents.push(...this.loadTestimonialsAndCaseStudies());

      // 12. Add cross-references and related document links
      const enhancedDocuments = this.addCrossReferences(documents);

      // Validate and add disclaimers to medical content
      const validatedDocuments = MedicalKnowledgeLoader.validateContent(enhancedDocuments);
      const finalDocuments = MedicalKnowledgeLoader.addDisclaimers(validatedDocuments);

      // Add document indexing for better search
      return this.indexDocuments(finalDocuments);

    } catch (error) {
      console.error('Error loading wellness documents:', error);
      return documents; // Return what we have so far
    }
  }

  private static loadServicesWithEnhancedMetadata(): Document[] {
    const documents: Document[] = [];

    for (const [serviceKey, service] of Object.entries(servicesData)) {
      // Service-level document with rich metadata
      documents.push({
        id: `service_${serviceKey}`,
        content: `${service.title}: ${service.subtitle}. This service includes various treatment options designed to address specific health concerns and optimize wellness.`,
        metadata: {
          type: 'service',
          title: service.title,
          category: serviceKey,
          tags: this.extractServiceTags(service),
          priority: this.getServicePriority(serviceKey),
          lastUpdated: new Date(),
        }
      });

      // Option-level documents with detailed information
      for (const option of service.options) {
        const optionContent = this.buildOptionContent(option, service.title);
        documents.push({
          id: `option_${option.code}`,
          content: optionContent,
          metadata: {
            type: 'treatment',
            title: option.name,
            category: serviceKey,
            subcategory: service.title,
            price: option.price,
            duration: option.duration,
            tags: [...(option.tag ? [option.tag] : []), ...this.extractOptionTags(option)],
            relatedDocIds: [`service_${serviceKey}`],
          }
        });
      }
    }

    return documents;
  }

  private static loadComprehensiveQA(): Document[] {
    const documents: Document[] = [];
    
    // Based on the comprehensive Q&A document provided, create structured Q&A entries
    const qaCategories = [
      'treatments_services',
      'medical_consultations',
      'medical_records',
      'pricing_payment',
      'prescription_products',
      'appointments_scheduling',
      'policies_cancellations',
      'pre_post_treatment',
      'location_facilities',
      'safety_standards',
      'memberships_loyalty',
      'corporate_wellness',
      'specific_conditions',
      'technology_innovation',
      'personal_wellness',
      'advanced_protocols',
      'aesthetic_concerns',
      'convenience_lifestyle',
      'results_expectations',
      'getting_started'
    ];

    // This would ideally load from a structured Q&A data file
    // For now, showing the structure:
    const sampleQAs = [
      {
        id: 'qa_treatments_001',
        question: 'What medical treatments do you offer?',
        answer: 'We provide advanced, doctor-led treatments including IV therapy, PRP hair restoration, fatigue recovery protocols, and hormone optimisation—all grounded in clinical science and delivered with exceptional care.',
        category: 'treatments_services',
        tags: ['iv-therapy', 'prp', 'fatigue', 'hormones', 'overview']
      },
      // Add more Q&As based on the comprehensive document
    ];

    for (const qa of sampleQAs) {
      documents.push({
        id: qa.id,
        content: `Question: ${qa.question}\nAnswer: ${qa.answer}`,
        metadata: {
          type: 'qa',
          title: qa.question,
          category: qa.category,
          tags: qa.tags,
        }
      });
    }

    return documents;
  }

  private static loadCategorizedFAQs(): Document[] {
    const documents: Document[] = [];
    
    const faqCategories = {
      general: [
        {
          q: "What is IV therapy?",
          a: "IV therapy delivers vitamins, minerals, and nutrients directly into your bloodstream for immediate absorption. It bypasses the digestive system for 100% bioavailability.",
          tags: ['iv-therapy', 'treatment', 'basics']
        },
        {
          q: "Do you offer consultations?",
          a: "Yes, we offer free 30-minute consultations to discuss your health goals and create a personalized treatment plan.",
          tags: ['consultation', 'appointment', 'free']
        }
      ],
      treatments: [
        {
          q: "How do blood tests work?",
          a: "Our comprehensive blood tests analyze biomarkers to assess your health. Results are reviewed by doctors who provide personalized recommendations.",
          tags: ['blood-test', 'diagnostics', 'biomarkers']
        },
        {
          q: "What is PRP treatment?",
          a: "PRP (Platelet-Rich Plasma) uses your own blood's growth factors to stimulate healing and regeneration for hair restoration and skin rejuvenation.",
          tags: ['prp', 'hair-restoration', 'regenerative']
        }
      ],
      weight_loss: [
        {
          q: "How does weight loss treatment work?",
          a: "Our medical weight loss programs combine prescription medications like Ozempic/Wegovy with nutritional guidance and regular monitoring.",
          tags: ['weight-loss', 'ozempic', 'wegovy', 'glp-1']
        }
      ]
    };

    Object.entries(faqCategories).forEach(([category, faqs]) => {
      faqs.forEach((faq, index) => {
        documents.push({
          id: `faq_${category}_${index}`,
          content: `Question: ${faq.q}\nAnswer: ${faq.a}`,
          metadata: {
            type: 'faq',
            title: faq.q,
            category: category,
            tags: faq.tags,
            priority: 1,
          }
        });
      });
    });

    return documents;
  }

  private static loadTreatmentProtocols(): Document[] {
    const protocols = [
      {
        id: 'protocol_iv_therapy',
        title: 'IV Therapy Protocol',
        content: 'IV therapy protocols are customized based on individual needs. Common protocols include: NAD+ for cellular regeneration (4-hour infusion), Myers Cocktail for general wellness (45 minutes), High-dose Vitamin C for immunity (1-2 hours). Each protocol is precisely calibrated by our doctors based on your biomarkers and health goals.',
        category: 'treatment_protocol',
        tags: ['iv-therapy', 'protocols', 'nad+', 'myers-cocktail', 'vitamin-c']
      },
      {
        id: 'protocol_prp_hair',
        title: 'PRP Hair Restoration Protocol',
        content: 'PRP hair restoration involves: Initial consultation and scalp assessment, blood draw (30-60ml), centrifugation to concentrate platelets 5-7x, scalp preparation with numbing, micro-injections across affected areas. Treatment frequency: 3-4 sessions initially, then maintenance every 6-12 months.',
        category: 'treatment_protocol',
        tags: ['prp', 'hair-restoration', 'protocol', 'regenerative']
      }
    ];

    return protocols.map(protocol => ({
      id: protocol.id,
      content: protocol.content,
      metadata: {
        type: 'protocol',
        title: protocol.title,
        category: protocol.category,
        tags: protocol.tags,
      }
    }));
  }

  private static loadPricingAndMembership(): Document[] {
    return [
      {
        id: 'pricing_overview',
        content: 'Treatment pricing: IV therapy £250-£750, PRP hair restoration £450 per session, Consultations £200 initial/£150 follow-up, Complete Transformation membership £500 monthly. All prices include treatment, products, and aftercare with full transparency.',
        metadata: {
          type: 'pricing',
          title: 'Pricing Overview',
          category: 'pricing',
          tags: ['pricing', 'costs', 'fees'],
          priority: 2,
        }
      },
      {
        id: 'membership_complete_transformation',
        content: 'Complete Transformation membership (£500/month) includes: Comprehensive diagnostics, monthly IV therapy, quarterly hormone panels, prescription support, priority booking, dedicated coordinator access, exclusive member events, and birthday benefits. Designed for sustained optimization with no long-term contracts.',
        metadata: {
          type: 'membership',
          title: 'Complete Transformation Membership',
          category: 'membership',
          tags: ['membership', 'complete-transformation', 'benefits'],
          priority: 1,
        }
      }
    ];
  }

  private static loadPoliciesAndProcedures(): Document[] {
    return [
      {
        id: 'policy_cancellation',
        content: 'Cancellation policy: 48 hours notice - no charge, 24-48 hours - £80 fee, Under 24 hours - full charge. True emergencies understood with documentation. Complete Transformation members may gift appointments within their plan.',
        metadata: {
          type: 'policy',
          title: 'Cancellation Policy',
          category: 'policies',
          tags: ['cancellation', 'policy', 'appointments'],
        }
      },
      {
        id: 'policy_booking',
        content: 'Booking: Call 07799 828614, WhatsApp, or email team@thewellnesslondon.com. Book up to 12 weeks ahead (6 months for Complete Transformation members). Same-day appointments often available for IV therapy.',
        metadata: {
          type: 'policy',
          title: 'Booking Policy',
          category: 'policies',
          tags: ['booking', 'appointments', 'contact'],
        }
      }
    ];
  }

  private static loadLocationAndContact(): Document[] {
    return [
      {
        id: 'location_info',
        content: 'The Wellness London is located at 10 Portman Square, Marylebone, W1H 6AZ. A tranquil enclave moments from Oxford Street. Bond Street and Baker Street stations each 5 minutes walk. Metered street parking available on Portman Square.',
        metadata: {
          type: 'location',
          title: 'Clinic Location',
          category: 'contact',
          tags: ['location', 'address', 'directions', 'parking'],
          priority: 3,
        }
      },
      {
        id: 'contact_info',
        content: 'Contact The Wellness London: Phone: 07799 828614, Email: team@thewellnesslondon.com, Hours: Monday-Friday 8am-7pm, Saturday 9am-5pm. WhatsApp available for quick queries.',
        metadata: {
          type: 'contact',
          title: 'Contact Information',
          category: 'contact',
          tags: ['contact', 'phone', 'email', 'hours'],
          priority: 3,
        }
      }
    ];
  }

  private static loadEmergencyAndSafety(): Document[] {
    return [
      {
        id: 'emergency_protocol',
        content: 'Emergency protocol: Medical team on-site during all treatments, emergency medications available (adrenaline, steroids, cardiac medications), direct hospital liaison if needed, protocols rehearsed quarterly. Call 07799 828614 immediately for any post-treatment concerns.',
        metadata: {
          type: 'safety',
          title: 'Emergency Protocols',
          category: 'safety',
          tags: ['emergency', 'safety', 'protocols'],
          priority: 1,
        }
      },
      {
        id: 'safety_standards',
        content: 'Safety standards: All doctors GMC registered, hospital-grade sterilization, single-use equipment where appropriate, continuous monitoring during treatments, CQC compliant, comprehensive insurance coverage.',
        metadata: {
          type: 'safety',
          title: 'Safety Standards',
          category: 'safety',
          tags: ['safety', 'standards', 'gmc', 'cqc'],
          priority: 1,
        }
      }
    ];
  }

  private static loadHealthGuidance(): Document[] {
    const healthGuidance = [
      {
        id: 'guidance_emergency',
        title: 'When to Seek Emergency Care',
        content: 'Seek immediate emergency care for: Chest pain or pressure, difficulty breathing, severe allergic reactions, signs of stroke (FAST - Face drooping, Arm weakness, Speech difficulty, Time to call 911), severe bleeding, loss of consciousness, severe burns, head injuries with confusion, suspected poisoning, severe abdominal pain, or suicidal thoughts. When in doubt, err on the side of caution and seek help.',
        category: 'Emergency Care',
        tags: ['emergency', '999', 'urgent-care', 'safety']
      },
      {
        id: 'guidance_prevention',
        title: 'Preventive Health Measures',
        content: 'Prevention is the best medicine. Key preventive measures include: Annual physical exams, age-appropriate screenings (mammograms, colonoscopy, prostate exams), regular blood work, dental cleanings twice yearly, eye exams, maintaining healthy weight, exercising 150 minutes weekly, eating balanced diet, not smoking, limiting alcohol, managing stress, getting adequate sleep, and staying up-to-date with vaccinations.',
        category: 'Prevention',
        tags: ['prevention', 'screening', 'wellness', 'health-maintenance']
      },
      {
        id: 'guidance_lifestyle',
        title: 'Healthy Lifestyle Fundamentals',
        content: 'A healthy lifestyle consists of: Balanced nutrition with whole foods, regular physical activity, 7-9 hours quality sleep, stress management techniques, strong social connections, avoiding tobacco, moderate alcohol consumption, regular health check-ups, mental health care, continuous learning, and purposeful living. Small, consistent changes lead to significant long-term health improvements.',
        category: 'Lifestyle',
        tags: ['lifestyle', 'wellness', 'healthy-living', 'habits']
      },
      {
        id: 'guidance_when_to_visit',
        title: 'When to Visit The Wellness London',
        content: 'Consider visiting us when: Experiencing persistent fatigue despite adequate sleep, dealing with hormonal imbalances, seeking preventive health optimization, wanting to boost immunity, recovering from illness or surgery, preparing for major life events, experiencing hair loss, interested in anti-aging protocols, needing IV therapy for hydration or nutrients, or simply wanting to operate at peak performance.',
        category: 'When to Visit',
        tags: ['when-to-visit', 'symptoms', 'optimization', 'prevention']
      }
    ];

    return healthGuidance.map(guidance => ({
      id: guidance.id,
      content: `${guidance.title}: ${guidance.content}`,
      metadata: {
        type: 'health_guidance',
        title: guidance.title,
        category: guidance.category,
        tags: guidance.tags,
        priority: 2,
      }
    }));
  }

  private static loadTestimonialsAndCaseStudies(): Document[] {
    // This would ideally load from a testimonials data source
    return [
      {
        id: 'testimonial_executive_energy',
        content: 'Case Study: Executive Energy Recovery - 45-year-old CEO presenting with chronic fatigue. Comprehensive testing revealed subclinical hypothyroidism, vitamin D deficiency, and elevated cortisol. Treatment: thyroid optimization, targeted IV therapy, stress management protocol. Result: 80% improvement in energy within 6 weeks.',
        metadata: {
          type: 'case_study',
          title: 'Executive Energy Recovery',
          category: 'success_stories',
          tags: ['fatigue', 'executive-health', 'thyroid', 'success'],
        }
      }
    ];
  }

  // Helper methods

  private static buildOptionContent(option: any, serviceTitle: string): string {
    let content = `${option.name}: ${option.desc}. `;
    content += `Price: ${option.price}. Duration: ${option.duration}. `;
    
    if (option.tag) {
      content += `Special feature: ${option.tag}. `;
    }
    
    content += `This treatment is part of our ${serviceTitle} service offerings.`;
    
    // Add treatment-specific details based on the option code
    const treatmentDetails = this.getTreatmentDetails(option.code);
    if (treatmentDetails) {
      content += ` ${treatmentDetails}`;
    }
    
    return content;
  }

  private static getTreatmentDetails(code: string): string | null {
    const details: { [key: string]: string } = {
      'nad-plus': 'NAD+ therapy supports cellular energy production, DNA repair, and anti-aging processes through a 4-hour intravenous infusion.',
      'myers-cocktail': 'The Myers Cocktail combines essential vitamins and minerals for overall wellness, energy, and immune support.',
      'prp-hair': 'PRP hair restoration uses concentrated growth factors from your own blood to stimulate dormant follicles and strengthen existing hair.',
      // Add more treatment-specific details
    };
    
    return details[code] || null;
  }

  private static extractServiceTags(service: any): string[] {
    const tags: string[] = [];
    
    // Extract tags based on service title and options
    if (service.title.toLowerCase().includes('iv')) tags.push('iv-therapy');
    if (service.title.toLowerCase().includes('hair')) tags.push('hair-restoration');
    if (service.title.toLowerCase().includes('weight')) tags.push('weight-management');
    if (service.title.toLowerCase().includes('health')) tags.push('health-screening');
    
    // Add tags from all options
    service.options.forEach((option: any) => {
      if (option.tag && !tags.includes(option.tag.toLowerCase())) {
        tags.push(option.tag.toLowerCase());
      }
    });
    
    return tags;
  }

  private static extractOptionTags(option: any): string[] {
    const tags: string[] = [];
    
    // Extract tags from option name and description
    const text = `${option.name} ${option.desc}`.toLowerCase();
    
    // Common treatment tags
    if (text.includes('vitamin')) tags.push('vitamins');
    if (text.includes('energy')) tags.push('energy');
    if (text.includes('immune')) tags.push('immunity');
    if (text.includes('recovery')) tags.push('recovery');
    if (text.includes('anti-aging') || text.includes('antiaging')) tags.push('anti-aging');
    if (text.includes('hydration')) tags.push('hydration');
    if (text.includes('detox')) tags.push('detox');
    if (text.includes('hormone')) tags.push('hormones');
    
    return tags;
  }

  private static getServicePriority(serviceKey: string): number {
    const priorities: { [key: string]: number } = {
      'iv-therapy': 1,
      'blood-tests': 1,
      'treatments': 1,
      'weight-loss': 2,
      'membership': 2,
      'other': 3
    };
    
    return priorities[serviceKey] || 3;
  }

  private static addCrossReferences(documents: Document[]): Document[] {
    // Create a map of related documents
    const docMap = new Map<string, Document>();
    documents.forEach(doc => docMap.set(doc.id, doc));
    
    // Add cross-references based on shared tags and categories
    documents.forEach(doc => {
      const relatedDocs: string[] = [];
      
      documents.forEach(otherDoc => {
        if (doc.id !== otherDoc.id) {
          // Check for shared tags
          const sharedTags = doc.metadata.tags?.filter(tag => 
            otherDoc.metadata.tags?.includes(tag)
          );
          
          // Check for related categories
          const relatedCategory = doc.metadata.category === otherDoc.metadata.category ||
            doc.metadata.subcategory === otherDoc.metadata.category;
          
          if ((sharedTags && sharedTags.length > 0) || relatedCategory) {
            relatedDocs.push(otherDoc.id);
          }
        }
      });
      
      // Add top 5 most related documents
      if (relatedDocs.length > 0) {
        doc.metadata.relatedDocIds = [
          ...(doc.metadata.relatedDocIds || []),
          ...relatedDocs.slice(0, 5)
        ];
      }
    });
    
    return documents;
  }

  private static indexDocuments(documents: Document[]): Document[] {
    // Add search keywords and indexing information
    return documents.map((doc, index) => ({
      ...doc,
      metadata: {
        ...doc.metadata,
        searchKeywords: this.extractKeywords(doc.content),
        documentIndex: index,
        totalDocuments: documents.length,
      }
    }));
  }

  private static extractKeywords(content: string): string[] {
    // Simple keyword extraction - in production, use more sophisticated NLP
    const stopWords = new Set(['the', 'is', 'at', 'which', 'on', 'and', 'a', 'an', 'as', 'are', 'for', 'in', 'of', 'to', 'with']);
    
    const words = content.toLowerCase()
      .replace(/[^\w\s]/g, ' ')
      .split(/\s+/)
      .filter(word => word.length > 3 && !stopWords.has(word));
    
    // Count word frequency
    const wordFreq = new Map<string, number>();
    words.forEach(word => {
      wordFreq.set(word, (wordFreq.get(word) || 0) + 1);
    });
    
    // Return top keywords by frequency
    return Array.from(wordFreq.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([word]) => word);
  }

  // Chunking method for large documents
  private static chunkDocument(content: string, docId: string, metadata: any): Document[] {
    const chunks: Document[] = [];
    const sentences = content.match(/[^.!?]+[.!?]+/g) || [content];
    
    let currentChunk = '';
    let chunkIndex = 0;
    
    sentences.forEach((sentence, index) => {
      if (currentChunk.length + sentence.length > this.CHUNK_SIZE && currentChunk.length > 0) {
        // Create chunk with overlap
        const overlapStart = Math.max(0, currentChunk.length - this.OVERLAP_SIZE);
        const overlap = currentChunk.substring(overlapStart);
        
        chunks.push({
          id: `${docId}_chunk_${chunkIndex}`,
          content: currentChunk,
          metadata: {
            ...metadata,
            chunkIndex,
            totalChunks: -1, // Will be updated after all chunks are created
            isChunked: true,
            parentDocId: docId,
          }
        });
        
        currentChunk = overlap + sentence;
        chunkIndex++;
      } else {
        currentChunk += sentence + ' ';
      }
    });
    
    // Add the last chunk
    if (currentChunk.trim()) {
      chunks.push({
        id: `${docId}_chunk_${chunkIndex}`,
        content: currentChunk,
        metadata: {
          ...metadata,
          chunkIndex,
          totalChunks: chunks.length + 1,
          isChunked: true,
          parentDocId: docId,
        }
      });
    }
    
    // Update total chunks count
    chunks.forEach(chunk => {
      chunk.metadata.totalChunks = chunks.length;
    });
    
    return chunks;
  }

  // Method to load from external JSON files
  static async loadFromJSON(filePath: string): Promise<Document[]> {
    try {
      const fs = await import('fs/promises');
      const content = await fs.readFile(filePath, 'utf-8');
      const rawDocuments = JSON.parse(content);
      
      // Process and validate the documents
      return rawDocuments.map((doc: any) => ({
        id: doc.id || `doc_${Date.now()}_${Math.random()}`,
        content: doc.content,
        metadata: {
          ...doc.metadata,
          loadedFrom: filePath,
          loadedAt: new Date(),
        }
      }));
    } catch (error) {
      console.error(`Error loading documents from ${filePath}:`, error);
      return [];
    }
  }

  // Method to load from multiple sources
  static async loadFromMultipleSources(sources: string[]): Promise<Document[]> {
    const allDocuments: Document[] = [];
    
    for (const source of sources) {
      const docs = await this.loadFromJSON(source);
      allDocuments.push(...docs);
    }
    
    return allDocuments;
  }

  // Export documents for debugging or analysis
  static async exportDocuments(documents: Document[], outputPath: string): Promise<void> {
    try {
      const fs = await import('fs/promises');
      await fs.writeFile(
        outputPath,
        JSON.stringify(documents, null, 2),
        'utf-8'
      );
      console.log(`Exported ${documents.length} documents to ${outputPath}`);
    } catch (error) {
      console.error('Error exporting documents:', error);
    }
  }
}