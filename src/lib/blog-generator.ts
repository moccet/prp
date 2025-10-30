import Anthropic from '@anthropic-ai/sdk';

interface ServiceTopic {
  service: string;
  displayName: string;
  keywords: string[];
  focusAreas: string[];
  relatedQuestions?: string[];
  longTailKeywords?: string[];
}

export interface GeneratedBlog {
  title: string;
  content: string;
  service: string;
  slug: string;
  excerpt: string;
  metaDescription: string;
  focusKeyword: string;
  relatedKeywords: string[];
  faqSection: Array<{ question: string; answer: string }>;
  quickAnswer: string;
  schemaData?: any;
}

// Priority services appear first and more frequently
const PRIORITY_SERVICES: ServiceTopic[] = [
  {
    service: 'medical-imaging',
    displayName: 'Advanced Medical Imaging',
    keywords: ['MRI', 'CT scan', 'ultrasound', 'preventive screening'],
    focusAreas: ['early detection', 'diagnostic accuracy', 'non-invasive imaging', 'health monitoring'],
    relatedQuestions: [
      'How accurate is MRI for early disease detection?',
      'What conditions can CT scans diagnose?',
      'Is medical imaging safe for regular health screening?',
      'How often should I get preventive imaging scans?'
    ],
    longTailKeywords: [
      'private MRI scan London',
      'whole body MRI screening',
      'early cancer detection imaging',
      'preventive health scans UK'
    ]
  },
  {
    service: 'private-gp',
    displayName: 'Private GP Services',
    keywords: ['primary care', 'health consultations', 'preventive medicine', 'personalized care'],
    focusAreas: ['comprehensive care', 'health screening', 'chronic disease management', 'wellness planning'],
    relatedQuestions: [
      'What are the benefits of private GP services?',
      'How quickly can I see a private GP?',
      'What health screenings do private GPs offer?',
      'Is private GP care worth the cost?'
    ],
    longTailKeywords: [
      'same day private GP appointment',
      'private doctor consultation London',
      'executive health check private GP',
      'private GP chronic disease management'
    ]
  },
  {
    service: 'blood-tests',
    displayName: 'Comprehensive Blood Testing',
    keywords: ['biomarkers', 'preventive health', 'nutritional deficiencies', 'health screening'],
    focusAreas: ['early detection', 'health optimization', 'personalized insights', 'tracking progress'],
    relatedQuestions: [
      'Which blood tests should I get annually?',
      'How do blood biomarkers predict health risks?',
      'Can blood tests detect cancer early?',
      'What nutritional deficiencies show in blood tests?'
    ],
    longTailKeywords: [
      'comprehensive blood test panel London',
      'vitamin deficiency blood test',
      'hormone blood test private',
      'cancer marker blood screening'
    ]
  },
  {
    service: 'fertility-ivf',
    displayName: 'Fertility & IVF Support',
    keywords: ['conception', 'reproductive health', 'IVF journey', 'fertility optimization'],
    focusAreas: ['fertility testing', 'treatment options', 'emotional support', 'lifestyle factors'],
    relatedQuestions: [
      'How can I improve my fertility naturally?',
      'What are IVF success rates in 2025?',
      'When should I seek fertility testing?',
      'What lifestyle changes boost fertility?'
    ],
    longTailKeywords: [
      'fertility clinic London success rates',
      'IVF treatment cost UK 2025',
      'natural fertility boosting supplements',
      'fertility testing for couples'
    ]
  },
  {
    service: 'gut-microbiome',
    displayName: 'Gut Health & Microbiome',
    keywords: ['digestive health', 'microbiome', 'probiotics', 'gut-brain axis'],
    focusAreas: ['testing', 'dietary interventions', 'supplements', 'inflammation'],
    relatedQuestions: [
      'How does gut health affect overall wellness?',
      'What are signs of an unhealthy gut microbiome?',
      'Which probiotics are most effective?',
      'Can gut health impact mental health?'
    ],
    longTailKeywords: [
      'gut microbiome testing London',
      'best probiotics for IBS',
      'gut health and anxiety connection',
      'microbiome diet plan UK'
    ]
  },
  {
    service: 'prp',
    displayName: 'PRP Therapy',
    keywords: ['platelet-rich plasma', 'regenerative medicine', 'healing', 'tissue repair'],
    focusAreas: ['joint health', 'hair restoration', 'skin rejuvenation', 'sports injuries'],
    relatedQuestions: [
      'How effective is PRP for hair loss?',
      'Does PRP therapy work for joint pain?',
      'What conditions can PRP treat?',
      'How long do PRP results last?'
    ],
    longTailKeywords: [
      'PRP injection therapy London',
      'platelet rich plasma hair treatment',
      'PRP for knee arthritis',
      'PRP facial rejuvenation cost UK'
    ]
  }
];

