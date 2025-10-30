export const chatbotConfig = {
  apiEndpoint: process.env.NEXT_PUBLIC_CHATBOT_API_URL || '/api/chat',
  claudeApiKey: process.env.CLAUDE_API_KEY,
  openaiApiKey: process.env.OPENAI_API_KEY,
  model: process.env.CHATBOT_MODEL || 'openai', // 'claude' or 'openai'
  businessPhone: process.env.BUSINESS_PHONE || '+1234567890',
  businessEmail: process.env.BUSINESS_EMAIL || 'team@thewellnesslondon.com',
  
  // Chat settings
  maxMessageLength: 1000,
  typingDelay: 50,
  welcomeMessage: "Hi! I'm your Wellness Assistant. How can I help you today?",
  
  // UI settings
  position: 'bottom-right' as const,
  theme: {
    primaryColor: '#10b981',
    secondaryColor: '#064e3b',
    backgroundColor: '#ffffff',
    textColor: '#1f2937',
  }
};

export const serviceCategories = {
  bloodTests: {
    name: 'Blood Tests',
    icon: '🩸',
    description: 'Comprehensive health screening'
  },
  privateGP: {
    name: 'Private GP',
    icon: '👨‍⚕️',
    description: 'Personal healthcare consultations'
  },
  prpTreatments: {
    name: 'PRP Treatments',
    icon: '💉',
    description: 'Hair and facial rejuvenation'
  },
  weightLoss: {
    name: 'Weight Loss',
    icon: '⚖️',
    description: 'Medical weight management'
  },
  ivTherapy: {
    name: 'IV Therapy',
    icon: '💧',
    description: 'Vitamin and nutrient infusions'
  }
};

// Medical priorities and thresholds
export const medicalPriorities = {
  severityThresholds: {
    emergency: 9,    // 9-10/10 severity
    urgent: 7,       // 7-8/10 severity
    routine: 4       // 4-6/10 severity
  },
  
  // Conversation flow settings
  conversationFlow: {
    maxQuestionsBeforeCheck: 10,
    minInfoForRecommendations: 0.6, // 60% completeness
    maxConversationMinutes: 15,
    stuckDetectionThreshold: 3 // same type questions
  },
  
  // Symptom clusters for pattern recognition
  symptomClusters: {
    neurological: ['headache', 'dizziness', 'nausea', 'confusion', 'vision changes'],
    cardiovascular: ['chest pain', 'breathlessness', 'palpitations', 'arm pain'],
    respiratory: ['cough', 'breathlessness', 'wheezing', 'chest tightness'],
    gastrointestinal: ['nausea', 'vomiting', 'diarrhea', 'abdominal pain'],
    musculoskeletal: ['joint pain', 'muscle ache', 'stiffness', 'weakness']
  },
  
  // Question routing based on severity
  questionRouting: {
    highSeverity: {
      skipSections: ['FH', 'SH'], // Skip family/social history
      prioritySections: ['HPC', 'PMH', 'DH'], // Focus on immediate concerns
      fastTrack: true
    },
    mediumSeverity: {
      skipSections: [],
      prioritySections: ['HPC', 'PMH'],
      fastTrack: false
    },
    lowSeverity: {
      skipSections: [],
      prioritySections: ['HPC'],
      fastTrack: false
    }
  }
};

// Enhanced chatbot configuration
export const enhancedChatbotConfig = {
  ...chatbotConfig,
  medicalPriorities
};