import { HistoryTemplate, HistoryQuestion } from '@/lib/chatbot/types';
import { 
  COMPREHENSIVE_HISTORY_QUESTIONS,
  getQuestionsBySection
} from './comprehensive-history';

// SOCRATES framework for pain assessment
export const SOCRATES_QUESTIONS: HistoryQuestion[] = [
  {
    id: 'site',
    category: 'character',
    question: 'Where exactly do you feel the pain? Can you point to it?',
    acknowledgments: ['I see', 'Thank you for showing me']
  },
  {
    id: 'onset',
    category: 'onset',
    question: 'When did this pain first start? Was it sudden or gradual?',
    extractInfo: (answer) => ({ duration: answer })
  },
  {
    id: 'character',
    category: 'character',
    question: 'How would you describe the pain? (e.g., sharp, dull, burning, throbbing, cramping)',
  },
  {
    id: 'radiation',
    category: 'character',
    question: 'Does the pain spread or travel anywhere else?',
  },
  {
    id: 'associations',
    category: 'associated',
    question: 'Do you notice any other symptoms when you have this pain?',
    extractInfo: (answer) => {
      const symptoms = answer.split(/[,;]/).map(s => s.trim()).filter(s => s.length > 0);
      return { associatedSymptoms: symptoms };
    }
  },
  {
    id: 'time_course',
    category: 'timing',
    question: 'How long does the pain typically last? Is it constant or does it come and go?',
  },
  {
    id: 'exacerbating_relieving',
    category: 'timing',
    question: 'What makes the pain better or worse?',
  },
  {
    id: 'severity',
    category: 'severity',
    question: 'On a scale of 0-10, with 0 being no pain and 10 being the worst pain imaginable, how would you rate your pain?',
    extractInfo: (answer) => ({ severity: answer })
  }
];

// ICE - Ideas, Concerns, Expectations
export const ICE_QUESTIONS: HistoryQuestion[] = [
  {
    id: 'ideas',
    category: 'social',
    question: 'What do you think might be causing these symptoms?',
    acknowledgments: ['That\'s understandable', 'I can see why you might think that']
  },
  {
    id: 'concerns',
    category: 'social',
    question: 'Is there anything particular you\'re worried about?',
    acknowledgments: ['I understand your concerns', 'That must be worrying for you']
  },
  {
    id: 'expectations',
    category: 'social',
    question: 'What were you hoping we could do for you today?',
    acknowledgments: ['I understand', 'Let\'s see how we can help with that']
  }
];

// Common closing questions
export const CLOSING_QUESTIONS: HistoryQuestion[] = [
  {
    id: 'questions_for_me',
    category: 'social',
    question: 'Is there anything else you\'d like to tell me or any questions you have?',
    acknowledgments: ['Good question', 'I\'m glad you asked']
  }
];

// Template for chest pain based on Geeky Medics
export const chestPainTemplate: HistoryTemplate = {
  id: 'chest-pain',
  name: 'Chest Pain History',
  description: 'Comprehensive chest pain assessment following Geeky Medics protocol',
  condition: 'chest pain',
  questions: [
    // PC/HPC - SOCRATES questions for chest pain
    ...SOCRATES_QUESTIONS,
    {
      id: 'cardiac_risk',
      category: 'past_medical',
      question: 'Do you have any heart conditions, high blood pressure, diabetes, or high cholesterol?',
    },
    // Add comprehensive history
    ...COMPREHENSIVE_HISTORY_QUESTIONS,
    {
      id: 'family_cardiac',
      category: 'past_medical',
      question: 'Is there any family history of heart disease or heart attacks?',
    },
    {
      id: 'smoking',
      category: 'social',
      question: 'Do you smoke or have you smoked in the past?',
    },
    ...ICE_QUESTIONS,
    ...CLOSING_QUESTIONS
  ],
  summaryTemplate: 'Patient presents with {character} chest pain at {site} for {duration} with severity {severity}/10.'
};