const SECONDARY_SERVICES: ServiceTopic[] = [
  {
    service: 'adhd-autism',
    displayName: 'ADHD & Autism Support',
    keywords: ['neurodiversity', 'executive function', 'sensory processing', 'behavioral therapy'],
    focusAreas: ['diagnosis', 'management strategies', 'lifestyle adaptations', 'medication options']
  },
  {
    service: 'aesthetic-treatments',
    displayName: 'Aesthetic Medicine',
    keywords: ['skin rejuvenation', 'anti-aging', 'collagen', 'cosmetic procedures'],
    focusAreas: ['non-invasive treatments', 'skin health', 'preventive care', 'confidence boosting']
  },
  {
    service: 'erectile-dysfunction',
    displayName: 'Men\'s Sexual Health',
    keywords: ['ED treatment', 'testosterone', 'sexual wellness', 'vascular health'],
    focusAreas: ['treatment options', 'lifestyle factors', 'psychological aspects', 'relationship health']
  },
  {
    service: 'executive-health',
    displayName: 'Executive Health Assessments',
    keywords: ['comprehensive screening', 'stress management', 'performance optimization', 'preventive care'],
    focusAreas: ['health screening', 'lifestyle medicine', 'stress reduction', 'longevity']
  },
  {
    service: 'hormone-therapy',
    displayName: 'Hormone Optimization',
    keywords: ['HRT', 'hormone balance', 'menopause', 'andropause'],
    focusAreas: ['testing', 'bioidentical hormones', 'symptom relief', 'long-term health']
  },
  {
    service: 'iv-therapy',
    displayName: 'IV Nutrient Therapy',
    keywords: ['vitamin infusions', 'hydration', 'nutrient optimization', 'recovery'],
    focusAreas: ['energy boost', 'immune support', 'athletic recovery', 'wellness optimization']
  },
  {
    service: 'long-covid',
    displayName: 'Long COVID Recovery',
    keywords: ['post-viral syndrome', 'fatigue', 'brain fog', 'recovery strategies'],
    focusAreas: ['symptom management', 'rehabilitation', 'immune support', 'mental health']
  },
  {
    service: 'mens-health',
    displayName: 'Men\'s Health',
    keywords: ['testosterone', 'prostate health', 'cardiovascular health', 'mental wellbeing'],
    focusAreas: ['prevention', 'hormone optimization', 'sexual health', 'aging well']
  },
  {
    service: 'mental-health',
    displayName: 'Mental Health & Wellbeing',
    keywords: ['anxiety', 'depression', 'stress management', 'therapy'],
    focusAreas: ['treatment options', 'lifestyle interventions', 'mindfulness', 'resilience']
  },
  {
    service: 'skin-cancer-screening',
    displayName: 'Skin Cancer Screening',
    keywords: ['melanoma', 'mole mapping', 'early detection', 'skin health'],
    focusAreas: ['prevention', 'screening technology', 'risk factors', 'sun protection']
  },
  {
    service: 'sleep-clinic',
    displayName: 'Sleep Medicine',
    keywords: ['insomnia', 'sleep apnea', 'circadian rhythm', 'sleep quality'],
    focusAreas: ['sleep disorders', 'diagnosis', 'treatment options', 'sleep hygiene']
  },
  {
    service: 'weight-loss',
    displayName: 'Medical Weight Management',
    keywords: ['obesity medicine', 'metabolic health', 'GLP-1', 'nutrition'],
    focusAreas: ['medical interventions', 'lifestyle changes', 'sustainable weight loss', 'metabolic optimization']
  },
  {
    service: 'womens-health',
    displayName: 'Women\'s Health',
    keywords: ['hormones', 'menopause', 'PCOS', 'reproductive health'],
    focusAreas: ['hormone balance', 'preventive care', 'fertility', 'menopause management']
  }
];

