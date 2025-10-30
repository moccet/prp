import { HistoryTemplate } from '@/lib/chatbot/types';

export const medicalHistoryTemplates: HistoryTemplate[] = [
  // Skin condition template
  {
    id: 'skin',
    name: 'Skin Condition Assessment',
    description: 'Comprehensive skin problem history',
    condition: 'skin',
    questions: [
      {
        id: 'skin_issue',
        category: 'chief_complaint',
        question: 'Can you describe the skin issue you\'re experiencing? What does it look like?'
      },
      {
        id: 'skin_location',
        category: 'character',
        question: 'Where on your body is this occurring? Is it in one area or multiple areas?'
      },
      {
        id: 'skin_duration',
        category: 'onset',
        question: 'How long have you had this skin condition?',
        extractInfo: (answer) => ({ duration: answer })
      },
      {
        id: 'skin_triggers',
        category: 'timing',
        question: 'Have you noticed anything that makes it better or worse? (like certain foods, stress, weather, products)'
      },
      {
        id: 'skin_symptoms',
        category: 'associated',
        question: 'Are you experiencing any itching, pain, burning, or other symptoms with this?'
      },
      {
        id: 'skin_treatments',
        category: 'past_medical',
        question: 'Have you tried any treatments or remedies for this? If so, what helped or didn\'t help?'
      },
      {
        id: 'skin_history',
        category: 'past_medical',
        question: 'Do you have any history of skin conditions, allergies, or eczema?'
      }
    ],
    summaryTemplate: 'Patient presents with {description} affecting {location} for {duration}.'
  },

  // Weight management template
  {
    id: 'weight',
    name: 'Weight Management Assessment',
    description: 'Weight loss and metabolic health history',
    condition: 'weight',
    questions: [
      {
        id: 'weight_goal',
        category: 'chief_complaint',
        question: 'What are your weight management goals? Are you looking to lose weight, gain weight, or maintain?'
      },
      {
        id: 'weight_history',
        category: 'past_medical',
        question: 'Can you tell me about your weight history? Have you experienced significant weight changes before?'
      },
      {
        id: 'weight_current',
        category: 'character',
        question: 'What is your current weight and height? When did you last weigh yourself?'
      },
      {
        id: 'weight_diet',
        category: 'social',
        question: 'Can you describe your typical daily eating patterns? What does a normal day of meals look like for you?'
      },
      {
        id: 'weight_activity',
        category: 'social',
        question: 'What\'s your current activity level? Do you exercise regularly?'
      },
      {
        id: 'weight_challenges',
        category: 'associated',
        question: 'What challenges have you faced with weight management? (stress eating, time constraints, medical conditions, etc.)'
      },
      {
        id: 'weight_medical',
        category: 'past_medical',
        question: 'Do you have any medical conditions that affect your weight? (thyroid, diabetes, PCOS, etc.)'
      },
      {
        id: 'weight_medications',
        category: 'medications',
        question: 'Are you taking any medications that might affect your weight or appetite?'
      }
    ],
    summaryTemplate: 'Patient seeking weight management support with goal to {goal}. Current weight: {current}.'
  },

  // Fatigue template
  {
    id: 'fatigue',
    name: 'Fatigue Assessment',
    description: 'Energy and fatigue evaluation',
    condition: 'fatigue',
    questions: [
      {
        id: 'fatigue_description',
        category: 'chief_complaint',
        question: 'How would you describe your fatigue? Is it physical tiredness, mental exhaustion, or both?'
      },
      {
        id: 'fatigue_duration',
        category: 'onset',
        question: 'How long have you been experiencing this fatigue?',
        extractInfo: (answer) => ({ duration: answer })
      },
      {
        id: 'fatigue_pattern',
        category: 'timing',
        question: 'Is your fatigue constant or does it come and go? Is it worse at certain times of day?'
      },
      {
        id: 'fatigue_sleep',
        category: 'associated',
        question: 'How many hours of sleep do you get per night? Do you feel rested when you wake up?'
      },
      {
        id: 'fatigue_impact',
        category: 'severity',
        question: 'How is this fatigue affecting your daily activities, work, or social life?'
      },
      {
        id: 'fatigue_symptoms',
        category: 'associated',
        question: 'Are you experiencing any other symptoms? (headaches, muscle aches, difficulty concentrating, mood changes)'
      },
      {
        id: 'fatigue_stress',
        category: 'social',
        question: 'How would you describe your current stress levels? Any major life changes recently?'
      }
    ],
    summaryTemplate: 'Patient reports {description} fatigue for {duration} affecting daily activities.'
  },

  // Hair loss template
  {
    id: 'hair',
    name: 'Hair Loss Assessment',
    description: 'Hair loss and scalp health evaluation',
    condition: 'hair',
    questions: [
      {
        id: 'hair_pattern',
        category: 'chief_complaint',
        question: 'Can you describe the pattern of hair loss you\'re experiencing? Is it thinning all over, patches, or receding?'
      },
      {
        id: 'hair_duration',
        category: 'onset',
        question: 'When did you first notice the hair loss? Has it been gradual or sudden?',
        extractInfo: (answer) => ({ duration: answer })
      },
      {
        id: 'hair_amount',
        category: 'severity',
        question: 'How much hair would you estimate you\'re losing daily? Do you notice hair on your pillow or in the shower?'
      },
      {
        id: 'hair_scalp',
        category: 'associated',
        question: 'Have you noticed any scalp changes? (itching, redness, flaking, tenderness)'
      },
      {
        id: 'hair_stress',
        category: 'social',
        question: 'Have you experienced any significant stress, illness, or life changes in the past 6 months?'
      },
      {
        id: 'hair_family',
        category: 'past_medical',
        question: 'Is there a family history of hair loss? If so, what pattern did it follow?'
      },
      {
        id: 'hair_treatments',
        category: 'past_medical',
        question: 'What hair care routine do you follow? Any recent chemical treatments, new products, or styling changes?'
      }
    ],
    summaryTemplate: 'Patient experiencing {pattern} hair loss for {duration}.'
  },

  // General wellness/preventive template
  {
    id: 'wellness',
    name: 'Wellness Check',
    description: 'General health and wellness assessment',
    condition: 'wellness',
    questions: [
      {
        id: 'wellness_goals',
        category: 'chief_complaint',
        question: 'What are your main health and wellness goals? What would you like to improve or maintain?'
      },
      {
        id: 'wellness_concerns',
        category: 'chief_complaint',
        question: 'Do you have any specific health concerns or areas you\'d like to focus on?'
      },
      {
        id: 'wellness_energy',
        category: 'character',
        question: 'How would you rate your overall energy levels and vitality on a scale of 1-10?'
      },
      {
        id: 'wellness_lifestyle',
        category: 'social',
        question: 'Tell me about your lifestyle - work schedule, stress levels, and work-life balance.'
      },
      {
        id: 'wellness_nutrition',
        category: 'social',
        question: 'How would you describe your current nutrition and eating habits?'
      },
      {
        id: 'wellness_exercise',
        category: 'social',
        question: 'What does your physical activity look like? Any regular exercise or movement?'
      },
      {
        id: 'wellness_prevention',
        category: 'past_medical',
        question: 'When was your last general health check-up? Are you up to date with preventive screenings?'
      }
    ],
    summaryTemplate: 'Patient seeking wellness optimization with focus on {goals}.'
  }
];

// Helper function to get template by condition
export function getTemplateByCondition(condition: string): HistoryTemplate | undefined {
  return medicalHistoryTemplates.find(t => t.condition === condition);
}

// Helper function to get all available templates
export function getAllTemplates(): HistoryTemplate[] {
  return medicalHistoryTemplates;
}