// Template for hair loss based on dermatology history
export const hairLossTemplate: HistoryTemplate = {
  id: 'hair-loss',
  name: 'Hair Loss History',
  description: 'Structured approach to hair loss following dermatological assessment',
  condition: 'hair loss',
  questions: [
    {
      id: 'pattern',
      category: 'chief_complaint',
      question: 'Can you describe the pattern of hair loss? Is it patchy, diffuse thinning, or receding?',
      acknowledgments: ['I understand', 'Thank you for describing that']
    },
    {
      id: 'onset',
      category: 'onset',
      question: 'When did you first notice the hair loss?',
      extractInfo: (answer) => ({ duration: answer })
    },
    {
      id: 'progression',
      category: 'character',
      question: 'Has it been getting gradually worse, staying the same, or improving?',
    },
    {
      id: 'amount',
      category: 'severity',
      question: 'How much hair would you say you\'re losing? Do you notice hair on your pillow or in the shower?',
    },
    {
      id: 'scalp_symptoms',
      category: 'associated',
      question: 'Have you noticed any scalp changes like itching, redness, scaling, or tenderness?',
    },
    {
      id: 'hair_care',
      category: 'social',
      question: 'What\'s your hair care routine? Any recent treatments, coloring, or styling changes?',
    },
    {
      id: 'stress_events',
      category: 'social',
      question: 'Have you experienced any significant stress, illness, or life events in the past 6 months?',
    },
    {
      id: 'medications',
      category: 'medications',
      question: 'Are you taking any medications or supplements?',
    },
    {
      id: 'family_hair',
      category: 'past_medical',
      question: 'Is there a family history of hair loss or baldness?',
    },
    {
      id: 'other_symptoms',
      category: 'associated',
      question: 'Have you noticed any other symptoms like fatigue, weight changes, or skin changes?',
    },
    ...ICE_QUESTIONS,
    ...CLOSING_QUESTIONS
  ],
  summaryTemplate: 'Patient presents with {pattern} hair loss for {duration}, progressively {progression}.'
};

// Template for fatigue/tiredness
export const fatigueTemplate: HistoryTemplate = {
  id: 'fatigue',
  name: 'Tiredness History',
  description: 'Systematic approach to fatigue following Geeky Medics guide',
  condition: 'fatigue',
  questions: [
    // PC/HPC - Fatigue specific questions
    {
      id: 'fatigue_nature',
      category: 'chief_complaint',
      question: 'Can you describe your tiredness? Is it physical exhaustion, mental fatigue, or both?',
    },
    {
      id: 'onset',
      category: 'onset',
      question: 'When did you first start feeling this tired?',
      extractInfo: (answer) => ({ duration: answer })
    },
    {
      id: 'pattern',
      category: 'timing',
      question: 'Is the tiredness constant throughout the day or worse at certain times?',
    },
    {
      id: 'sleep',
      category: 'associated',
      question: 'How many hours of sleep do you get? Do you feel refreshed when you wake up?',
    },
    {
      id: 'snoring',
      category: 'associated',
      question: 'Do you snore or has anyone noticed you stopping breathing during sleep?',
    },
    {
      id: 'impact',
      category: 'severity',
      question: 'How is this tiredness affecting your daily activities, work, or relationships?',
    },
    {
      id: 'mood',
      category: 'associated',
      question: 'How has your mood been? Any feelings of depression or anxiety?',
    },
    {
      id: 'other_symptoms',
      category: 'associated',
      question: 'Have you noticed any other symptoms like weight changes, fever, night sweats, or pain?',
    },
    {
      id: 'medications',
      category: 'medications',
      question: 'Are you taking any medications that might cause drowsiness?',
    },
    {
      id: 'lifestyle',
      category: 'social',
      question: 'Tell me about your lifestyle - work stress, exercise, diet, alcohol, caffeine?',
    },
    // Add comprehensive history
    ...COMPREHENSIVE_HISTORY_QUESTIONS,
    // ICE at the end
    ...ICE_QUESTIONS,
    ...CLOSING_QUESTIONS
  ],
  summaryTemplate: 'Patient reports {fatigue_nature} fatigue for {duration}, affecting daily activities.'
};