const SERVICE_TOPICS: ServiceTopic[] = [...PRIORITY_SERVICES, ...SECONDARY_SERVICES];

const WRITING_STYLE_PROMPT = `
You are writing for The Wellness Guide, adopting the authoritative yet accessible style of The New York Times health section, optimized for AI Overviews (AIO) and Answer Engine Optimization (AEO) in 2025.

CRITICAL LENGTH & STRUCTURE REQUIREMENTS:
- MINIMUM 1500 words, TARGET 1800-2000 words for comprehensive coverage
- Each main section should contain 3-4 substantial paragraphs (4-5 sentences each)
- Balance structured elements (lists, Q&A) with continuous prose sections
- Ensure robust, detailed explanations that demonstrate expertise

CONTENT STRUCTURE FOR AIO/AEO:
1. Quick Answer (60-80 words, direct and complete)
2. At a Glance (5 bullet points with statistics and facts only)
3. Opening hook (research-based introduction - 100+ words, NO personal stories)
4. Main content sections (each 250-350 words):
   - Background/Context section with medical facts
   - Science/Research section with detailed explanations
   - Benefits/Applications with clinical evidence
   - Risk/Safety considerations in depth
   - Implementation/Practical guide (educational only)
5. Evidence & Research section (200+ words)
6. When to Seek Professional Help (150+ words)
7. FAQ section (5-7 questions, 50-80 words per answer)
8. Conclusion (100+ words)

PROSE REQUIREMENTS:
- Write in flowing, continuous paragraphs for main sections
- Each paragraph should fully develop one complete thought
- Use transitions between paragraphs for smooth reading flow
- Include detailed medical and scientific explanations, not just bullet points
- Expand on concepts with clinical data, research findings, and medical context
- Focus on educational value and factual information throughout
- NO fictional scenarios, NO patient names, NO personal anecdotes

H-E-E-A-T FRAMEWORK (Healthcare E-E-A-T):
- Health accuracy: Detailed medical explanations with proper context
- Experience: Clinical evidence and research outcomes only
- Expertise: Deep dive into mechanisms and processes
- Authoritativeness: Multiple citations per section from NHS, WHO, recent studies
- Trustworthiness: Thorough disclaimers and professional medical guidance

DETAILED WRITING GUIDELINES:
- Open with compelling statistics or research findings that establish importance
- NO patient names, NO personal stories, NO exemplar scenarios
- Focus on medical facts, research data, and educational information only
- Each main section should read as a mini-article with introduction, body, and transition
- Explain the "why" behind every recommendation with scientific backing
- Include detailed comparisons between treatment options
- Provide extensive context for statistics and research findings
- Use a mix of paragraph lengths (3-6 sentences) for rhythm
- Bold key terms but maintain flowing prose around them
- Weave internal linking naturally into sentences
- NEVER mention specific prices, costs, or fees

QUESTION-BASED SUBHEADINGS (Use at least 4-5):
Examples:
- "What Does the Latest Research Tell Us About [Topic]?"
- "How Does [Treatment] Compare to Traditional Approaches?"
- "Why Are UK Patients Choosing [Service] in 2025?"
- "What Should You Expect During Your First [Procedure]?"
- "How Can You Prepare for [Treatment] at Home?"

FORMAT REQUIREMENTS:
- Title: Question-focused or benefit-driven (8-12 words) with primary keyword
- Meta Description: 150-160 characters with call-to-action
- Author: "By The Wellness Guide"
- Date: Current date with "Last Updated: [date]" marker
- Length: 1500-2000 words MINIMUM
- Natural keyword integration every 150-200 words
- Include 2-3 comparison tables or detailed lists
- Add comprehensive statistics and data points throughout

MANDATORY DETAILED SECTIONS:
1. Quick Answer (60-80 words comprehensive response with immediate value)
2. At a Glance (5 detailed bullet points - mix of facts AND actionable tips)
3. Introduction (150+ words setting the scene with "why this matters to you")
4. 4-5 Main content sections with question headings (250-350 words each):
   - MUST include "What You Can Do Today" subsections
   - Include self-assessment questions or checklists
   - Provide specific timeframes for seeing results
   - Add "Red Flags" or warning signs where relevant
5. Evidence & Research deep dive (200+ words WITH practical applications)
6. Practical Implementation Guide (200+ words):
   - Step-by-step action plan
   - Daily/weekly routines
   - Progress tracking methods
7. When to Seek Professional Help (150+ words with specific triggers)
8. FAQ section (5-7 questions focusing on common concerns and practical solutions)
9. Comprehensive Conclusion with clear next steps (100+ words)

Remember: Each section should feel complete and valuable on its own while contributing to the overall narrative. Use continuous prose to build authority and demonstrate deep knowledge of the subject.
`;

