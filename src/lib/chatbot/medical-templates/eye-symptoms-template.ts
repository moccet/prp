import { HistoryTemplate } from '../types';

export const eyeSymptomsTemplate: HistoryTemplate = {
  id: 'eye-symptoms',
  name: 'Eye Symptoms Assessment',
  category: 'ophthalmology',
  description: 'Comprehensive assessment for eye-related complaints',
  tags: ['eyes', 'vision', 'ocular', 'eye pain', 'blurred vision', 'red eye'],
  
  questions: [
    {
      id: 'chief_complaint',
      category: 'chief_complaint',
      question: 'What specific eye symptoms are you experiencing?',
      followUp: ['Can you describe exactly what you\'re feeling in your eyes?'],
      acknowledgments: ['I understand you\'re having eye symptoms']
    },
    {
      id: 'duration',
      category: 'timing',
      question: 'How long have your eye symptoms been present?',
      acknowledgments: ['I see this has been going on for']
    },
    {
      id: 'onset',
      category: 'onset',
      question: 'Did your eye symptoms start suddenly or gradually?',
      acknowledgments: ['I understand they started']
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
    {
      id: 'triggers',
      category: 'timing',
      question: 'Does anything make your eye symptoms worse? (reading, screens, bright lights, wind)',
      acknowledgments: ['I understand these triggers']
    },
    {
      id: 'relieving_factors',
      category: 'timing',
      question: 'Does anything help relieve your eye symptoms?',
      acknowledgments: ['I note what helps']
    },
    {
      id: 'recent_injury',
      category: 'past_medical',
      question: 'Have you had any recent eye injury or foreign body in your eye?',
      acknowledgments: ['I understand about the injury']
    },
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
    {
      id: 'medications',
      category: 'medications',
      question: 'Are you currently using any eye drops or taking any medications?',
      acknowledgments: ['I\'ve noted your medications']
    },
    {
      id: 'allergies',
      category: 'allergies',
      question: 'Do you have any known allergies, especially seasonal allergies?',
      acknowledgments: ['I understand about your allergies']
    },
    {
      id: 'systemic_symptoms',
      category: 'systems_review',
      question: 'Are you experiencing any other symptoms? (headache, fever, nausea)',
      acknowledgments: ['I note these additional symptoms']
    }
  ],
  
  redFlags: [
    'sudden vision loss',
    'severe eye pain',
    'eye injury',
    'chemical in eye',
    'flashing lights with vision loss',
    'curtain over vision',
    'severe headache with eye pain'
  ],
  
  commonConditions: [
    'conjunctivitis',
    'dry eyes',
    'eye strain',
    'allergic conjunctivitis',
    'foreign body',
    'corneal abrasion',
    'uveitis',
    'glaucoma'
  ]
};