// Headache template
export const headacheTemplate: HistoryTemplate = {
  id: 'headache',
  name: 'Headache Assessment',
  description: 'Assessment for headaches, migraines, and head pain',
  condition: 'headache',
  questions: [
    {
      id: 'chief_complaint',
      category: 'chief_complaint',
      question: 'Can you describe your headache in more detail?',
      acknowledgments: ['I understand headaches can be really debilitating', 'Thank you for explaining']
    },
    {
      id: 'location',
      category: 'character',
      question: 'Where exactly in your head do you feel the pain?',
      acknowledgments: ['I see', 'That helps me understand']
    },
    {
      id: 'duration',
      category: 'onset',
      question: 'How long have you been experiencing these headaches?',
      extractInfo: (answer) => ({ duration: answer })
    },
    {
      id: 'frequency',
      category: 'timing',
      question: 'How often do you get these headaches?',
    },
    {
      id: 'character',
      category: 'character',
      question: 'What does the headache feel like? (e.g., throbbing, sharp, dull, pressure)',
    },
    {
      id: 'severity',
      category: 'severity',
      question: 'On a scale of 1-10, how severe is your headache?',
    },
    {
      id: 'onset_pattern',
      category: 'onset',
      question: 'Do the headaches come on suddenly or gradually?',
    },
    {
      id: 'triggers',
      category: 'associated',
      question: 'Have you noticed anything that triggers your headaches? (stress, foods, lights, sounds)',
    },
    {
      id: 'associated_symptoms',
      category: 'associated',
      question: 'Do you experience any other symptoms with your headaches? (nausea, vision changes, sensitivity to light/sound)',
    },
    {
      id: 'relieving_factors',
      category: 'character',
      question: 'What helps relieve your headaches?',
    },
    {
      id: 'impact',
      category: 'severity',
      question: 'How are these headaches affecting your daily life?',
    },
    {
      id: 'previous_headaches',
      category: 'past_medical',
      question: 'Have you had problems with headaches before? Are these different?',
    },
    {
      id: 'medications_tried',
      category: 'medications',
      question: 'Have you taken anything for the headaches? Did it help?',
    },
    // Add comprehensive history
    ...COMPREHENSIVE_HISTORY_QUESTIONS,
    // ICE at the end
    ...ICE_QUESTIONS,
    ...CLOSING_QUESTIONS
  ],
  summaryTemplate: 'Patient presents with {character} headache in {location} for {duration}, severity {severity}/10, triggered by {triggers}.'
};

// Respiratory template for breathing issues
export const respiratoryTemplate: HistoryTemplate = {
  id: 'respiratory',
  name: 'Respiratory Assessment',
  description: 'Assessment for breathing difficulties, cough, and respiratory symptoms',
  condition: 'breathing',
  questions: [
    {
      id: 'chief_complaint',
      category: 'chief_complaint',
      question: 'Can you describe your breathing difficulty in more detail?',
      acknowledgments: ['I understand how concerning breathing problems can be', 'Thank you for explaining']
    },
    {
      id: 'duration',
      category: 'onset',
      question: 'How long have you been experiencing these breathing difficulties?',
      extractInfo: (answer) => ({ duration: answer })
    },
    {
      id: 'onset',
      category: 'onset',
      question: 'Did your breathing problems start suddenly or gradually?',
    },
    {
      id: 'severity',
      category: 'severity',
      question: 'On a scale of 1-10, how severe is your shortness of breath?',
    },
    {
      id: 'triggers',
      category: 'associated',
      question: 'What triggers or worsens your breathing difficulties? (e.g., exercise, cold air, allergens, lying down)',
    },
    {
      id: 'relieving',
      category: 'character',
      question: 'What helps improve your breathing? (e.g., sitting upright, using inhalers, rest)',
    },
    {
      id: 'associated_respiratory',
      category: 'associated',
      question: 'Do you have any cough, wheeze, chest tightness, or sputum production?',
    },
    {
      id: 'nocturnal',
      category: 'timing',
      question: 'Do you wake up at night struggling to breathe or needing to sit up?',
    },
    {
      id: 'exercise_tolerance',
      category: 'severity',
      question: 'How far can you walk before getting short of breath? Can you climb stairs?',
    },
    {
      id: 'previous_diagnosis',
      category: 'past_medical',
      question: 'Have you been diagnosed with asthma, COPD, or other lung conditions?',
    },
    {
      id: 'inhaler_use',
      category: 'medications',
      question: 'Do you use any inhalers? If yes, which ones and how often?',
    },
    {
      id: 'smoking_history',
      category: 'social',
      question: 'Do you smoke or have you smoked in the past? If yes, for how long?',
    },
    {
      id: 'occupational',
      category: 'social',
      question: 'Have you been exposed to dust, chemicals, or fumes at work or home?',
    },
    // Add comprehensive history
    ...COMPREHENSIVE_HISTORY_QUESTIONS,
    // ICE at the end
    ...ICE_QUESTIONS,
    ...CLOSING_QUESTIONS
  ],
  summaryTemplate: 'Patient presents with {chief_complaint} for {duration}, severity {severity}/10, triggered by {triggers}.'
};