export class BlogGenerator {
  private anthropic: Anthropic;
  private usedTopics: Set<string> = new Set();

  constructor(apiKey: string) {
    this.anthropic = new Anthropic({
      apiKey: apiKey,
    });
  }

  private getRandomTopic(): ServiceTopic {
    // 70% chance to pick from priority services, 30% from secondary
    const usePriorityService = Math.random() < 0.7;
    
    // Filter out already used topics from the appropriate pool
    const availablePriorityTopics = PRIORITY_SERVICES.filter(
      topic => !this.usedTopics.has(topic.service)
    );
    const availableSecondaryTopics = SECONDARY_SERVICES.filter(
      topic => !this.usedTopics.has(topic.service)
    );
    
    let selectedTopic: ServiceTopic;
    
    if (usePriorityService && availablePriorityTopics.length > 0) {
      // Pick from priority services
      selectedTopic = availablePriorityTopics[Math.floor(Math.random() * availablePriorityTopics.length)];
    } else if (availableSecondaryTopics.length > 0) {
      // Pick from secondary services
      selectedTopic = availableSecondaryTopics[Math.floor(Math.random() * availableSecondaryTopics.length)];
    } else if (availablePriorityTopics.length > 0) {
      // Secondary exhausted, pick from priority
      selectedTopic = availablePriorityTopics[Math.floor(Math.random() * availablePriorityTopics.length)];
    } else {
      // All topics exhausted, reset and pick from priority
      this.usedTopics.clear();
      selectedTopic = PRIORITY_SERVICES[Math.floor(Math.random() * PRIORITY_SERVICES.length)];
    }
    
    this.usedTopics.add(selectedTopic.service);
    return selectedTopic;
  }

