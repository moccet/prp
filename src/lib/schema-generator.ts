interface SchemaAuthor {
  name: string;
  url?: string;
}

interface SchemaFAQ {
  question: string;
  answer: string;
}

interface BlogSchemaData {
  title: string;
  description: string;
  author: SchemaAuthor;
  datePublished: string;
  dateModified: string;
  url: string;
  image?: string;
  keywords?: string[];
  faqs?: SchemaFAQ[];
  service?: string;
  medicalSpecialty?: string;
}

export class SchemaGenerator {
  private baseUrl: string;
  
  constructor(baseUrl: string = 'https://thewellnesslondon.com') {
    this.baseUrl = baseUrl;
  }
  
  generateArticleSchema(data: BlogSchemaData): any {
    const schema: any = {
      '@context': 'https://schema.org',
      '@type': 'MedicalWebPage',
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': data.url
      },
      headline: data.title,
      description: data.description,
      datePublished: data.datePublished,
      dateModified: data.dateModified,
      author: {
        '@type': 'Organization',
        name: data.author.name,
        url: data.author.url || this.baseUrl
      },
      publisher: {
        '@type': 'Organization',
        name: 'The Wellness',
        logo: {
          '@type': 'ImageObject',
          url: `${this.baseUrl}/logo.png`
        }
      },
      about: {
        '@type': 'MedicalCondition',
        name: this.getMedicalConditionFromService(data.service || '')
      }
    };
    
    if (data.image) {
      schema.image = {
        '@type': 'ImageObject',
        url: data.image
      };
    }
    
    if (data.keywords && data.keywords.length > 0) {
      schema.keywords = data.keywords.join(', ');
    }
    
    if (data.medicalSpecialty) {
      schema.medicalSpecialty = data.medicalSpecialty;
    }
    
    return schema;
  }
  
  generateFAQSchema(faqs: SchemaFAQ[]): any {
    if (!faqs || faqs.length === 0) return null;
    
    return {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map(faq => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer
        }
      }))
    };
  }
  
  generateLocalBusinessSchema(): any {
    return {
      '@context': 'https://schema.org',
      '@type': 'MedicalClinic',
      name: 'The Wellness',
      description: 'Private medical clinic offering comprehensive health services in London',
      url: this.baseUrl,
      telephone: '+447399323620',
      email: 'team@thewellnesslondon.com',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'London',
        addressRegion: 'Greater London',
        addressCountry: 'UK'
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: '51.5074',
        longitude: '-0.1278'
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
          opens: '08:00',
          closes: '20:00'
        },
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: 'Saturday',
          opens: '09:00',
          closes: '17:00'
        }
      ],
      medicalSpecialty: [
        'InternalMedicine',
        'Gynecology',
        'Endocrinology',
        'Gastroenterology',
        'Radiology'
      ],
      availableService: this.getAvailableServices()
    };
  }
  
  generateHowToSchema(title: string, steps: string[]): any {
    if (!steps || steps.length === 0) return null;
    
    return {
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: title,
      description: `Step-by-step guide: ${title}`,
      step: steps.map((step, index) => ({
        '@type': 'HowToStep',
        position: index + 1,
        name: `Step ${index + 1}`,
        text: step
      }))
    };
  }
  
  generateBreadcrumbSchema(path: Array<{ name: string; url: string }>): any {
    return {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: path.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        item: item.url
      }))
    };
  }
  
  private getMedicalConditionFromService(service: string): string {
    const conditionMap: Record<string, string> = {
      'fertility-ivf': 'Infertility',
      'gut-microbiome': 'Digestive System Diseases',
      'blood-tests': 'Medical Testing',
      'medical-imaging': 'Diagnostic Imaging',
      'prp': 'Regenerative Medicine',
      'private-gp': 'Primary Care',
      'hormone-therapy': 'Hormonal Disorders',
      'erectile-dysfunction': 'Erectile Dysfunction',
      'mental-health': 'Mental Health Conditions',
      'weight-loss': 'Obesity',
      'sleep-clinic': 'Sleep Disorders',
      'long-covid': 'Post-Acute COVID-19 Syndrome'
    };
    
    return conditionMap[service] || 'General Health';
  }
  
  private getAvailableServices(): any[] {
    return [
      {
        '@type': 'MedicalProcedure',
        name: 'Comprehensive Blood Testing',
        description: 'Advanced biomarker analysis and health screening'
      },
      {
        '@type': 'MedicalProcedure',
        name: 'Medical Imaging',
        description: 'MRI, CT, and ultrasound diagnostic services'
      },
      {
        '@type': 'MedicalProcedure',
        name: 'Fertility Treatment',
        description: 'IVF support and reproductive health services'
      },
      {
        '@type': 'MedicalProcedure',
        name: 'Gut Microbiome Analysis',
        description: 'Comprehensive digestive health testing and treatment'
      },
      {
        '@type': 'MedicalProcedure',
        name: 'PRP Therapy',
        description: 'Platelet-rich plasma regenerative treatments'
      },
      {
        '@type': 'MedicalProcedure',
        name: 'Private GP Services',
        description: 'Personalized primary care and health consultations'
      }
    ];
  }
  
  combineSchemas(...schemas: any[]): any[] {
    return schemas.filter(schema => schema !== null);
  }
  
  generateCompleteSchema(blogData: BlogSchemaData & { faqs?: SchemaFAQ[] }): string {
    const schemas = this.combineSchemas(
      this.generateArticleSchema(blogData),
      this.generateFAQSchema(blogData.faqs || []),
      this.generateBreadcrumbSchema([
        { name: 'Home', url: this.baseUrl },
        { name: 'Blog', url: `${this.baseUrl}/blog` },
        { name: blogData.title, url: blogData.url }
      ])
    );
    
    return JSON.stringify(schemas, null, 2);
  }
}