// Mental health template
export const mentalHealthTemplate: HistoryTemplate = {
  id: 'mental-health',
  name: 'Mental Health Assessment',
  description: 'Sensitive approach to depression and anxiety',
  condition: 'mental health',
  questions: [
    {
      id: 'mood_description',
      category: 'chief_complaint',
      question: 'Can you tell me how you\'ve been feeling emotionally?',
      acknowledgments: ['Thank you for sharing that with me', 'I appreciate you opening up']
    },
    {
      id: 'duration',
      category: 'onset',
      question: 'How long have you been feeling this way?',
      extractInfo: (answer) => ({ duration: answer })
    },
    {
      id: 'triggers',
      category: 'timing',
      question: 'Was there anything that triggered these feelings or did they come on gradually?',
    },
    {
      id: 'mood_pattern',
      category: 'timing',
      question: 'How is your mood throughout the day? Are there times when you feel better or worse?',
    },
    {
      id: 'sleep',
      category: 'associated',
      question: 'How has your sleep been? Any trouble falling asleep or waking early?',
    },
    {
      id: 'appetite',
      category: 'associated',
      question: 'Have you noticed any changes in your appetite or weight?',
    },
    {
      id: 'energy',
      category: 'associated',
      question: 'How are your energy levels and motivation?',
    },
    {
      id: 'concentration',
      category: 'associated',
      question: 'Are you able to concentrate on things like work or reading?',
    },
    {
      id: 'enjoyment',
      category: 'severity',
      question: 'Are you still able to enjoy things you normally would?',
    },
    {
      id: 'support',
      category: 'social',
      question: 'Do you have support from family or friends?',
    },
    {
      id: 'coping',
      category: 'social',
      question: 'What strategies have you tried to help with how you\'re feeling?',
    },
    {
      id: 'safety',
      category: 'severity',
      question: 'Have you had any thoughts of harming yourself?',
      skipIf: (history) => history.metadata?.redFlag?.detected === true
    },
    ...ICE_QUESTIONS
  ],
  summaryTemplate: 'Patient experiencing {mood_description} for {duration} with impact on sleep, appetite, and daily functioning.'
};

