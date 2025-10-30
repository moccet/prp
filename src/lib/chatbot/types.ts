export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
  messageType?: 'text' | 'option' | 'header';
  metadata?: {
    intent?: string;
    confidence?: number;
    suggestedActions?: string[];
    historyTaking?: {
      questionId?: string;
      questionCategory?: string;
      isAcknowledgment?: boolean;
      nextQuestionId?: string;
    };
    redFlag?: {
      detected: boolean;
      severity?: 'critical' | 'urgent' | 'moderate';
      category?: string;
    };
    // For option cards
    title?: string;
    price?: string;
    description?: string;
    // For emergency and recommendations
    isEmergency?: boolean;
    readyForRecommendations?: boolean;
  };
}

export interface ChatSession {
  id: string;
  userId?: string;
  messages: ChatMessage[];
  startedAt: Date;
  lastActivity: Date;
  context?: {
    userName?: string;
    userEmail?: string;
    userPhone?: string;
    interestedServices?: string[];
    appointmentDate?: string;
    qualificationStatus?: 'qualified' | 'not_qualified' | 'pending';
    historyTaking?: MedicalHistoryState;
  };
}

export interface ChatbotResponse {
  message: string;
  messages?: ChatMessage[]; // Multiple formatted messages
  suggestedActions?: ChatAction[];
  requiresInput?: ChatInput;
  bookingUrl?: string;
  metadata?: any;
  consultationStage?: number; // 1: Initial Assessment, 2: Symptom Details, 3: Recommendations
}

export interface ChatAction {
  type: 'quick-reply' | 'link' | 'booking' | 'call' | 'service';
  label: string;
  value: string;
  icon?: string;
  metadata?: {
    serviceId?: string;
    service?: string;
    [key: string]: any;
  };
}

export interface ChatInput {
  type: 'text' | 'email' | 'phone' | 'date' | 'select';
  placeholder?: string;
  options?: string[];
  validation?: string;
}

export interface ConversationContext {
  sessionId: string;
  messages: ChatMessage[];
  userInfo?: {
    name?: string;
    email?: string;
    phone?: string;
  };
  intents?: {
    primary?: string;
    secondary?: string[];
  };
}

export interface ChatAnalytics {
  totalConversations: number;
  qualifiedLeads: number;
  appointmentsBooked: number;
  averageResponseTime: number;
  satisfactionRate: number;
}

export type ConversationPhase = 
  | 'greeting'
  | 'red_flag_detected'
  | 'history_taking'
  | 'analysis'
  | 'advice'
  | 'booking';

export interface MedicalHistoryState {
  phase: ConversationPhase;
  currentQuestionId?: string;
  answeredQuestions: Record<string, string>;
  remainingQuestions: string[];
  chiefComplaint?: string;
  duration?: string;
  severity?: string;
  associatedSymptoms?: string[];
  medicalHistory?: {
    conditions?: string[];
    medications?: string[];
    allergies?: string[];
    surgeries?: string[];
  };
  completedCategories: string[];
  // Enhanced fields
  activeTemplate?: string;
  symptomStack?: TrackedSymptom[];
  currentSection?: 'PC' | 'HPC' | 'PMH' | 'DH' | 'FH' | 'SH' | 'SR' | 'ICE';
  completedSections?: string[];
  exploredTopics?: string[];
  familyHistory?: string;
  occupation?: string;
  smokingHistory?: string;
  alcoholHistory?: string;
  rapport?: {
    established: boolean;
    concernsAcknowledged: string[];
    emotionalTone?: string;
  };
  metadata?: any;
}

export interface TrackedSymptom {
  id: string;
  symptom: string;
  mentionedAt: string;
  explored: boolean;
  priority: 'critical' | 'urgent' | 'primary' | 'secondary' | 'associated';
  template?: string;
  firstMentioned: Date;
}

export interface HistoryQuestion {
  id: string;
  category: 'chief_complaint' | 'onset' | 'character' | 'associated' | 'timing' | 'severity' | 'past_medical' | 'medications' | 'allergies' | 'social' | 'family' | 'systems_review';
  question: string;
  followUp?: string[];
  acknowledgments?: string[];
  skipIf?: (history: MedicalHistoryState) => boolean;
  extractInfo?: (answer: string) => Partial<MedicalHistoryState>;
}

export interface HistoryTemplate {
  id: string;
  name: string;
  description: string;
  category?: string;
  tags?: string[];
  condition?: string;
  questions: HistoryQuestion[];
  summaryTemplate?: string;
  redFlags?: string[];
  commonConditions?: string[];
}