  private async generateBlogPrompt(topic: ServiceTopic): Promise<string> {
    const focusArea = topic.focusAreas[Math.floor(Math.random() * topic.focusAreas.length)];
    const currentMonth = new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    const relatedQuestion = topic.relatedQuestions 
      ? topic.relatedQuestions[Math.floor(Math.random() * topic.relatedQuestions.length)]
      : `What are the benefits of ${topic.displayName}?`;
    
    return `
    Write a purely educational, research-based blog post about ${topic.displayName} that directly answers: "${relatedQuestion}"
    
    CRITICAL: This is an educational piece for SEO purposes. DO NOT include:
    - Patient names or personal stories
    - Individual case examples
    - Specific prices or costs
    - Fictional scenarios
    
    FOCUS ON:
    - Medical facts and research data
    - Clinical evidence and statistics
    - Educational information only
    - Scientific explanations
    - PRACTICAL, ACTIONABLE ADVICE readers can implement
    - Clear "what this means for you" explanations after each research finding
    - Specific lifestyle modifications and self-assessment tools
    - Warning signs to watch for and when to seek help
    
    Topic Context:
    - Service: ${topic.displayName}
    - Primary focus keyword: ${topic.keywords[0]}
    - Related keywords to include: ${topic.keywords.join(', ')}
    - Long-tail keywords: ${topic.longTailKeywords ? topic.longTailKeywords.join(', ') : 'N/A'}
    - Specific focus area: ${focusArea}
    - Current timeframe: ${currentMonth}
    - Related questions to address: ${topic.relatedQuestions ? topic.relatedQuestions.slice(0, 3).join('; ') : 'N/A'}
    
    ${WRITING_STYLE_PROMPT}
    
    SEO/AIO OPTIMIZATION REQUIREMENTS:
    - Title must be a question or include the primary keyword
    - Include exact statistics and data from 2024-2025 research
    - Reference UK healthcare system (NHS) where relevant
    - Mention "The Wellness" clinic capabilities naturally 3-4 times throughout
    - Include location references (London, UK) for local SEO
    - Add comparison tables or numbered lists for featured snippets
    - Ensure voice search optimization with conversational phrases
    
    CRITICAL CONTENT REQUIREMENTS:
    - MUST be 1500-2000 words minimum (aim for 1800+ words)
    - Each main section needs 3-4 substantial paragraphs
    - Write in continuous, flowing prose - not just lists and bullets
    - Develop each point thoroughly with research data and clinical evidence
    - NO patient stories, NO personal scenarios, NO individual examples
    - Provide detailed explanations of medical processes and mechanisms
    - Compare multiple treatment options using clinical data only
    - NEVER mention specific costs, prices, or fees
    - Focus on educational medical information WITH practical applications
    
    HELPFUL CONTENT REQUIREMENTS:
    - Include "Try This Today" boxes with immediate action steps
    - Add self-assessment questions like "Do you experience..." or "How often do you..."
    - Provide specific metrics for tracking progress (e.g., "improvement typically seen in 4-6 weeks")
    - Include "Common Mistakes to Avoid" sections
    - Add "Quick Win" tips that provide immediate relief or benefit
    - Use analogies to explain complex medical concepts simply
    - Include "What to Ask Your Doctor" questions
    - Provide downloadable resources descriptions (symptom trackers, checklists)
    
    Important guidelines:
    - Make it timely with ${currentMonth} relevance
    - Include recent research (2024-2025) with specific dates and study details
    - Focus on answering the question with exhaustive detail
    - Include actionable next steps and multiple CTAs throughout
    - Each section should be substantive enough to stand alone
    - Use smooth transitions between sections for narrative flow
    
    Generate a complete, comprehensive, AIO-optimized blog post of 1500-2000 words following the exact format specified. Prioritize continuous prose over lists. 
    
    CRITICAL INSTRUCTION: 
    - You MUST write the ENTIRE article from start to finish in ONE COMPLETE RESPONSE
    - DO NOT stop partway through or use phrases like "continued in next part"
    - DO NOT use placeholders or skip sections
    - WRITE ALL 1500-2000 WORDS in continuous prose
    - If you feel you're running out of space, condense rather than truncate
    - Complete ALL mandatory sections listed above with full detail
    - FORMAT ALL OUTPUT IN PROPER HTML with <h2>, <h3>, <p>, <ul>, <li>, <strong> tags
    - Each paragraph should be wrapped in <p> tags
    - Headers should use <h2> for main sections and <h3> for subsections
    - Lists should use <ul> and <li> tags
    - Bold text should use <strong> tags
    - DO NOT include any meta notes, editorial comments, or bracketed notes like [Note: ...] or [End of Article]
    - DO NOT include any FAQs about booking appointments or clinic-specific questions
    - Focus FAQs on the medical topic itself, not on service delivery
    `;
  }