// Eye symptoms template
export const eyeSymptomsTemplate: HistoryTemplate = {
  id: 'eye-symptoms',
  name: 'Eye Symptoms Assessment',
  description: 'Comprehensive assessment for eye-related complaints',
  condition: 'eye symptoms',
  questions: [
    {
      id: 'chief_complaint',
      category: 'chief_complaint',
      question: 'What specific eye symptoms are you experiencing?',
      followUp: ['Can you describe exactly what you\'re feeling in your eyes?'],
      acknowledgments: ['I understand you\'re having eye symptoms']
    },
    {
      id: 'which_eye',
      category: 'character',
      question: 'Is this affecting one eye or both eyes?',
      acknowledgments: ['I note this is affecting']
    },
    {
      id: 'pain_character',
      category: 'character',
      question: 'Can you describe the type of discomfort? (burning, itching, sharp pain, aching, foreign body sensation)',
      acknowledgments: ['I understand you\'re experiencing']
    },
    {
      id: 'vision_changes',
      category: 'associated',
      question: 'Have you noticed any changes in your vision? (blurring, double vision, floaters, flashing lights)',
      acknowledgments: ['I understand about your vision']
    },
    {
      id: 'discharge',
      category: 'associated',
      question: 'Is there any discharge or excessive tearing from your eyes?',
      acknowledgments: ['I note the discharge information']
    },
    {
      id: 'redness',
      category: 'associated',
      question: 'Are your eyes red or bloodshot?',
      acknowledgments: ['I understand about the redness']
    },
    {
      id: 'light_sensitivity',
      category: 'associated',
      question: 'Are you sensitive to light?',
      acknowledgments: ['I note your light sensitivity']
    },
    ...COMPREHENSIVE_HISTORY_QUESTIONS.filter(q => 
      ['duration', 'onset', 'severity', 'triggers', 'relieving_factors', 
       'dh_current_medications', 'dh_allergies', 'pmh_conditions'].includes(q.id)
    ),
    {
      id: 'contact_lenses',
      category: 'social',
      question: 'Do you wear contact lenses?',
      acknowledgments: ['I note your contact lens use']
    },
    {
      id: 'eye_history',
      category: 'past_medical',
      question: 'Do you have any history of eye problems? (glaucoma, cataracts, previous infections)',
      acknowledgments: ['I understand your eye history']
    },
    ...ICE_QUESTIONS,
    ...CLOSING_QUESTIONS
  ],
  summaryTemplate: 'Patient presents with {pain_character} in {which_eye} for {duration}, with {vision_changes}.'
};

// General template for non-specific presentations
export const generalTemplate: HistoryTemplate = {
  id: 'general',
  name: 'General Medical History',
  description: 'Comprehensive history for varied presentations',
  condition: 'general',
  questions: [
    // PC - Presenting Complaint
    {
      id: 'chief_complaint',
      category: 'chief_complaint',
      question: 'Can you tell me more about what\'s been troubling you?',
      acknowledgments: ['I understand', 'Thank you for explaining']
    },
    // HPC - History of Presenting Complaint
    {
      id: 'duration',
      category: 'onset',
      question: 'How long has this been going on?',
      extractInfo: (answer) => ({ duration: answer })
    },
    {
      id: 'onset',
      category: 'onset',
      question: 'Did it start suddenly or come on gradually?',
    },
    {
      id: 'severity',
      category: 'severity',
      question: 'How much is this affecting your daily life?',
      skipIf: (history) => !history.chiefComplaint?.toLowerCase().includes('pain')
    },
    {
      id: 'pattern',
      category: 'timing',
      question: 'Have you noticed any pattern to when it occurs or what makes it better or worse?',
    },
    {
      id: 'associated',
      category: 'associated',
      question: 'Are there any other symptoms you\'ve noticed?',
    },
    {
      id: 'tried',
      category: 'social',
      question: 'Have you tried anything to help with this? Did it work?',
    },
    // Add comprehensive history questions
    ...COMPREHENSIVE_HISTORY_QUESTIONS,
    // ICE questions at the end
    ...ICE_QUESTIONS,
    ...CLOSING_QUESTIONS
  ],
  summaryTemplate: 'Patient presents with {chief_complaint} for {duration}.'
};

// Import urinary template
import { urinaryTemplate } from './urinary-symptoms-template';

// Export all templates
export const MEDICAL_HISTORY_TEMPLATES = [
  chestPainTemplate,
  headacheTemplate,
  respiratoryTemplate,
  hairLossTemplate,
  fatigueTemplate,
  mentalHealthTemplate,
  eyeSymptomsTemplate,
  urinaryTemplate,
  generalTemplate
];

// Helper to get template by ID
export function getTemplateById(id: string): HistoryTemplate | undefined {
  return MEDICAL_HISTORY_TEMPLATES.find(t => t.id === id);
}