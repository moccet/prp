import { HistoryQuestion } from '@/lib/chatbot/types';

// Past Medical History (PMH) Questions
export const PMH_QUESTIONS: HistoryQuestion[] = [
  {
    id: 'pmh_conditions',
    category: 'past_medical',
    question: 'Do you have any medical conditions that you\'re being treated for?',
    extractInfo: (answer) => {
      const conditions = answer.toLowerCase().includes('no') || answer.toLowerCase().includes('none') 
        ? [] 
        : answer.split(/[,;]/).map(s => s.trim()).filter(s => s.length > 0);
      return { medicalHistory: { conditions } };
    }
  },
  {
    id: 'pmh_hospitalizations',
    category: 'past_medical',
    question: 'Have you ever been hospitalized or had any surgeries?',
    skipIf: (history) => history.phase === 'red_flag_detected'
  },
  {
    id: 'pmh_chronic',
    category: 'past_medical', 
    question: 'Do you have any chronic conditions like diabetes, high blood pressure, or asthma?',
    skipIf: (history) => (history.medicalHistory?.conditions?.length ?? 0) > 0
  }
];

// Drug History (DH) Questions
export const DH_QUESTIONS: HistoryQuestion[] = [
  {
    id: 'dh_current_medications',
    category: 'medications',
    question: 'Are you currently taking any medications? (Including over-the-counter medications)',
    extractInfo: (answer) => {
      const medications = answer.toLowerCase().includes('no') || answer.toLowerCase().includes('none')
        ? []
        : answer.split(/[,;]/).map(s => s.trim()).filter(s => s.length > 0);
      return { medicalHistory: { medications } };
    }
  },
  {
    id: 'dh_allergies',
    category: 'allergies',
    question: 'Do you have any allergies to medications or anything else?',
    extractInfo: (answer) => {
      const allergies = answer.toLowerCase().includes('no') || answer.toLowerCase().includes('none')
        ? []
        : answer.split(/[,;]/).map(s => s.trim()).filter(s => s.length > 0);
      return { medicalHistory: { allergies } };
    }
  },
  {
    id: 'dh_supplements',
    category: 'medications',
    question: 'Do you take any vitamins, supplements, or herbal remedies?',
    skipIf: (history) => history.chiefComplaint?.toLowerCase().includes('tired') !== true
  },
  {
    id: 'dh_compliance',
    category: 'medications',
    question: 'Do you take your medications as prescribed?',
    skipIf: (history) => !(history.medicalHistory?.medications && history.medicalHistory.medications.length > 0)
  }
];

// Family History (FH) Questions
export const FH_QUESTIONS: HistoryQuestion[] = [
  {
    id: 'fh_conditions',
    category: 'family',
    question: 'Do any medical conditions run in your family? (e.g., heart disease, diabetes, cancer)',
    extractInfo: (answer) => ({ familyHistory: answer })
  },
  {
    id: 'fh_similar',
    category: 'family',
    question: 'Has anyone in your family experienced similar symptoms?',
    skipIf: (history) => !history.chiefComplaint
  }
];

// Social History (SH) Questions
export const SH_QUESTIONS: HistoryQuestion[] = [
  {
    id: 'sh_occupation',
    category: 'social',
    question: 'What do you do for work?',
    extractInfo: (answer) => ({ occupation: answer })
  },
  {
    id: 'sh_smoking',
    category: 'social',
    question: 'Do you smoke or have you smoked in the past?',
    extractInfo: (answer) => ({ smokingHistory: answer })
  },
  {
    id: 'sh_alcohol',
    category: 'social',
    question: 'How much alcohol do you drink in a typical week?',
    extractInfo: (answer) => ({ alcoholHistory: answer })
  },
  {
    id: 'sh_exercise',
    category: 'social',
    question: 'Do you exercise regularly? What type and how often?',
    skipIf: (history) => history.chiefComplaint?.toLowerCase().includes('chest pain') !== true &&
                        history.chiefComplaint?.toLowerCase().includes('tired') !== true
  },
  {
    id: 'sh_stress',
    category: 'social',
    question: 'How would you describe your stress levels lately?',
    skipIf: (history) => history.answeredQuestions['stress'] !== undefined
  },
  {
    id: 'sh_living',
    category: 'social',
    question: 'Who do you live with?',
    skipIf: (history) => history.answeredQuestions['support'] !== undefined
  }
];