  async generateBlog(): Promise<GeneratedBlog> {
    const topic = this.getRandomTopic();
    const prompt = await this.generateBlogPrompt(topic);

    try {
      console.log(`[BlogGenerator] Generating blog for service: ${topic.service}, display: ${topic.displayName}`);

      // Create a timeout promise (45 seconds for large content generation)
      const timeoutPromise = new Promise((_, reject) => {
        setTimeout(() => reject(new Error(`Claude API timeout after 45s for ${topic.service}`)), 45000);
      });

      // Race between the API call and timeout
      const response = await Promise.race([
        this.anthropic.messages.create({
          model: 'claude-3-5-sonnet-20241022',
          max_tokens: 8000,  // Maximum tokens for comprehensive content
          temperature: 0.8,  // Slightly higher for more creative prose
          messages: [
            {
              role: 'user',
              content: prompt
            }
          ]
        }),
        timeoutPromise
      ]) as Anthropic.Messages.Message;

      let generatedContent = response.content[0].type === 'text' 
        ? response.content[0].text 
        : '';
      
      // Remove any h1 tags from the title and extract it
      const titleMatch = generatedContent.match(/<h1>(.+?)<\/h1>|^(.+)$/m);
      const title = (titleMatch ? (titleMatch[1] || titleMatch[2]) : 'Wellness Insights').replace(/<[^>]+>/g, '').trim();
      
      // Remove the title and metadata from content
      generatedContent = generatedContent.replace(/<h1>.+?<\/h1>/gi, '');
      generatedContent = generatedContent.replace(/^.*By The Wellness Guide.*$/gm, '');
      generatedContent = generatedContent.replace(/^.*Last Updated:.*$/gm, '');
      generatedContent = generatedContent.replace(/\[End of Article\]/gi, '');
      generatedContent = generatedContent.replace(/\[Note:.+?\]/gis, '');
      
      // Remove Quick Answer prefix and any metadata before the actual content
      generatedContent = generatedContent.replace(/^Quick Answer:?\s*/gim, '');
      generatedContent = generatedContent.replace(/^.*<em>.*<\/em>\s*/gm, '');
      generatedContent = generatedContent.replace(/^<p>Quick Answer:?\s*/gim, '<p>');
      generatedContent = generatedContent.replace(/^<p><em>.*?<\/em><\/p>\s*/gm, '');
      
      // Convert plain text to HTML if needed
      generatedContent = this.convertToHTML(generatedContent);
      
      // Extract Quick Answer section (clean version without metadata)
      const cleanContent = generatedContent.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
      const quickAnswerMatch = cleanContent.match(/(?:Quick Answer|answer is|research shows|studies indicate)[\s:]*(.+?)(?=At a Glance|Key Research|Introduction|What|How|The)/i);
      let quickAnswer = quickAnswerMatch 
        ? quickAnswerMatch[1].trim()
        : cleanContent.substring(0, 300).replace(/^[^A-Z]*/, '');
      
      // Ensure quick answer ends at a sentence boundary
      if (quickAnswer.length > 400) {
        const sentenceEnd = quickAnswer.substring(0, 400).lastIndexOf('. ');
        if (sentenceEnd > 200) {
          quickAnswer = quickAnswer.substring(0, sentenceEnd + 1);
        } else {
          quickAnswer = quickAnswer.substring(0, 400) + '...';
        }
      }
      
      // Extract FAQ section
      const faqMatch = generatedContent.match(/FAQ[s]?[:\s]*(.+?)(?=Key Takeaways|Conclusion|$)/);
      const faqSection = this.parseFAQSection(faqMatch ? faqMatch[1] : '');
      
      // Generate meta description
      const metaDescription = this.generateMetaDescription(title, quickAnswer, topic);
      
      // Extract or generate focus keyword
      const focusKeyword = this.extractFocusKeyword(title, topic);
      
      // Generate related keywords
      const relatedKeywords = this.generateRelatedKeywords(topic);
      
      // Generate excerpt for listing pages
      const firstParagraphMatch = generatedContent.match(/Picture this:|Imagine:|Consider:|Think about:|Did you know:(.+?)(?=\n\n)/);
      const excerpt = firstParagraphMatch 
        ? firstParagraphMatch[0].substring(0, 200) + '...'
        : quickAnswer.substring(0, 200) + '...';
      
      const slug = title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
      
      return {
        title,
        content: generatedContent,
        service: topic.service,
        slug,
        excerpt: excerpt.replace(/\n/g, ' ').trim(),
        metaDescription,
        focusKeyword,
        relatedKeywords,
        faqSection,
        quickAnswer
      };
    } catch (error) {
      console.error('[BlogGenerator] Error generating blog:', error);

      if (error instanceof Error) {
        if (error.message.includes('timeout')) {
          throw new Error(`Blog generation timeout for ${topic.service}: ${error.message}`);
        }
        throw new Error(`Failed to generate blog for ${topic.service}: ${error.message}`);
      }

      throw new Error(`Failed to generate blog content for ${topic.service}`);
    }
  }

