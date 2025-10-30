import { HistoryTemplate } from '../types';
import { COMPREHENSIVE_HISTORY_QUESTIONS } from './comprehensive-history';

export const urinaryTemplate: HistoryTemplate = {
  id: 'urinary',
  name: 'Urinary Symptoms Assessment',
  category: 'urology',
  description: 'Assessment for urinary symptoms and bladder issues',
  tags: ['pain when urinating', 'dysuria', 'uti', 'bladder', 'urinary symptoms'],
  
  questions: [
    {
      id: 'chief_complaint',
      category: 'chief_complaint',
      question: 'Can you describe your urinary symptoms in more detail?',
      followUp: ['What exactly happens when you urinate?'],
      acknowledgments: ['I understand you have pain when urinating']
    },
    {
      id: 'pain_location',
      category: 'character',
      question: 'Where exactly do you feel the pain? (at the start of urination, during, at the end, or in your lower abdomen?)',
      acknowledgments: ['I see where you\'re feeling the pain']
    },
    {
      id: 'pain_character',
      category: 'character',
      question: 'How would you describe the pain? (burning, stinging, sharp, dull ache)',
      acknowledgments: ['I understand the type of pain']
    },
    {
      id: 'frequency',
      category: 'associated',
      question: 'How often are you needing to pass urine? More than usual?',
      acknowledgments: ['I note the frequency']
    },
    {
      id: 'urgency',
      category: 'associated',
      question: 'Do you feel a sudden, urgent need to urinate?',
      acknowledgments: ['I understand about the urgency']
    },
    {
      id: 'volume',
      category: 'associated',
      question: 'Are you passing normal amounts of urine or just small amounts?',
      acknowledgments: ['I see']
    },
    {
      id: 'blood',
      category: 'associated',
      question: 'Have you noticed any blood in your urine?',
      acknowledgments: ['I understand']
    },
    {
      id: 'discharge',
      category: 'associated',
      question: 'Have you noticed any unusual discharge?',
      acknowledgments: ['I note that']
    },
    {
      id: 'fever',
      category: 'associated',
      question: 'Have you had any fever or chills?',
      acknowledgments: ['I understand']
    },
    {
      id: 'back_pain',
      category: 'associated',
      question: 'Do you have any pain in your back or sides?',
      acknowledgments: ['I see']
    },
    // Include standard history questions
    ...COMPREHENSIVE_HISTORY_QUESTIONS.filter(q => 
      ['duration', 'onset', 'severity', 'pattern', 'tried',
       'pmh_conditions', 'pmh_hospitalizations',
       'dh_current_medications', 'dh_allergies',
       'sh_occupation', 'sh_smoking', 'sh_alcohol',
       'ideas', 'concerns', 'expectations'].includes(q.id)
    )
  ],
  
  redFlags: [
    'blood in urine',
    'fever with urinary symptoms',
    'severe flank pain',
    'unable to pass urine',
    'severe abdominal pain'
  ],
  
  commonConditions: [
    'urinary tract infection',
    'cystitis',
    'kidney stones',
    'prostatitis',
    'urethritis'
  ]
};