// Systems Review Questions
export const SYSTEMS_REVIEW_QUESTIONS: HistoryQuestion[] = [
  {
    id: 'sr_general',
    category: 'systems_review',
    question: 'Have you experienced any fever, weight loss, or night sweats recently?',
    skipIf: (history) => history.answeredQuestions['other_symptoms'] !== undefined
  },
  {
    id: 'sr_cardio',
    category: 'systems_review',
    question: 'Any chest pain, palpitations, or shortness of breath?',
    skipIf: (history) => !!(history.chiefComplaint?.toLowerCase().includes('chest') ||
                        history.chiefComplaint?.toLowerCase().includes('breath'))
  },
  {
    id: 'sr_respiratory',
    category: 'systems_review',
    question: 'Any cough, wheezing, or breathing difficulties?',
    skipIf: (history) => !!(history.chiefComplaint?.toLowerCase().includes('cough') ||
                        history.chiefComplaint?.toLowerCase().includes('breath'))
  },
  {
    id: 'sr_gi',
    category: 'systems_review',
    question: 'Any stomach pain, nausea, vomiting, or changes in bowel habits?',
    skipIf: (history) => !!(history.chiefComplaint?.toLowerCase().includes('stomach') ||
                        history.chiefComplaint?.toLowerCase().includes('bowel'))
  },
  {
    id: 'sr_neuro',
    category: 'systems_review',
    question: 'Any headaches, dizziness, or changes in vision?',
    skipIf: (history) => !!(history.chiefComplaint?.toLowerCase().includes('head') ||
                        history.chiefComplaint?.toLowerCase().includes('dizz'))
  },
  {
    id: 'sr_msk',
    category: 'systems_review',
    question: 'Any joint pain, stiffness, or muscle aches?',
    skipIf: (history) => !!(history.chiefComplaint?.toLowerCase().includes('joint') ||
                        history.chiefComplaint?.toLowerCase().includes('muscle'))
  },
  {
    id: 'sr_skin',
    category: 'systems_review',
    question: 'Any rashes, skin changes, or unusual lumps?',
    skipIf: (history) => !!(history.chiefComplaint?.toLowerCase().includes('rash') ||
                        history.chiefComplaint?.toLowerCase().includes('skin'))
  }
];

// Export comprehensive question set in order
export const COMPREHENSIVE_HISTORY_QUESTIONS = [
  ...PMH_QUESTIONS,
  ...DH_QUESTIONS,
  ...FH_QUESTIONS,
  ...SH_QUESTIONS,
  ...SYSTEMS_REVIEW_QUESTIONS
];

// Helper to get questions by section
export function getQuestionsBySection(section: string): HistoryQuestion[] {
  switch (section) {
    case 'PMH':
      return PMH_QUESTIONS;
    case 'DH':
      return DH_QUESTIONS;
    case 'FH':
      return FH_QUESTIONS;
    case 'SH':
      return SH_QUESTIONS;
    case 'SR':
      return SYSTEMS_REVIEW_QUESTIONS;
    default:
      return [];
  }
}

// Section order for progression
export const SECTION_ORDER = ['PC', 'HPC', 'PMH', 'DH', 'FH', 'SH', 'SR', 'ICE'];

// Get next section
export function getNextSection(currentSection: string): string | null {
  const currentIndex = SECTION_ORDER.indexOf(currentSection);
  if (currentIndex === -1 || currentIndex === SECTION_ORDER.length - 1) {
    return null;
  }
  return SECTION_ORDER[currentIndex + 1];
}