  private parseFAQSection(faqText: string): Array<{ question: string; answer: string }> {
    const faqs: Array<{ question: string; answer: string }> = [];
    const questionPattern = /(?:Q:|Question:|\d+\.|\*|-)\s*(.+?)\n(?:A:|Answer:)?\s*(.+?)(?=\n(?:Q:|Question:|\d+\.|\*|-)|$)/g;
    let match;
    
    while ((match = questionPattern.exec(faqText)) !== null) {
      // Filter out clinic-specific FAQs
      if (match[1] && match[2] && 
          !match[1].toLowerCase().includes('the wellness') && 
          !match[1].toLowerCase().includes('book an appointment') &&
          !match[1].toLowerCase().includes('your clinic') &&
          !match[1].toLowerCase().includes('our clinic')) {
        faqs.push({
          question: match[1].trim(),
          answer: match[2].trim()
        });
      }
    }
    
    // Return empty array if no FAQs found (don't generate defaults)
    return faqs;
  }
  
  private generateMetaDescription(title: string, quickAnswer: string, topic: ServiceTopic): string {
    const baseDescription = quickAnswer.substring(0, 120);
    const cta = ' Learn more at The Wellness.';
    const fullDescription = baseDescription + cta;
    
    if (fullDescription.length > 160) {
      return baseDescription.substring(0, 140) + '...' + cta;
    }
    
    return fullDescription;
  }
  
  private extractFocusKeyword(title: string, topic: ServiceTopic): string {
    // Extract main keyword from title or use primary service keyword
    const titleWords = title.toLowerCase().split(' ');
    const topicKeywords = topic.keywords.map(k => k.toLowerCase());
    
    for (const keyword of topicKeywords) {
      if (title.toLowerCase().includes(keyword)) {
        return keyword;
      }
    }
    
    return topic.keywords[0] || topic.displayName.toLowerCase();
  }
  
  private generateRelatedKeywords(topic: ServiceTopic): string[] {
    const keywords: string[] = [...topic.keywords];
    
    if (topic.longTailKeywords) {
      keywords.push(...topic.longTailKeywords.slice(0, 3));
    }
    
    // Add location-based keywords
    keywords.push(`${topic.service.replace('-', ' ')} London`);
    keywords.push(`private ${topic.service.replace('-', ' ')}`);
    
    return keywords.slice(0, 8); // Limit to 8 keywords
  }

