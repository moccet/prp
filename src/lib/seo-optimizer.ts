export class SEOOptimizer {
  /**
   * Analyzes content for SEO best practices and returns suggestions
   */
  static analyzeContent(content: string, focusKeyword: string): {
    score: number;
    suggestions: string[];
    keywordDensity: number;
  } {
    const suggestions: string[] = [];
    let score = 100;
    
    const wordCount = content.split(' ').length;
    const keywordCount = (content.toLowerCase().match(new RegExp(focusKeyword.toLowerCase(), 'g')) || []).length;
    const keywordDensity = (keywordCount / wordCount) * 100;
    
    // Check keyword density (ideal: 1-2%)
    if (keywordDensity < 0.5) {
      suggestions.push(`Increase focus keyword "${focusKeyword}" usage (current: ${keywordDensity.toFixed(2)}%)`);
      score -= 10;
    } else if (keywordDensity > 3) {
      suggestions.push(`Reduce keyword stuffing for "${focusKeyword}" (current: ${keywordDensity.toFixed(2)}%)`);
      score -= 15;
    }
    
    // Check for question-based headings
    const headingPattern = /##\s+.+\?/g;
    const questionHeadings = content.match(headingPattern) || [];
    if (questionHeadings.length < 3) {
      suggestions.push('Add more question-based headings for AIO optimization');
      score -= 10;
    }
    
    // Check for Quick Answer section
    if (!content.includes('Quick Answer')) {
      suggestions.push('Missing "Quick Answer" section for featured snippets');
      score -= 15;
    }
    
    // Check for FAQ section
    if (!content.toLowerCase().includes('faq') && !content.toLowerCase().includes('frequently asked')) {
      suggestions.push('Add FAQ section for better AEO performance');
      score -= 10;
    }
    
    // Check for numbered lists or bullet points
    const hasLists = /(\d+\.|[-*•])\s+/g.test(content);
    if (!hasLists) {
      suggestions.push('Add numbered lists or bullet points for better readability');
      score -= 5;
    }
    
    // Check content length
    if (wordCount < 800) {
      suggestions.push(`Content too short (${wordCount} words). Aim for 1000-1200 words`);
      score -= 20;
    } else if (wordCount > 1500) {
      suggestions.push(`Content may be too long (${wordCount} words). Consider splitting into multiple posts`);
      score -= 5;
    }
    
    return {
      score: Math.max(0, score),
      suggestions,
      keywordDensity
    };
  }
  
  /**
   * Generates internal linking suggestions based on content
   */
  static generateInternalLinks(content: string, service: string): Array<{ text: string; url: string }> {
    const links: Array<{ text: string; url: string }> = [];
    const baseUrl = 'https://thewellnesslondon.com';
    
    // Service-specific linking patterns
    const linkPatterns: Record<string, Array<{ keywords: string[]; url: string; text: string }>> = {
      'blood-tests': [
        { keywords: ['hormone', 'testosterone'], url: `${baseUrl}/services/hormone-therapy`, text: 'hormone optimization services' },
        { keywords: ['vitamin', 'nutrient'], url: `${baseUrl}/services/iv-therapy`, text: 'IV nutrient therapy' },
        { keywords: ['fertility', 'reproductive'], url: `${baseUrl}/services/fertility-ivf`, text: 'fertility testing' }
      ],
      'medical-imaging': [
        { keywords: ['cancer', 'screening'], url: `${baseUrl}/services/skin-cancer-screening`, text: 'cancer screening services' },
        { keywords: ['private GP', 'consultation'], url: `${baseUrl}/services/private-gp`, text: 'private GP consultation' },
        { keywords: ['executive', 'comprehensive'], url: `${baseUrl}/services/executive-health`, text: 'executive health assessments' }
      ],
      'gut-microbiome': [
        { keywords: ['nutrition', 'diet'], url: `${baseUrl}/services/weight-loss`, text: 'medical weight management' },
        { keywords: ['mental', 'anxiety', 'depression'], url: `${baseUrl}/services/mental-health`, text: 'mental health support' },
        { keywords: ['inflammation', 'immune'], url: `${baseUrl}/services/iv-therapy`, text: 'immune support therapy' }
      ],
      'fertility-ivf': [
        { keywords: ['hormone', 'hormonal'], url: `${baseUrl}/services/hormone-therapy`, text: 'hormone testing and therapy' },
        { keywords: ['stress', 'anxiety'], url: `${baseUrl}/services/mental-health`, text: 'fertility counseling' },
        { keywords: ['nutrition', 'lifestyle'], url: `${baseUrl}/services/private-gp`, text: 'fertility lifestyle consultation' }
      ],
      'prp': [
        { keywords: ['joint', 'arthritis'], url: `${baseUrl}/services/medical-imaging`, text: 'joint imaging services' },
        { keywords: ['hair', 'alopecia'], url: `${baseUrl}/services/aesthetic-treatments`, text: 'aesthetic treatments' },
        { keywords: ['sports', 'injury'], url: `${baseUrl}/services/private-gp`, text: 'sports medicine consultation' }
      ],
      'private-gp': [
        { keywords: ['blood test', 'screening'], url: `${baseUrl}/services/blood-tests`, text: 'comprehensive blood testing' },
        { keywords: ['imaging', 'scan'], url: `${baseUrl}/services/medical-imaging`, text: 'medical imaging services' },
        { keywords: ['chronic', 'management'], url: `${baseUrl}/services/executive-health`, text: 'chronic disease management' }
      ]
    };
    
    const serviceLinks = linkPatterns[service] || [];
    
    for (const pattern of serviceLinks) {
      for (const keyword of pattern.keywords) {
        if (content.toLowerCase().includes(keyword.toLowerCase())) {
          if (!links.find(l => l.url === pattern.url)) {
            links.push({ text: pattern.text, url: pattern.url });
            break;
          }
        }
      }
    }
    
    // Add general links
    if (!links.find(l => l.url.includes('/contact'))) {
      links.push({ text: 'book a consultation', url: `${baseUrl}/contact` });
    }
    
    if (!links.find(l => l.url.includes('/blog'))) {
      links.push({ text: 'wellness blog', url: `${baseUrl}/blog` });
    }
    
    return links.slice(0, 5); // Limit to 5 internal links
  }
  
  /**
   * Optimizes title for SEO
   */
  static optimizeTitle(title: string, focusKeyword: string): string {
    // Ensure focus keyword is in title
    if (!title.toLowerCase().includes(focusKeyword.toLowerCase())) {
      // If title is a question, insert keyword appropriately
      if (title.includes('?')) {
        return title.replace('?', ` for ${focusKeyword}?`);
      }
      return `${title}: ${focusKeyword.charAt(0).toUpperCase() + focusKeyword.slice(1)} Guide`;
    }
    
    // Ensure title length is optimal (50-60 characters)
    if (title.length > 60) {
      return title.substring(0, 57) + '...';
    }
    
    return title;
  }
  
  /**
   * Generates voice search optimized snippets
   */
  static generateVoiceSearchSnippets(content: string, faqs: Array<{ question: string; answer: string }>): string[] {
    const snippets: string[] = [];
    
    // Convert FAQs to conversational format
    for (const faq of faqs.slice(0, 3)) {
      const conversationalAnswer = `If you're wondering ${faq.question.toLowerCase()}, ${faq.answer.charAt(0).toLowerCase() + faq.answer.slice(1)}`;
      snippets.push(conversationalAnswer);
    }
    
    // Extract "how to" content
    const howToPattern = /how to .+?[.!?]/gi;
    const howToMatches = content.match(howToPattern) || [];
    snippets.push(...howToMatches.slice(0, 2));
    
    return snippets;
  }
  
  /**
   * Checks for AIO optimization requirements
   */
  static checkAIORequirements(content: string): {
    hasQuickAnswer: boolean;
    hasAtAGlance: boolean;
    hasFAQSection: boolean;
    hasStructuredData: boolean;
    hasQuestionHeadings: boolean;
    score: number;
  } {
    const hasQuickAnswer = content.includes('Quick Answer');
    const hasAtAGlance = content.includes('At a Glance') || content.includes('At A Glance');
    const hasFAQSection = content.toLowerCase().includes('faq') || content.toLowerCase().includes('frequently asked');
    const hasStructuredData = content.includes('schema') || content.includes('@type');
    const questionHeadings = (content.match(/##\s+.+\?/g) || []).length;
    const hasQuestionHeadings = questionHeadings >= 3;
    
    let score = 0;
    if (hasQuickAnswer) score += 25;
    if (hasAtAGlance) score += 20;
    if (hasFAQSection) score += 25;
    if (hasStructuredData) score += 15;
    if (hasQuestionHeadings) score += 15;
    
    return {
      hasQuickAnswer,
      hasAtAGlance,
      hasFAQSection,
      hasStructuredData,
      hasQuestionHeadings,
      score
    };
  }
  
  /**
   * Generates meta tags for the blog post
   */
  static generateMetaTags(blog: {
    title: string;
    metaDescription: string;
    focusKeyword: string;
    author: string;
    publishedDate: string;
    modifiedDate: string;
    featuredImage?: string;
  }): Record<string, string> {
    return {
      'title': blog.title,
      'description': blog.metaDescription,
      'keywords': blog.focusKeyword,
      'author': blog.author,
      'robots': 'index, follow',
      'og:title': blog.title,
      'og:description': blog.metaDescription,
      'og:type': 'article',
      'og:image': blog.featuredImage || 'https://thewellnesslondon.com/default-blog-image.jpg',
      'twitter:card': 'summary_large_image',
      'twitter:title': blog.title,
      'twitter:description': blog.metaDescription,
      'article:published_time': blog.publishedDate,
      'article:modified_time': blog.modifiedDate,
      'article:author': blog.author
    };
  }
}