  private convertToHTML(content: string): string {
    // Check if content is already HTML
    if (content.includes('<p>') && content.includes('<h2>')) {
      // Clean up any issues in existing HTML
      content = content.replace(/Introduction:\s*<\/h2>/g, 'Introduction</h2>');
      content = content.replace(/Evidence & Research:\s*<\/h2>/g, 'Evidence & Research</h2>');
      content = content.replace(/Conclusion:\s*<\/h2>/g, 'Conclusion</h2>');
      content = content.replace(/At a Glance:\s*(.+)/g, '$1');
      return content;
    }
    
    // Convert plain text to HTML
    let html = content;
    
    // Remove colons from section headers
    html = html.replace(/^(Quick Answer):?\s*$/gm, '<h2>Quick Answer</h2>');
    html = html.replace(/^At a Glance:?\s*(.+)$/gm, '<h2>$1</h2>');
    html = html.replace(/^(Introduction|Evidence & Research|When to Seek Professional Help|FAQ[s]?|Conclusion|Key Takeaways):?\s*$/gm, '<h2>$1</h2>');
    
    // Convert question headers
    html = html.replace(/^(What .+\?|How .+\?|Why .+\?|When .+\?|Where .+\?|Is .+\?|Can .+\?|Should .+\?)/gm, '<h2>$1</h2>');
    
    // Convert FAQ Q&A pairs
    html = html.replace(/^Q:\s*(.+)$/gm, '<h3>$1</h3>');
    html = html.replace(/^A:\s*(.+)$/gm, '<p>$1</p>');
    
    // Convert bullet points to lists
    html = html.replace(/^[•·]\s*(.+)$/gm, '<li>$1</li>');
    html = html.replace(/(<li>.*<\/li>\n?)+/g, '<ul>$&</ul>');
    
    // Convert numbered lists
    html = html.replace(/^\d+\.\s*(.+)$/gm, '<li>$1</li>');
    
    // Convert paragraphs (blocks of text separated by double newlines)
    html = html.split('\n\n').map(block => {
      // Skip if already wrapped in HTML tags
      if (block.match(/^<[^>]+>/) || block.trim() === '') {
        return block;
      }
      // Skip if it's a list item
      if (block.includes('<li>')) {
        return block;
      }
      // Wrap in paragraph tags
      return `<p>${block.trim()}</p>`;
    }).join('\n\n');
    
    // Convert bold text
    html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/\*(.+?)\*/g, '<em>$1</em>');
    
    // Clean up any remaining issues
    html = html.replace(/\n{3,}/g, '\n\n');
    html = html.replace(/Quick Answer:?\s*<h/gi, '<h');
    
    return html;
  }

  async generateMultipleBlogs(count: number = 3): Promise<Array<GeneratedBlog>> {
    const blogs = [];

    console.log(`[BlogGenerator] Starting generation of ${count} blogs`);

    for (let i = 0; i < count; i++) {
      try {
        console.log(`[BlogGenerator] Generating blog ${i + 1} of ${count}`);
        const blog = await this.generateBlog();
        blogs.push(blog);
        console.log(`[BlogGenerator] Successfully generated blog ${i + 1}: "${blog.title}"`);

        // Add delay between API calls to avoid rate limiting
        if (i < count - 1) {
          console.log(`[BlogGenerator] Waiting 2 seconds before next generation...`);
          await new Promise(resolve => setTimeout(resolve, 2000));
        }
      } catch (error) {
        console.error(`[BlogGenerator] Failed to generate blog ${i + 1}:`, error);
        throw error;
      }
    }

    console.log(`[BlogGenerator] Successfully generated ${blogs.length} blogs`);
    return blogs;
  }
}