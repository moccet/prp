// Enhanced type definitions for comprehensive medical ontology

export type MedicalSystem = 
  | 'respiratory' 
  | 'cardiovascular' 
  | 'neurological' 
  | 'gastrointestinal' 
  | 'musculoskeletal'
  | 'dermatological'
  | 'psychiatric'
  | 'endocrine'
  | 'infectious'
  | 'urological'
  | 'reproductive'
  | 'hematologic'
  | 'ophthalmologic'
  | 'otolaryngologic'
  | 'immunologic'
  | 'general';

export type UrgencyLevel = 'routine' | 'urgent' | 'emergent';

export type SymptomSeverity = 'mild' | 'moderate' | 'severe' | 'critical';

export type TemporalPattern = string;

export type MedicalSpecialty = string;

export interface SymptomCharacteristics {
  quality?: string[];          // Sharp, dull, burning, throbbing, etc.
  location?: string[];         // Specific body parts
  radiation?: string[];        // Where pain/sensation spreads
  timing?: TemporalPattern[];  // When it occurs
  triggers?: string[];         // What makes it worse
  relievers?: string[];        // What makes it better
  severity?: SymptomSeverity | string[];  // Default severity or severity options
  pattern?: string[];          // Pattern characteristics
  distribution?: string[];     // Distribution characteristics
  type?: string[];             // Type characteristics
  relief?: string[];           // Relief methods
  number?: string[];           // Number/quantity
  frequency?: string[];        // Frequency patterns
  duration?: string[];         // Duration patterns
  extent?: string[];           // Extent/scope
  [key: string]: any;          // Allow additional properties
}

export interface ClinicalFlags {
  isRedFlag: boolean;          // Requires immediate attention
  isYellowFlag: boolean;       // Requires prompt evaluation
  isPediatricConcern: boolean; // Special consideration for children
  isGeriatricConcern: boolean; // Special consideration for elderly
  isPregnancyConcern: boolean; // Special consideration for pregnancy
}

export interface SymptomNode {
  id: string;
  primaryTerms: string[];           // Main medical terms
  patientTerms: string[];          // Common patient descriptions
  medicalSynonyms: string[];       // Acceptable medical alternatives
  commonMisspellings?: string[];   // Common spelling errors
  
  relationships: {
    isSubtypeOf?: string[];        // Parent symptoms
    hasSubtypes?: string[];        // Child symptoms
    associatedWith?: string[];     // Commonly co-occurring
    differentialFrom: string[];    // Must distinguish from (critical!)
    redFlagCombos?: string[][];    // Dangerous combinations
    oppositeOf?: string[];         // Mutually exclusive
    progressionTo?: string[];      // Can develop into
  };
  
  clinicalContext: {
    systems: MedicalSystem[];      // Body systems affected
    urgency: UrgencyLevel;         // Default urgency level
    specialtyReferral?: MedicalSpecialty[];
    characteristics?: SymptomCharacteristics;
    flags?: ClinicalFlags;
  };
  
  validationRules: {
    cannotCoexistWith?: string[];  // Mutually exclusive symptoms
    requiresFollowUp: string[];    // Questions that must be asked
    mustSpecify?: string[];        // Required details
    ageRestrictions?: {            // Age-specific considerations
      minAge?: number;
      maxAge?: number;
      note?: string;
    };
  };
  
  educationalNotes?: {
    patientEducation?: string;     // What patients should know
    clinicalPearls?: string;       // Important clinical notes
  };
}

// Comprehensive symptom ontology
export const SYMPTOM_ONTOLOGY: Record<string, SymptomNode> = {
  // ===== RESPIRATORY SYMPTOMS =====
  'cough': {
    id: 'symptom_cough',
    primaryTerms: ['cough'],
    patientTerms: ['coughing', 'hacking', 'barking cough', 'chesty cough', 'dry cough', 'wet cough', 'persistent cough', 'chronic cough', 'smoker\'s cough', 'tickly cough'],
    medicalSynonyms: ['tussis'],
    commonMisspellings: ['coff', 'cogh', 'caugh', 'cauf'],
    
    relationships: {
      isSubtypeOf: ['respiratory_symptoms'],
      hasSubtypes: ['dry_cough', 'productive_cough', 'chronic_cough', 'hemoptysis'],
      associatedWith: ['sore_throat', 'runny_nose', 'fever', 'chest_congestion'],
      differentialFrom: ['breathing_difficulty', 'shortness_of_breath', 'wheezing', 'stridor', 'choking'],
      redFlagCombos: [
        ['cough', 'blood'],
        ['cough', 'weight_loss', 'night_sweats'],
        ['cough', 'chest_pain', 'fever', 'shortness_of_breath']
      ]
    },
    
    clinicalContext: {
      systems: ['respiratory', 'infectious'],
      urgency: 'routine',
      specialtyReferral: ['pulmonology'],
      characteristics: {
        quality: ['dry', 'productive', 'barking', 'hacking'],
        timing: ['acute', 'chronic', 'intermittent'],
        triggers: ['cold_air', 'exercise', 'allergens', 'lying_down']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['duration', 'character', 'sputum_color', 'blood_presence', 'triggers', 'timing']
    }
  },
  
  'hemoptysis': {
    id: 'symptom_hemoptysis',
    primaryTerms: ['hemoptysis', 'coughing up blood'],
    patientTerms: ['blood in spit', 'coughing blood', 'bloody phlegm', 'pink frothy sputum'],
    medicalSynonyms: ['blood-tinged sputum'],
    
    relationships: {
      isSubtypeOf: ['cough', 'respiratory_symptoms'],
      differentialFrom: ['hematemesis', 'epistaxis'],
      redFlagCombos: [
        ['hemoptysis', 'chest_pain'],
        ['hemoptysis', 'weight_loss'],
        ['hemoptysis', 'night_sweats']
      ]
    },
    
    clinicalContext: {
      systems: ['respiratory', 'cardiovascular'],
      urgency: 'urgent',
      specialtyReferral: ['pulmonology', 'emergency_medicine'],
      flags: {
        isRedFlag: true,
        isYellowFlag: false,
        isPediatricConcern: true,
        isGeriatricConcern: true,
        isPregnancyConcern: true
      }
    },
    
    validationRules: {
      requiresFollowUp: ['amount', 'frequency', 'appearance', 'associated_symptoms']
    }
  },
  
  'breathing_difficulty': {
    id: 'symptom_breathing_difficulty',
    primaryTerms: ['breathing difficulty', 'difficulty breathing', 'respiratory distress'],
    patientTerms: ['hard to breathe', 'can\'t breathe', 'trouble breathing', 'breathless', 'air hunger', 'suffocating'],
    medicalSynonyms: ['dyspnea', 'respiratory distress', 'labored breathing'],
    
    relationships: {
      isSubtypeOf: ['respiratory_symptoms'],
      hasSubtypes: ['acute_dyspnea', 'chronic_dyspnea', 'exertional_dyspnea', 'orthopnea', 'paroxysmal_nocturnal_dyspnea'],
      associatedWith: ['chest_pain', 'anxiety', 'fatigue', 'wheezing', 'cyanosis'],
      differentialFrom: ['cough', 'hyperventilation', 'anxiety', 'shortness_of_breath'],
      redFlagCombos: [
        ['breathing_difficulty', 'chest_pain'],
        ['breathing_difficulty', 'blue_lips'],
        ['breathing_difficulty', 'confusion'],
        ['breathing_difficulty', 'stridor']
      ]
    },
    
    clinicalContext: {
      systems: ['respiratory', 'cardiovascular'],
      urgency: 'urgent',
      specialtyReferral: ['pulmonology', 'cardiology', 'emergency_medicine'],
      characteristics: {
        timing: ['acute', 'chronic', 'progressive'],
        triggers: ['exertion', 'lying_flat', 'allergens', 'anxiety']
      },
      flags: {
        isRedFlag: true,
        isYellowFlag: false,
        isPediatricConcern: true,
        isGeriatricConcern: true,
        isPregnancyConcern: true
      }
    },
    
    validationRules: {
      requiresFollowUp: ['onset', 'severity', 'triggers', 'position', 'associated_symptoms', 'ability_to_speak_in_sentences']
    }
  },
  
  'wheezing': {
    id: 'symptom_wheezing',
    primaryTerms: ['wheezing'],
    patientTerms: ['whistling breathing', 'noisy breathing', 'squeaky breathing', 'musical breathing'],
    medicalSynonyms: ['sibilant rhonchi', 'expiratory wheeze'],
    
    relationships: {
      isSubtypeOf: ['respiratory_symptoms'],
      associatedWith: ['asthma', 'copd', 'allergic_reaction', 'bronchitis'],
      differentialFrom: ['stridor', 'rhonchi', 'normal_breathing'],
      redFlagCombos: [
        ['wheezing', 'sudden_onset', 'no_prior_history'],
        ['wheezing', 'facial_swelling', 'rash']
      ]
    },
    
    clinicalContext: {
      systems: ['respiratory'],
      urgency: 'urgent',
      specialtyReferral: ['pulmonology', 'emergency_medicine'],
      characteristics: {
        quality: ['high_pitched', 'musical', 'expiratory', 'inspiratory'],
        timing: ['intermittent', 'constant'],
        triggers: ['exercise', 'allergens', 'cold_air', 'stress']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['onset', 'triggers', 'prior_history', 'medications', 'associated_symptoms']
    }
  },
  
  'stridor': {
    id: 'symptom_stridor',
    primaryTerms: ['stridor'],
    patientTerms: ['harsh breathing', 'noisy breathing', 'crowing sound'],
    medicalSynonyms: ['inspiratory stridor', 'biphasic stridor'],
    
    relationships: {
      isSubtypeOf: ['respiratory_symptoms'],
      differentialFrom: ['wheezing', 'snoring', 'normal_breathing'],
      redFlagCombos: [
        ['stridor', 'drooling', 'difficulty_swallowing'],
        ['stridor', 'fever', 'toxic_appearance']
      ]
    },
    
    clinicalContext: {
      systems: ['respiratory'],
      urgency: 'emergent',
      specialtyReferral: ['emergency_medicine', 'otolaryngology'],
      flags: {
        isRedFlag: true,
        isYellowFlag: false,
        isPediatricConcern: true,
        isGeriatricConcern: false,
        isPregnancyConcern: false
      }
    },
    
    validationRules: {
      requiresFollowUp: ['onset', 'progression', 'associated_symptoms', 'possible_foreign_body']
    }
  },
  
  // ===== CARDIOVASCULAR SYMPTOMS =====
  'chest_pain': {
    id: 'symptom_chest_pain',
    primaryTerms: ['chest pain'],
    patientTerms: ['chest hurts', 'pain in chest', 'chest discomfort', 'tightness in chest', 'pressure in chest', 'chest ache', 'squeezing in chest', 'elephant on chest'],
    medicalSynonyms: ['thoracic pain', 'angina', 'precordial pain'],
    
    relationships: {
      isSubtypeOf: ['cardiovascular_symptoms', 'pain_symptoms'],
      hasSubtypes: ['angina', 'pleuritic_chest_pain', 'musculoskeletal_chest_pain'],
      associatedWith: ['shortness_of_breath', 'sweating', 'nausea', 'arm_pain', 'jaw_pain'],
      differentialFrom: ['heartburn', 'muscle_pain', 'rib_pain', 'abdominal_pain'],
      redFlagCombos: [
        ['chest_pain', 'shortness_of_breath', 'sweating'],
        ['chest_pain', 'jaw_pain', 'arm_pain'],
        ['chest_pain', 'sudden_onset', 'tearing_sensation']
      ]
    },
    
    clinicalContext: {
      systems: ['cardiovascular', 'respiratory', 'musculoskeletal'],
      urgency: 'emergent',
      specialtyReferral: ['emergency_medicine', 'cardiology'],
      characteristics: {
        quality: ['crushing', 'squeezing', 'sharp', 'burning', 'aching'],
        location: ['substernal', 'left_chest', 'right_chest', 'epigastric'],
        radiation: ['left_arm', 'jaw', 'back', 'neck'],
        timing: ['constant', 'intermittent', 'exertional']
      },
      flags: {
        isRedFlag: true,
        isYellowFlag: false,
        isPediatricConcern: false,
        isGeriatricConcern: true,
        isPregnancyConcern: true
      }
    },
    
    validationRules: {
      requiresFollowUp: ['character', 'location', 'radiation', 'triggers', 'duration', 'relieving_factors', 'associated_symptoms']
    }
  },
  
  'palpitations': {
    id: 'symptom_palpitations',
    primaryTerms: ['palpitations', 'heart palpitations'],
    patientTerms: ['heart racing', 'heart pounding', 'heart fluttering', 'skipped beats', 'irregular heartbeat', 'heart jumping'],
    medicalSynonyms: ['cardiac arrhythmia awareness', 'heart rhythm disturbance'],
    
    relationships: {
      isSubtypeOf: ['cardiovascular_symptoms'],
      associatedWith: ['anxiety', 'hyperthyroidism', 'caffeine_intake', 'dehydration'],
      differentialFrom: ['chest_pain', 'anxiety', 'panic_attack'],
      redFlagCombos: [
        ['palpitations', 'chest_pain', 'shortness_of_breath'],
        ['palpitations', 'syncope'],
        ['palpitations', 'family_history_sudden_death']
      ]
    },
    
    clinicalContext: {
      systems: ['cardiovascular'],
      urgency: 'urgent',
      specialtyReferral: ['cardiology'],
      characteristics: {
        quality: ['fast', 'slow', 'irregular', 'skipping'],
        timing: ['intermittent', 'constant', 'positional'],
        triggers: ['caffeine', 'stress', 'exercise', 'rest']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['frequency', 'duration', 'triggers', 'associated_symptoms', 'caffeine_intake', 'medications']
    }
  },
  
  'edema': {
    id: 'symptom_edema',
    primaryTerms: ['edema', 'swelling'],
    patientTerms: ['puffy', 'swollen', 'fluid retention', 'water retention', 'bloated ankles'],
    medicalSynonyms: ['peripheral edema', 'dependent edema', 'pitting edema'],
    
    relationships: {
      isSubtypeOf: ['cardiovascular_symptoms', 'general_symptoms'],
      hasSubtypes: ['peripheral_edema', 'pulmonary_edema', 'cerebral_edema'],
      associatedWith: ['heart_failure', 'kidney_disease', 'liver_disease', 'venous_insufficiency'],
      differentialFrom: ['cellulitis', 'lymphedema', 'lipedema'],
      redFlagCombos: [
        ['edema', 'shortness_of_breath', 'chest_pain'],
        ['edema', 'sudden_onset', 'unilateral']
      ]
    },
    
    clinicalContext: {
      systems: ['cardiovascular', 'urological'],
      urgency: 'routine',
      specialtyReferral: ['cardiology', 'nephrology'],
      characteristics: {
        location: ['ankles', 'legs', 'feet', 'hands', 'face', 'abdomen'],
        quality: ['pitting', 'non_pitting', 'bilateral', 'unilateral']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['location', 'onset', 'progression', 'timing', 'associated_symptoms', 'medications']
    }
  },
  
  // ===== NEUROLOGICAL SYMPTOMS =====
  'headache': {
    id: 'symptom_headache',
    primaryTerms: ['headache'],
    patientTerms: ['head hurts', 'head pain', 'my head is killing me', 'splitting headache', 'pounding head'],
    medicalSynonyms: ['cephalgia', 'cephalalgia'],
    commonMisspellings: ['headace', 'hedache', 'headach'],
    
    relationships: {
      isSubtypeOf: ['neurological_symptoms', 'pain_symptoms'],
      hasSubtypes: ['tension_headache', 'migraine', 'cluster_headache', 'thunderclap_headache'],
      associatedWith: ['stress', 'dehydration', 'eye_strain', 'neck_pain'],
      differentialFrom: ['dizziness', 'confusion', 'vertigo', 'lightheadedness', 'sinus_pressure'],
      redFlagCombos: [
        ['headache', 'sudden_onset', 'worst_ever'],
        ['headache', 'confusion', 'fever', 'stiff_neck'],
        ['headache', 'vision_changes', 'weakness']
      ]
    },
    
    clinicalContext: {
      systems: ['neurological'],
      urgency: 'routine',
      specialtyReferral: ['neurology'],
      characteristics: {
        quality: ['throbbing', 'pulsating', 'pressure', 'stabbing', 'dull'],
        location: ['frontal', 'temporal', 'occipital', 'unilateral', 'bilateral'],
        timing: ['constant', 'intermittent', 'morning', 'evening']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['onset', 'location', 'character', 'frequency', 'triggers', 'associated_symptoms', 'red_flags']
    }
  },
  
  'migraine': {
    id: 'symptom_migraine',
    primaryTerms: ['migraine'],
    patientTerms: ['severe headache', 'sick headache', 'one-sided headache'],
    medicalSynonyms: ['migraine headache', 'hemicranial headache'],
    
    relationships: {
      isSubtypeOf: ['headache'],
      associatedWith: ['nausea', 'photophobia', 'phonophobia', 'aura'],
      differentialFrom: ['tension_headache', 'cluster_headache', 'sinus_headache'],
      redFlagCombos: [
        ['migraine', 'sudden_change_pattern'],
        ['migraine', 'new_onset_over_50']
      ]
    },
    
    clinicalContext: {
      systems: ['neurological'],
      urgency: 'routine',
      specialtyReferral: ['neurology'],
      characteristics: {
        quality: ['throbbing', 'pulsating'],
        location: ['unilateral', 'temporal'],
        timing: ['episodic', 'chronic'],
        triggers: ['stress', 'foods', 'hormones', 'weather']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['frequency', 'triggers', 'aura', 'medications', 'impact_on_life']
    }
  },
  
  'dizziness': {
    id: 'symptom_dizziness',
    primaryTerms: ['dizziness'],
    patientTerms: ['dizzy', 'lightheaded', 'woozy', 'off balance', 'unsteady', 'swimming head'],
    medicalSynonyms: ['vertigo', 'presyncope', 'disequilibrium'],
    
    relationships: {
      isSubtypeOf: ['neurological_symptoms'],
      hasSubtypes: ['vertigo', 'presyncope', 'disequilibrium'],
      associatedWith: ['nausea', 'ear_problems', 'blood_pressure_changes', 'anxiety'],
      differentialFrom: ['headache', 'confusion', 'weakness', 'fatigue'],
      redFlagCombos: [
        ['dizziness', 'chest_pain', 'shortness_of_breath'],
        ['dizziness', 'speech_difficulty', 'weakness'],
        ['dizziness', 'severe_headache', 'vision_changes']
      ]
    },
    
    clinicalContext: {
      systems: ['neurological', 'cardiovascular', 'otolaryngologic'],
      urgency: 'routine',
      specialtyReferral: ['neurology', 'otolaryngology'],
      characteristics: {
        quality: ['spinning', 'lightheaded', 'unsteady', 'floating'],
        timing: ['constant', 'positional', 'episodic'],
        triggers: ['position_change', 'head_movement', 'standing']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['type', 'triggers', 'duration', 'associated_symptoms', 'medications', 'falls']
    }
  },
  
  'vertigo': {
    id: 'symptom_vertigo',
    primaryTerms: ['vertigo'],
    patientTerms: ['room spinning', 'world spinning', 'spinning sensation'],
    medicalSynonyms: ['true vertigo', 'rotational vertigo'],
    
    relationships: {
      isSubtypeOf: ['dizziness'],
      associatedWith: ['nausea', 'vomiting', 'nystagmus', 'hearing_loss'],
      differentialFrom: ['lightheadedness', 'presyncope', 'disequilibrium'],
      redFlagCombos: [
        ['vertigo', 'sudden_hearing_loss'],
        ['vertigo', 'neurological_symptoms']
      ]
    },
    
    clinicalContext: {
      systems: ['neurological', 'otolaryngologic'],
      urgency: 'routine',
      specialtyReferral: ['otolaryngology', 'neurology'],
      characteristics: {
        quality: ['rotational', 'tilting'],
        timing: ['seconds', 'minutes', 'hours', 'days'],
        triggers: ['head_position', 'lying_down', 'rolling_over']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['duration', 'triggers', 'hearing_symptoms', 'associated_symptoms']
    }
  },
  
  'confusion': {
    id: 'symptom_confusion',
    primaryTerms: ['confusion'],
    patientTerms: ['confused', 'mixed up', 'disoriented', 'foggy thinking', 'can\'t think straight'],
    medicalSynonyms: ['altered mental status', 'acute confusional state', 'delirium'],
    
    relationships: {
      isSubtypeOf: ['neurological_symptoms'],
      associatedWith: ['memory_loss', 'disorientation', 'agitation'],
      differentialFrom: ['fatigue', 'depression', 'anxiety'],
      redFlagCombos: [
        ['confusion', 'fever', 'headache'],
        ['confusion', 'recent_fall'],
        ['confusion', 'new_medications']
      ]
    },
    
    clinicalContext: {
      systems: ['neurological', 'psychiatric'],
      urgency: 'urgent',
      specialtyReferral: ['neurology', 'psychiatry', 'emergency_medicine'],
      flags: {
        isRedFlag: true,
        isYellowFlag: false,
        isPediatricConcern: true,
        isGeriatricConcern: true,
        isPregnancyConcern: false
      }
    },
    
    validationRules: {
      requiresFollowUp: ['onset', 'progression', 'orientation', 'associated_symptoms', 'medications', 'recent_events']
    }
  },
  
  'seizure': {
    id: 'symptom_seizure',
    primaryTerms: ['seizure'],
    patientTerms: ['fit', 'convulsion', 'shaking spell', 'epileptic attack'],
    medicalSynonyms: ['convulsion', 'epileptic seizure', 'ictal event'],
    
    relationships: {
      isSubtypeOf: ['neurological_symptoms'],
      hasSubtypes: ['tonic_clonic_seizure', 'absence_seizure', 'focal_seizure'],
      associatedWith: ['loss_of_consciousness', 'incontinence', 'tongue_biting', 'postictal_confusion'],
      differentialFrom: ['syncope', 'pseudoseizure', 'movement_disorder'],
      redFlagCombos: [
        ['seizure', 'first_time'],
        ['seizure', 'head_injury'],
        ['seizure', 'pregnancy']
      ]
    },
    
    clinicalContext: {
      systems: ['neurological'],
      urgency: 'emergent',
      specialtyReferral: ['neurology', 'emergency_medicine'],
      flags: {
        isRedFlag: true,
        isYellowFlag: false,
        isPediatricConcern: true,
        isGeriatricConcern: true,
        isPregnancyConcern: true
      }
    },
    
    validationRules: {
      requiresFollowUp: ['first_seizure', 'duration', 'type', 'triggers', 'postictal_state', 'medications']
    }
  },
  
  // ===== GASTROINTESTINAL SYMPTOMS =====
  'abdominal_pain': {
    id: 'symptom_abdominal_pain',
    primaryTerms: ['abdominal pain', 'stomach pain'],
    patientTerms: ['belly ache', 'tummy ache', 'stomach ache', 'gut pain', 'belly pain'],
    medicalSynonyms: ['abdominal discomfort', 'abdominal tenderness'],
    commonMisspellings: ['stomache', 'stomack', 'abdomonal'],
    
    relationships: {
      isSubtypeOf: ['gastrointestinal_symptoms', 'pain_symptoms'],
      hasSubtypes: ['epigastric_pain', 'periumbilical_pain', 'lower_abdominal_pain', 'flank_pain'],
      associatedWith: ['nausea', 'vomiting', 'diarrhea', 'constipation', 'bloating'],
      differentialFrom: ['chest_pain', 'back_pain', 'pelvic_pain'],
      redFlagCombos: [
        ['abdominal_pain', 'rigid_abdomen', 'rebound_tenderness'],
        ['abdominal_pain', 'bloody_stool', 'fever'],
        ['abdominal_pain', 'severe', 'sudden_onset']
      ]
    },
    
    clinicalContext: {
      systems: ['gastrointestinal'],
      urgency: 'urgent',
      specialtyReferral: ['gastroenterology', 'general_surgery'],
      characteristics: {
        quality: ['cramping', 'sharp', 'dull', 'burning', 'colicky'],
        location: ['epigastric', 'periumbilical', 'RUQ', 'LUQ', 'RLQ', 'LLQ'],
        timing: ['constant', 'intermittent', 'postprandial']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['location', 'character', 'onset', 'duration', 'associated_symptoms', 'relationship_to_food']
    }
  },
  
  'nausea': {
    id: 'symptom_nausea',
    primaryTerms: ['nausea'],
    patientTerms: ['feel sick', 'queasy', 'stomach upset', 'feel like throwing up', 'nauseated'],
    medicalSynonyms: ['queasiness'],
    commonMisspellings: ['nausious', 'nausia', 'nausha'],
    
    relationships: {
      isSubtypeOf: ['gastrointestinal_symptoms'],
      associatedWith: ['vomiting', 'dizziness', 'headache', 'pregnancy', 'motion_sickness'],
      differentialFrom: ['heartburn', 'dyspepsia', 'early_satiety'],
      redFlagCombos: [
        ['nausea', 'severe_headache', 'stiff_neck'],
        ['nausea', 'chest_pain', 'sweating'],
        ['nausea', 'severe_abdominal_pain']
      ]
    },
    
    clinicalContext: {
      systems: ['gastrointestinal'],
      urgency: 'routine',
      characteristics: {
        timing: ['morning', 'postprandial', 'constant'],
        triggers: ['foods', 'smells', 'motion', 'medications']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['triggers', 'timing', 'frequency', 'associated_symptoms', 'pregnancy_possibility']
    }
  },
  
  'vomiting': {
    id: 'symptom_vomiting',
    primaryTerms: ['vomiting'],
    patientTerms: ['throwing up', 'being sick', 'puking', 'upchucking'],
    medicalSynonyms: ['emesis'],
    
    relationships: {
      isSubtypeOf: ['gastrointestinal_symptoms'],
      associatedWith: ['nausea', 'abdominal_pain', 'dehydration'],
      differentialFrom: ['regurgitation', 'rumination'],
      redFlagCombos: [
        ['vomiting', 'blood'],
        ['vomiting', 'severe_headache'],
        ['vomiting', 'abdominal_distension']
      ]
    },
    
    clinicalContext: {
      systems: ['gastrointestinal'],
      urgency: 'urgent',
      characteristics: {
        quality: ['projectile', 'bilious', 'bloody', 'coffee_ground'],
        timing: ['postprandial', 'morning', 'nocturnal']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['frequency', 'volume', 'character', 'blood_presence', 'associated_symptoms']
    }
  },
  
  'diarrhea': {
    id: 'symptom_diarrhea',
    primaryTerms: ['diarrhea'],
    patientTerms: ['loose stools', 'runny stools', 'the runs', 'watery stools'],
    medicalSynonyms: ['loose bowel movements'],
    commonMisspellings: ['diarhea', 'diarrea', 'diarea'],
    
    relationships: {
      isSubtypeOf: ['gastrointestinal_symptoms'],
      associatedWith: ['abdominal_cramps', 'dehydration', 'fever'],
      differentialFrom: ['frequent_bowel_movements', 'incontinence'],
      redFlagCombos: [
        ['diarrhea', 'blood', 'fever'],
        ['diarrhea', 'severe_dehydration'],
        ['diarrhea', 'weight_loss']
      ]
    },
    
    clinicalContext: {
      systems: ['gastrointestinal'],
      urgency: 'routine',
      characteristics: {
        quality: ['watery', 'bloody', 'mucoid', 'fatty'],
        timing: ['acute', 'chronic', 'nocturnal']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['frequency', 'duration', 'character', 'blood_presence', 'associated_symptoms', 'recent_travel']
    }
  },
  
  'constipation': {
    id: 'symptom_constipation',
    primaryTerms: ['constipation'],
    patientTerms: ['can\'t poop', 'blocked up', 'backed up', 'irregular bowels'],
    medicalSynonyms: ['obstipation', 'costiveness'],
    
    relationships: {
      isSubtypeOf: ['gastrointestinal_symptoms'],
      associatedWith: ['abdominal_pain', 'bloating', 'straining'],
      differentialFrom: ['bowel_obstruction', 'ileus'],
      redFlagCombos: [
        ['constipation', 'vomiting', 'abdominal_distension'],
        ['constipation', 'blood_in_stool', 'weight_loss']
      ]
    },
    
    clinicalContext: {
      systems: ['gastrointestinal'],
      urgency: 'routine',
      characteristics: {
        timing: ['acute', 'chronic'],
        quality: ['complete', 'incomplete']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['duration', 'frequency', 'stool_consistency', 'straining', 'medications', 'diet']
    }
  },
  
  // ===== MUSCULOSKELETAL SYMPTOMS =====
  'back_pain': {
    id: 'symptom_back_pain',
    primaryTerms: ['back pain'],
    patientTerms: ['backache', 'sore back', 'back hurts', 'spine pain'],
    medicalSynonyms: ['dorsalgia', 'lumbago'],
    
    relationships: {
      isSubtypeOf: ['musculoskeletal_symptoms', 'pain_symptoms'],
      hasSubtypes: ['lower_back_pain', 'upper_back_pain', 'sciatica'],
      associatedWith: ['muscle_spasm', 'stiffness', 'limited_mobility'],
      differentialFrom: ['kidney_pain', 'abdominal_pain'],
      redFlagCombos: [
        ['back_pain', 'numbness', 'weakness', 'bowel_bladder_dysfunction'],
        ['back_pain', 'fever', 'weight_loss'],
        ['back_pain', 'trauma', 'osteoporosis']
      ]
    },
    
    clinicalContext: {
      systems: ['musculoskeletal'],
      urgency: 'routine',
      specialtyReferral: ['orthopedics', 'neurology'],
      characteristics: {
        location: ['cervical', 'thoracic', 'lumbar', 'sacral'],
        quality: ['sharp', 'dull', 'burning', 'stabbing'],
        radiation: ['leg', 'buttock', 'groin']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['location', 'radiation', 'onset', 'red_flags', 'neurological_symptoms']
    }
  },
  
  'joint_pain': {
    id: 'symptom_joint_pain',
    primaryTerms: ['joint pain'],
    patientTerms: ['sore joints', 'achy joints', 'joint ache', 'arthritis pain'],
    medicalSynonyms: ['arthralgia'],
    
    relationships: {
      isSubtypeOf: ['musculoskeletal_symptoms', 'pain_symptoms'],
      associatedWith: ['swelling', 'stiffness', 'redness', 'warmth'],
      differentialFrom: ['muscle_pain', 'bone_pain', 'tendon_pain'],
      redFlagCombos: [
        ['joint_pain', 'fever', 'rash'],
        ['joint_pain', 'sudden_onset', 'severe_swelling']
      ]
    },
    
    clinicalContext: {
      systems: ['musculoskeletal'],
      urgency: 'routine',
      specialtyReferral: ['rheumatology', 'orthopedics'],
      characteristics: {
        location: ['single_joint', 'multiple_joints', 'symmetric', 'asymmetric'],
        quality: ['aching', 'sharp', 'stiff'],
        timing: ['morning_stiffness', 'activity_related']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['joints_affected', 'pattern', 'duration', 'swelling', 'morning_stiffness']
    }
  },
  
  'muscle_pain': {
    id: 'symptom_muscle_pain',
    primaryTerms: ['muscle pain'],
    patientTerms: ['sore muscles', 'muscle ache', 'pulled muscle', 'muscle cramp'],
    medicalSynonyms: ['myalgia'],
    
    relationships: {
      isSubtypeOf: ['musculoskeletal_symptoms', 'pain_symptoms'],
      associatedWith: ['weakness', 'fatigue', 'stiffness'],
      differentialFrom: ['joint_pain', 'bone_pain', 'nerve_pain'],
      redFlagCombos: [
        ['muscle_pain', 'dark_urine', 'weakness'],
        ['muscle_pain', 'fever', 'rash']
      ]
    },
    
    clinicalContext: {
      systems: ['musculoskeletal'],
      urgency: 'routine',
      characteristics: {
        quality: ['cramping', 'aching', 'burning', 'stabbing'],
        timing: ['exercise_related', 'rest', 'nocturnal']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['location', 'onset', 'triggers', 'associated_weakness', 'medications']
    }
  },
  
  // ===== GENERAL/CONSTITUTIONAL SYMPTOMS =====
  'fever': {
    id: 'symptom_fever',
    primaryTerms: ['fever'],
    patientTerms: ['feel hot', 'burning up', 'high temperature', 'running a fever', 'feverish', 'temperature'],
    medicalSynonyms: ['pyrexia', 'febrile', 'hyperthermia'],
    commonMisspellings: ['feaver', 'feber', 'fevor'],
    
    relationships: {
      isSubtypeOf: ['general_symptoms'],
      associatedWith: ['chills', 'sweating', 'body_aches', 'weakness', 'dehydration'],
      differentialFrom: ['hot_flashes', 'feeling_warm', 'hyperthermia'],
      redFlagCombos: [
        ['fever', 'stiff_neck', 'headache', 'rash'],
        ['fever', 'chest_pain', 'shortness_of_breath'],
        ['fever', 'confusion', 'lethargy']
      ]
    },
    
    clinicalContext: {
      systems: ['infectious', 'general'],
      urgency: 'routine',
      characteristics: {
        quality: ['low_grade', 'high_grade', 'remittent', 'intermittent'],
        timing: ['continuous', 'spiking', 'nocturnal']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['temperature_value', 'duration', 'pattern', 'associated_symptoms', 'exposures']
    }
  },
  
  'fatigue': {
    id: 'symptom_fatigue',
    primaryTerms: ['fatigue'],
    patientTerms: ['extreme tiredness', 'exhaustion', 'chronic tiredness', 'worn out', 'no energy'],
    medicalSynonyms: ['asthenia', 'lassitude'],
    
    relationships: {
      isSubtypeOf: ['general_symptoms'],
      associatedWith: ['chronic_conditions', 'depression', 'anemia', 'sleep_disorders'],
      differentialFrom: ['sleepiness', 'weakness', 'malaise'],
      redFlagCombos: [
        ['fatigue', 'weight_loss', 'night_sweats'],
        ['fatigue', 'chest_pain', 'shortness_of_breath']
      ]
    },
    
    clinicalContext: {
      systems: ['general', 'endocrine', 'psychiatric'],
      urgency: 'routine',
      characteristics: {
        timing: ['chronic', 'progressive', 'fluctuating'],
        quality: ['physical', 'mental', 'both']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['duration', 'severity', 'impact_on_function', 'sleep_quality', 'associated_symptoms']
    }
  },
  
  'weight_loss': {
    id: 'symptom_weight_loss',
    primaryTerms: ['weight loss'],
    patientTerms: ['losing weight', 'getting thinner', 'clothes too loose'],
    medicalSynonyms: ['unintentional weight loss', 'cachexia'],
    
    relationships: {
      isSubtypeOf: ['general_symptoms'],
      associatedWith: ['decreased_appetite', 'fatigue', 'night_sweats'],
      differentialFrom: ['intentional_weight_loss', 'dehydration'],
      redFlagCombos: [
        ['weight_loss', 'night_sweats', 'fever'],
        ['weight_loss', 'blood_in_stool'],
        ['weight_loss', 'persistent_cough']
      ]
    },
    
    clinicalContext: {
      systems: ['general', 'endocrine', 'gastrointestinal'],
      urgency: 'urgent',
      flags: {
        isRedFlag: false,
        isYellowFlag: true,
        isPediatricConcern: true,
        isGeriatricConcern: true,
        isPregnancyConcern: false
      }
    },
    
    validationRules: {
      requiresFollowUp: ['amount', 'timeframe', 'intentional', 'appetite_changes', 'associated_symptoms']
    }
  },
  
  'night_sweats': {
    id: 'symptom_night_sweats',
    primaryTerms: ['night sweats'],
    patientTerms: ['sweating at night', 'drenched in sweat', 'soaking sweats'],
    medicalSynonyms: ['nocturnal hyperhidrosis'],
    
    relationships: {
      isSubtypeOf: ['general_symptoms'],
      associatedWith: ['fever', 'weight_loss', 'fatigue'],
      differentialFrom: ['hot_flashes', 'environmental_heat'],
      redFlagCombos: [
        ['night_sweats', 'weight_loss', 'fever'],
        ['night_sweats', 'lymphadenopathy'],
        ['night_sweats', 'cough']
      ]
    },
    
    clinicalContext: {
      systems: ['general', 'infectious', 'endocrine'],
      urgency: 'routine',
      flags: {
        isRedFlag: false,
        isYellowFlag: true,
        isPediatricConcern: false,
        isGeriatricConcern: false,
        isPregnancyConcern: false
      }
    },
    
    validationRules: {
      requiresFollowUp: ['frequency', 'severity', 'associated_symptoms', 'medications', 'menstrual_status']
    }
  },
  
  // ===== PSYCHIATRIC SYMPTOMS =====
  'anxiety': {
    id: 'symptom_anxiety',
    primaryTerms: ['anxiety'],
    patientTerms: ['anxious', 'worried', 'nervous', 'on edge', 'panic', 'stressed'],
    medicalSynonyms: ['anxiousness', 'apprehension'],
    
    relationships: {
      isSubtypeOf: ['psychiatric_symptoms'],
      hasSubtypes: ['panic_attack', 'generalized_anxiety', 'social_anxiety'],
      associatedWith: ['palpitations', 'sweating', 'trembling', 'insomnia'],
      differentialFrom: ['hyperthyroidism', 'cardiac_arrhythmia', 'hypoglycemia'],
      redFlagCombos: [
        ['anxiety', 'chest_pain', 'shortness_of_breath'],
        ['anxiety', 'suicidal_ideation']
      ]
    },
    
    clinicalContext: {
      systems: ['psychiatric'],
      urgency: 'routine',
      specialtyReferral: ['psychiatry'],
      characteristics: {
        timing: ['constant', 'episodic', 'situational'],
        triggers: ['social', 'specific_phobia', 'generalized']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['duration', 'triggers', 'impact_on_function', 'coping_mechanisms', 'substance_use']
    }
  },
  
  'depression': {
    id: 'symptom_depression',
    primaryTerms: ['depression'],
    patientTerms: ['depressed', 'sad', 'down', 'blue', 'hopeless'],
    medicalSynonyms: ['major depression', 'clinical depression'],
    
    relationships: {
      isSubtypeOf: ['psychiatric_symptoms'],
      associatedWith: ['fatigue', 'sleep_disturbance', 'appetite_changes', 'anhedonia'],
      differentialFrom: ['grief', 'adjustment_disorder', 'bipolar_disorder'],
      redFlagCombos: [
        ['depression', 'suicidal_ideation'],
        ['depression', 'psychotic_symptoms']
      ]
    },
    
    clinicalContext: {
      systems: ['psychiatric'],
      urgency: 'urgent',
      specialtyReferral: ['psychiatry'],
      flags: {
        isRedFlag: true,
        isYellowFlag: false,
        isPediatricConcern: true,
        isGeriatricConcern: true,
        isPregnancyConcern: true
      }
    },
    
    validationRules: {
      requiresFollowUp: ['duration', 'severity', 'suicidal_ideation', 'functional_impact', 'support_system']
    }
  },
  
  'insomnia': {
    id: 'symptom_insomnia',
    primaryTerms: ['insomnia'],
    patientTerms: ['can\'t sleep', 'trouble sleeping', 'sleepless', 'wide awake at night'],
    medicalSynonyms: ['sleep disturbance', 'sleep difficulty'],
    
    relationships: {
      isSubtypeOf: ['psychiatric_symptoms', 'general_symptoms'],
      associatedWith: ['anxiety', 'depression', 'stress', 'pain'],
      differentialFrom: ['sleep_apnea', 'restless_leg_syndrome'],
      redFlagCombos: [
        ['insomnia', 'weight_loss', 'anxiety'],
        ['insomnia', 'hallucinations']
      ]
    },
    
    clinicalContext: {
      systems: ['psychiatric', 'neurological'],
      urgency: 'routine',
      characteristics: {
        quality: ['initial', 'middle', 'terminal'],
        timing: ['acute', 'chronic']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['pattern', 'duration', 'sleep_hygiene', 'associated_symptoms', 'medications']
    }
  },
  
  // ===== DERMATOLOGICAL SYMPTOMS =====
  'rash': {
    id: 'symptom_rash',
    primaryTerms: ['rash'],
    patientTerms: ['skin rash', 'spots', 'skin outbreak', 'skin irritation', 'breaking out'],
    medicalSynonyms: ['exanthem', 'eruption'],
    
    relationships: {
      isSubtypeOf: ['dermatological_symptoms'],
      hasSubtypes: ['macular', 'papular', 'vesicular', 'petechial'],
      associatedWith: ['itching', 'fever', 'pain'],
      differentialFrom: ['bruising', 'birthmark', 'normal_skin_variation'],
      redFlagCombos: [
        ['rash', 'fever', 'stiff_neck'],
        ['rash', 'mucosal_involvement'],
        ['rash', 'purple_non_blanching']
      ]
    },
    
    clinicalContext: {
      systems: ['dermatological', 'infectious'],
      urgency: 'routine',
      specialtyReferral: ['dermatology'],
      characteristics: {
        quality: ['flat', 'raised', 'blistering', 'scaling'],
        location: ['localized', 'generalized', 'specific_distribution'],
        timing: ['acute', 'chronic', 'recurrent']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['appearance', 'distribution', 'progression', 'associated_symptoms', 'exposures']
    }
  },
  
  'itching': {
    id: 'symptom_itching',
    primaryTerms: ['itching'],
    patientTerms: ['itchy', 'scratchy', 'prickly skin'],
    medicalSynonyms: ['pruritus'],
    
    relationships: {
      isSubtypeOf: ['dermatological_symptoms'],
      associatedWith: ['rash', 'dry_skin', 'allergic_reaction'],
      differentialFrom: ['pain', 'burning', 'tingling'],
      redFlagCombos: [
        ['itching', 'jaundice'],
        ['itching', 'weight_loss'],
        ['itching', 'lymphadenopathy']
      ]
    },
    
    clinicalContext: {
      systems: ['dermatological'],
      urgency: 'routine',
      characteristics: {
        location: ['localized', 'generalized'],
        timing: ['constant', 'intermittent', 'nocturnal']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['location', 'duration', 'severity', 'visible_changes', 'triggers']
    }
  },
  
  // ===== UROLOGICAL SYMPTOMS =====
  'urinary_frequency': {
    id: 'symptom_urinary_frequency',
    primaryTerms: ['urinary frequency', 'frequent urination'],
    patientTerms: ['peeing a lot', 'going often', 'always need to pee'],
    medicalSynonyms: ['pollakiuria'],
    
    relationships: {
      isSubtypeOf: ['urological_symptoms'],
      associatedWith: ['urgency', 'nocturia', 'dysuria'],
      differentialFrom: ['polyuria', 'incontinence'],
      redFlagCombos: [
        ['urinary_frequency', 'blood_in_urine'],
        ['urinary_frequency', 'fever', 'back_pain']
      ]
    },
    
    clinicalContext: {
      systems: ['urological'],
      urgency: 'routine',
      specialtyReferral: ['urology'],
      characteristics: {
        timing: ['daytime', 'nighttime', 'both']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['frequency', 'volume', 'urgency', 'pain', 'associated_symptoms']
    }
  },
  
  'dysuria': {
    id: 'symptom_dysuria',
    primaryTerms: ['dysuria', 'painful urination'],
    patientTerms: ['burning when peeing', 'hurts to pee', 'stinging urination'],
    medicalSynonyms: ['painful micturition'],
    
    relationships: {
      isSubtypeOf: ['urological_symptoms', 'pain_symptoms'],
      associatedWith: ['urinary_frequency', 'urgency', 'hematuria'],
      differentialFrom: ['pelvic_pain', 'urethral_discharge'],
      redFlagCombos: [
        ['dysuria', 'fever', 'flank_pain'],
        ['dysuria', 'blood_in_urine']
      ]
    },
    
    clinicalContext: {
      systems: ['urological'],
      urgency: 'routine',
      characteristics: {
        timing: ['initiation', 'during', 'after'],
        quality: ['burning', 'stinging', 'sharp']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['duration', 'severity', 'associated_symptoms', 'sexual_history', 'discharge']
    }
  },
  
  // ===== EYE SYMPTOMS =====
  'vision_changes': {
    id: 'symptom_vision_changes',
    primaryTerms: ['vision changes', 'visual disturbance'],
    patientTerms: ['blurry vision', 'can\'t see clearly', 'vision problems', 'seeing double'],
    medicalSynonyms: ['visual impairment', 'visual symptoms'],
    
    relationships: {
      isSubtypeOf: ['ophthalmologic_symptoms'],
      hasSubtypes: ['blurred_vision', 'double_vision', 'vision_loss'],
      associatedWith: ['headache', 'eye_pain', 'dizziness'],
      differentialFrom: ['eye_strain', 'need_for_glasses'],
      redFlagCombos: [
        ['vision_changes', 'sudden_onset'],
        ['vision_changes', 'severe_headache'],
        ['vision_changes', 'eye_trauma']
      ]
    },
    
    clinicalContext: {
      systems: ['ophthalmologic', 'neurological'],
      urgency: 'urgent',
      specialtyReferral: ['ophthalmology', 'neurology'],
      flags: {
        isRedFlag: true,
        isYellowFlag: false,
        isPediatricConcern: true,
        isGeriatricConcern: true,
        isPregnancyConcern: true
      }
    },
    
    validationRules: {
      requiresFollowUp: ['onset', 'progression', 'pattern', 'associated_symptoms', 'trauma']
    }
  },
  
  'eye_pain': {
    id: 'symptom_eye_pain',
    primaryTerms: ['eye pain'],
    patientTerms: ['eye hurts', 'sore eye', 'painful eye'],
    medicalSynonyms: ['ocular pain', 'ophthalmalgia'],
    
    relationships: {
      isSubtypeOf: ['ophthalmologic_symptoms', 'pain_symptoms'],
      associatedWith: ['vision_changes', 'redness', 'photophobia'],
      differentialFrom: ['headache', 'sinus_pain'],
      redFlagCombos: [
        ['eye_pain', 'vision_loss'],
        ['eye_pain', 'trauma'],
        ['eye_pain', 'severe_headache']
      ]
    },
    
    clinicalContext: {
      systems: ['ophthalmologic'],
      urgency: 'urgent',
      specialtyReferral: ['ophthalmology'],
      characteristics: {
        quality: ['sharp', 'burning', 'aching', 'foreign_body_sensation']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['onset', 'severity', 'vision_changes', 'discharge', 'trauma', 'contact_lens_use']
    }
  },
  
  // ===== ENT SYMPTOMS =====
  'sore_throat': {
    id: 'symptom_sore_throat',
    primaryTerms: ['sore throat'],
    patientTerms: ['throat hurts', 'throat pain', 'scratchy throat', 'painful swallowing'],
    medicalSynonyms: ['pharyngitis', 'throat pain'],
    
    relationships: {
      isSubtypeOf: ['otolaryngologic_symptoms', 'pain_symptoms'],
      associatedWith: ['fever', 'cough', 'runny_nose', 'swollen_glands'],
      differentialFrom: ['difficulty_swallowing', 'globus_sensation'],
      redFlagCombos: [
        ['sore_throat', 'drooling', 'muffled_voice'],
        ['sore_throat', 'severe_unilateral', 'trismus']
      ]
    },
    
    clinicalContext: {
      systems: ['otolaryngologic', 'infectious'],
      urgency: 'routine',
      characteristics: {
        quality: ['scratchy', 'burning', 'sharp'],
        timing: ['worse_morning', 'worse_swallowing']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['duration', 'severity', 'fever', 'exposures', 'associated_symptoms']
    }
  },
  
  'ear_pain': {
    id: 'symptom_ear_pain',
    primaryTerms: ['ear pain', 'earache'],
    patientTerms: ['ear hurts', 'sore ear', 'ear infection'],
    medicalSynonyms: ['otalgia'],
    
    relationships: {
      isSubtypeOf: ['otolaryngologic_symptoms', 'pain_symptoms'],
      associatedWith: ['hearing_loss', 'discharge', 'fever', 'dizziness'],
      differentialFrom: ['jaw_pain', 'tooth_pain', 'throat_pain'],
      redFlagCombos: [
        ['ear_pain', 'facial_weakness'],
        ['ear_pain', 'severe_headache', 'stiff_neck']
      ]
    },
    
    clinicalContext: {
      systems: ['otolaryngologic'],
      urgency: 'routine',
      specialtyReferral: ['otolaryngology'],
      characteristics: {
        quality: ['sharp', 'dull', 'throbbing', 'pressure']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['onset', 'severity', 'discharge', 'hearing_changes', 'fever', 'recent_swimming']
    }
  },
  
  'hearing_loss': {
    id: 'symptom_hearing_loss',
    primaryTerms: ['hearing loss'],
    patientTerms: ['can\'t hear', 'deaf', 'hard of hearing', 'muffled hearing'],
    medicalSynonyms: ['hypoacusis', 'deafness'],
    
    relationships: {
      isSubtypeOf: ['otolaryngologic_symptoms'],
      hasSubtypes: ['conductive', 'sensorineural', 'mixed'],
      associatedWith: ['tinnitus', 'vertigo', 'ear_pain'],
      differentialFrom: ['ear_wax', 'attention_deficit'],
      redFlagCombos: [
        ['hearing_loss', 'sudden_onset'],
        ['hearing_loss', 'vertigo', 'tinnitus']
      ]
    },
    
    clinicalContext: {
      systems: ['otolaryngologic'],
      urgency: 'urgent',
      specialtyReferral: ['otolaryngology', 'audiology'],
      flags: {
        isRedFlag: true,
        isYellowFlag: false,
        isPediatricConcern: true,
        isGeriatricConcern: false,
        isPregnancyConcern: false
      }
    },
    
    validationRules: {
      requiresFollowUp: ['onset', 'progression', 'unilateral_bilateral', 'associated_symptoms', 'noise_exposure']
    }
  },
  
  'tinnitus': {
    id: 'symptom_tinnitus',
    primaryTerms: ['tinnitus'],
    patientTerms: ['ringing in ears', 'buzzing in ears', 'ear noise', 'whooshing sound'],
    medicalSynonyms: ['ear ringing'],
    
    relationships: {
      isSubtypeOf: ['otolaryngologic_symptoms'],
      associatedWith: ['hearing_loss', 'vertigo', 'ear_fullness'],
      differentialFrom: ['auditory_hallucinations', 'environmental_noise'],
      redFlagCombos: [
        ['tinnitus', 'unilateral', 'hearing_loss'],
        ['tinnitus', 'pulsatile', 'headache']
      ]
    },
    
    clinicalContext: {
      systems: ['otolaryngologic'],
      urgency: 'routine',
      specialtyReferral: ['otolaryngology'],
      characteristics: {
        quality: ['ringing', 'buzzing', 'hissing', 'pulsatile'],
        timing: ['constant', 'intermittent']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['character', 'unilateral_bilateral', 'pulsatile', 'associated_symptoms']
    }
  },
  
  'runny_nose': {
    id: 'symptom_runny_nose',
    primaryTerms: ['runny nose', 'rhinorrhea'],
    patientTerms: ['nose running', 'drippy nose', 'nasal discharge', 'sniffles'],
    medicalSynonyms: ['nasal discharge', 'rhinorrhea'],
    commonMisspellings: ['runny knows', 'running nose'],
    
    relationships: {
      isSubtypeOf: ['otolaryngologic_symptoms'],
      associatedWith: ['sneezing', 'nasal_congestion', 'post_nasal_drip'],
      differentialFrom: ['CSF_leak', 'nasal_bleeding'],
      redFlagCombos: [
        ['runny_nose', 'clear_fluid', 'head_trauma'],
        ['runny_nose', 'unilateral', 'foul_smell']
      ]
    },
    
    clinicalContext: {
      systems: ['otolaryngologic', 'infectious'],
      urgency: 'routine',
      characteristics: {
        quality: ['clear', 'thick', 'colored', 'bloody'],
        timing: ['seasonal', 'persistent', 'intermittent']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['color', 'consistency', 'duration', 'triggers', 'associated_symptoms']
    }
  },
  
  'nasal_congestion': {
    id: 'symptom_nasal_congestion',
    primaryTerms: ['nasal congestion', 'stuffy nose'],
    patientTerms: ['blocked nose', 'can\'t breathe through nose', 'stuffed up'],
    medicalSynonyms: ['nasal obstruction', 'nasal blockage'],
    
    relationships: {
      isSubtypeOf: ['otolaryngologic_symptoms'],
      associatedWith: ['runny_nose', 'sinus_pressure', 'mouth_breathing'],
      differentialFrom: ['deviated_septum', 'nasal_polyps'],
      redFlagCombos: [
        ['nasal_congestion', 'unilateral', 'bloody_discharge'],
        ['nasal_congestion', 'facial_swelling', 'vision_changes']
      ]
    },
    
    clinicalContext: {
      systems: ['otolaryngologic'],
      urgency: 'routine',
      characteristics: {
        timing: ['constant', 'intermittent', 'positional'],
        quality: ['bilateral', 'unilateral', 'alternating']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['duration', 'unilateral_bilateral', 'triggers', 'associated_symptoms']
    }
  },
  
  // ===== ADDITIONAL CRITICAL SYMPTOMS =====
  'syncope': {
    id: 'symptom_syncope',
    primaryTerms: ['syncope', 'fainting'],
    patientTerms: ['passed out', 'fainted', 'blacked out', 'lost consciousness'],
    medicalSynonyms: ['loss of consciousness', 'fainting spell'],
    
    relationships: {
      isSubtypeOf: ['neurological_symptoms', 'cardiovascular_symptoms'],
      associatedWith: ['dizziness', 'palpitations', 'sweating', 'nausea'],
      differentialFrom: ['seizure', 'vertigo', 'drop_attack', 'psychogenic'],
      redFlagCombos: [
        ['syncope', 'chest_pain', 'palpitations'],
        ['syncope', 'exertion'],
        ['syncope', 'family_history_sudden_death']
      ]
    },
    
    clinicalContext: {
      systems: ['cardiovascular', 'neurological'],
      urgency: 'urgent',
      specialtyReferral: ['cardiology', 'neurology'],
      flags: {
        isRedFlag: true,
        isYellowFlag: false,
        isPediatricConcern: true,
        isGeriatricConcern: true,
        isPregnancyConcern: true
      }
    },
    
    validationRules: {
      requiresFollowUp: ['prodrome', 'position', 'duration', 'recovery', 'injuries', 'witnesses']
    }
  },
  
  'hematemesis': {
    id: 'symptom_hematemesis',
    primaryTerms: ['hematemesis', 'vomiting blood'],
    patientTerms: ['throwing up blood', 'blood in vomit', 'coffee ground vomit'],
    medicalSynonyms: ['bloody emesis'],
    
    relationships: {
      isSubtypeOf: ['gastrointestinal_symptoms'],
      associatedWith: ['abdominal_pain', 'melena', 'dizziness'],
      differentialFrom: ['hemoptysis', 'epistaxis_swallowed'],
      redFlagCombos: [
        ['hematemesis', 'hypotension', 'tachycardia'],
        ['hematemesis', 'liver_disease'],
        ['hematemesis', 'NSAID_use']
      ]
    },
    
    clinicalContext: {
      systems: ['gastrointestinal'],
      urgency: 'emergent',
      specialtyReferral: ['gastroenterology', 'emergency_medicine'],
      flags: {
        isRedFlag: true,
        isYellowFlag: false,
        isPediatricConcern: true,
        isGeriatricConcern: true,
        isPregnancyConcern: true
      }
    },
    
    validationRules: {
      requiresFollowUp: ['amount', 'color', 'frequency', 'associated_symptoms', 'medications']
    }
  },
  
  'melena': {
    id: 'symptom_melena',
    primaryTerms: ['melena', 'black tarry stools'],
    patientTerms: ['black poop', 'tar-like stool', 'dark sticky stool'],
    medicalSynonyms: ['black stools', 'tarry stools'],
    
    relationships: {
      isSubtypeOf: ['gastrointestinal_symptoms'],
      associatedWith: ['abdominal_pain', 'hematemesis', 'weakness'],
      differentialFrom: ['iron_supplements', 'bismuth', 'dietary_causes'],
      redFlagCombos: [
        ['melena', 'syncope', 'tachycardia'],
        ['melena', 'abdominal_pain']
      ]
    },
    
    clinicalContext: {
      systems: ['gastrointestinal'],
      urgency: 'urgent',
      specialtyReferral: ['gastroenterology'],
      flags: {
        isRedFlag: true,
        isYellowFlag: false,
        isPediatricConcern: true,
        isGeriatricConcern: true,
        isPregnancyConcern: true
      }
    },
    
    validationRules: {
      requiresFollowUp: ['duration', 'frequency', 'consistency', 'medications', 'associated_symptoms']
    }
  },
  
  'hematochezia': {
    id: 'symptom_hematochezia',
    primaryTerms: ['hematochezia', 'rectal bleeding'],
    patientTerms: ['blood in stool', 'bloody poop', 'red blood when wiping'],
    medicalSynonyms: ['bright red blood per rectum', 'BRBPR'],
    
    relationships: {
      isSubtypeOf: ['gastrointestinal_symptoms'],
      associatedWith: ['anal_pain', 'constipation', 'diarrhea'],
      differentialFrom: ['hemorrhoids', 'anal_fissure', 'melena'],
      redFlagCombos: [
        ['hematochezia', 'weight_loss', 'change_bowel_habits'],
        ['hematochezia', 'abdominal_pain', 'fever']
      ]
    },
    
    clinicalContext: {
      systems: ['gastrointestinal'],
      urgency: 'urgent',
      specialtyReferral: ['gastroenterology', 'colorectal_surgery'],
      characteristics: {
        quality: ['bright_red', 'dark_red', 'mixed_with_stool', 'on_tissue']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['amount', 'frequency', 'relationship_to_defecation', 'associated_symptoms']
    }
  },
  
  'jaundice': {
    id: 'symptom_jaundice',
    primaryTerms: ['jaundice', 'icterus'],
    patientTerms: ['yellow skin', 'yellow eyes', 'yellowing'],
    medicalSynonyms: ['hyperbilirubinemia'],
    
    relationships: {
      isSubtypeOf: ['gastrointestinal_symptoms', 'general_symptoms'],
      associatedWith: ['dark_urine', 'pale_stools', 'itching', 'abdominal_pain'],
      differentialFrom: ['carotenemia', 'normal_skin_tone'],
      redFlagCombos: [
        ['jaundice', 'fever', 'abdominal_pain'],
        ['jaundice', 'confusion', 'bleeding']
      ]
    },
    
    clinicalContext: {
      systems: ['gastrointestinal', 'hematologic'],
      urgency: 'urgent',
      specialtyReferral: ['gastroenterology', 'hepatology'],
      flags: {
        isRedFlag: false,
        isYellowFlag: true,
        isPediatricConcern: true,
        isGeriatricConcern: false,
        isPregnancyConcern: true
      }
    },
    
    validationRules: {
      requiresFollowUp: ['onset', 'progression', 'associated_symptoms', 'alcohol_use', 'medications']
    }
  },
  
  'lymphadenopathy': {
    id: 'symptom_lymphadenopathy',
    primaryTerms: ['lymphadenopathy', 'swollen lymph nodes'],
    patientTerms: ['swollen glands', 'lumps in neck', 'enlarged nodes'],
    medicalSynonyms: ['adenopathy', 'lymph node enlargement'],
    
    relationships: {
      isSubtypeOf: ['general_symptoms'],
      associatedWith: ['fever', 'night_sweats', 'weight_loss', 'fatigue'],
      differentialFrom: ['lipoma', 'cyst', 'muscle_knot'],
      redFlagCombos: [
        ['lymphadenopathy', 'weight_loss', 'night_sweats'],
        ['lymphadenopathy', 'hard_fixed', 'non_tender']
      ]
    },
    
    clinicalContext: {
      systems: ['hematologic', 'infectious'],
      urgency: 'routine',
      specialtyReferral: ['hematology', 'oncology'],
      characteristics: {
        quality: ['tender', 'non_tender', 'mobile', 'fixed', 'hard', 'soft'],
        location: ['cervical', 'axillary', 'inguinal', 'generalized']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['location', 'size', 'consistency', 'mobility', 'duration', 'associated_symptoms']
    }
  },
  
  'dysphagia': {
    id: 'symptom_dysphagia',
    primaryTerms: ['dysphagia', 'difficulty swallowing'],
    patientTerms: ['trouble swallowing', 'food gets stuck', 'choking on food'],
    medicalSynonyms: ['swallowing difficulty'],
    
    relationships: {
      isSubtypeOf: ['gastrointestinal_symptoms', 'neurological_symptoms'],
      hasSubtypes: ['oropharyngeal_dysphagia', 'esophageal_dysphagia'],
      associatedWith: ['weight_loss', 'regurgitation', 'chest_pain'],
      differentialFrom: ['globus_sensation', 'odynophagia'],
      redFlagCombos: [
        ['dysphagia', 'weight_loss', 'progressive'],
        ['dysphagia', 'aspiration', 'coughing']
      ]
    },
    
    clinicalContext: {
      systems: ['gastrointestinal', 'neurological'],
      urgency: 'urgent',
      specialtyReferral: ['gastroenterology', 'neurology'],
      characteristics: {
        quality: ['solids_only', 'liquids_only', 'both'],
        timing: ['progressive', 'intermittent', 'constant']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['solids_vs_liquids', 'progression', 'location', 'associated_symptoms']
    }
  },
  
  'tremor': {
    id: 'symptom_tremor',
    primaryTerms: ['tremor'],
    patientTerms: ['shaking', 'trembling', 'shaky hands'],
    medicalSynonyms: ['tremulousness'],
    
    relationships: {
      isSubtypeOf: ['neurological_symptoms'],
      hasSubtypes: ['resting_tremor', 'action_tremor', 'intention_tremor'],
      associatedWith: ['anxiety', 'medication_effect', 'parkinsons'],
      differentialFrom: ['fasciculations', 'myoclonus', 'seizure'],
      redFlagCombos: [
        ['tremor', 'bradykinesia', 'rigidity'],
        ['tremor', 'sudden_onset', 'unilateral']
      ]
    },
    
    clinicalContext: {
      systems: ['neurological'],
      urgency: 'routine',
      specialtyReferral: ['neurology'],
      characteristics: {
        quality: ['fine', 'coarse', 'rhythmic'],
        timing: ['rest', 'action', 'postural']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['onset', 'progression', 'triggers', 'affected_parts', 'family_history']
    }
  },
  
  'paresthesia': {
    id: 'symptom_paresthesia',
    primaryTerms: ['paresthesia', 'numbness and tingling'],
    patientTerms: ['pins and needles', 'numbness', 'tingling', 'asleep limb'],
    medicalSynonyms: ['sensory disturbance'],
    
    relationships: {
      isSubtypeOf: ['neurological_symptoms'],
      associatedWith: ['weakness', 'pain', 'position_change'],
      differentialFrom: ['paralysis', 'normal_pressure_response'],
      redFlagCombos: [
        ['paresthesia', 'weakness', 'bladder_dysfunction'],
        ['paresthesia', 'saddle_distribution'],
        ['paresthesia', 'bilateral_ascending']
      ]
    },
    
    clinicalContext: {
      systems: ['neurological'],
      urgency: 'routine',
      specialtyReferral: ['neurology'],
      characteristics: {
        location: ['dermatomal', 'peripheral_nerve', 'stocking_glove'],
        quality: ['tingling', 'burning', 'electric', 'numbness']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['distribution', 'onset', 'progression', 'triggers', 'associated_weakness']
    }
  },
  
  'hematuria': {
    id: 'symptom_hematuria',
    primaryTerms: ['hematuria', 'blood in urine'],
    patientTerms: ['bloody urine', 'red urine', 'pink urine', 'cola-colored urine'],
    medicalSynonyms: ['hemoglobinuria'],
    
    relationships: {
      isSubtypeOf: ['urological_symptoms'],
      associatedWith: ['dysuria', 'flank_pain', 'urinary_frequency'],
      differentialFrom: ['dietary_discoloration', 'medication_effect', 'menstruation'],
      redFlagCombos: [
        ['hematuria', 'painless', 'gross'],
        ['hematuria', 'weight_loss', 'older_age']
      ]
    },
    
    clinicalContext: {
      systems: ['urological'],
      urgency: 'urgent',
      specialtyReferral: ['urology', 'nephrology'],
      characteristics: {
        quality: ['gross', 'microscopic', 'initial', 'terminal', 'total']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['visible_vs_microscopic', 'timing', 'associated_symptoms', 'trauma', 'medications']
    }
  },
  
  'incontinence': {
    id: 'symptom_incontinence',
    primaryTerms: ['incontinence', 'urinary incontinence'],
    patientTerms: ['leaking urine', 'accidents', 'can\'t hold it', 'wetting myself'],
    medicalSynonyms: ['involuntary urination'],
    
    relationships: {
      isSubtypeOf: ['urological_symptoms'],
      hasSubtypes: ['stress_incontinence', 'urge_incontinence', 'overflow_incontinence'],
      associatedWith: ['urgency', 'frequency', 'nocturia'],
      differentialFrom: ['vaginal_discharge', 'sweating'],
      redFlagCombos: [
        ['incontinence', 'neurological_symptoms'],
        ['incontinence', 'saddle_anesthesia']
      ]
    },
    
    clinicalContext: {
      systems: ['urological'],
      urgency: 'routine',
      specialtyReferral: ['urology', 'gynecology'],
      characteristics: {
        quality: ['stress', 'urge', 'mixed', 'overflow'],
        timing: ['with_cough', 'with_urgency', 'continuous']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['type', 'frequency', 'triggers', 'impact_on_life', 'associated_symptoms']
    }
  },
  
  'hot_flashes': {
    id: 'symptom_hot_flashes',
    primaryTerms: ['hot flashes', 'hot flushes'],
    patientTerms: ['sudden heat', 'burning up', 'sweating episodes'],
    medicalSynonyms: ['vasomotor symptoms'],
    
    relationships: {
      isSubtypeOf: ['endocrine_symptoms', 'general_symptoms'],
      associatedWith: ['night_sweats', 'mood_changes', 'irregular_periods'],
      differentialFrom: ['fever', 'hyperthyroidism', 'anxiety'],
      redFlagCombos: [
        ['hot_flashes', 'weight_loss', 'palpitations'],
        ['hot_flashes', 'male_patient']
      ]
    },
    
    clinicalContext: {
      systems: ['endocrine', 'reproductive'],
      urgency: 'routine',
      specialtyReferral: ['gynecology', 'endocrinology'],
      characteristics: {
        timing: ['frequency', 'duration', 'time_of_day'],
        quality: ['mild', 'moderate', 'severe']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['frequency', 'severity', 'menstrual_status', 'associated_symptoms', 'medications']
    }
  },
  
  'irregular_periods': {
    id: 'symptom_irregular_periods',
    primaryTerms: ['irregular periods', 'menstrual irregularity'],
    patientTerms: ['periods all over the place', 'unpredictable periods', 'missed periods'],
    medicalSynonyms: ['oligomenorrhea', 'polymenorrhea'],
    
    relationships: {
      isSubtypeOf: ['reproductive_symptoms'],
      associatedWith: ['heavy_bleeding', 'cramping', 'mood_changes'],
      differentialFrom: ['pregnancy', 'menopause', 'amenorrhea'],
      redFlagCombos: [
        ['irregular_periods', 'heavy_bleeding', 'anemia'],
        ['irregular_periods', 'hirsutism', 'weight_gain']
      ]
    },
    
    clinicalContext: {
      systems: ['reproductive', 'endocrine'],
      urgency: 'routine',
      specialtyReferral: ['gynecology'],
      characteristics: {
        pattern: ['too_frequent', 'too_infrequent', 'unpredictable'],
        flow: ['light', 'normal', 'heavy']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['pattern', 'cycle_length', 'flow', 'associated_symptoms', 'contraception']
    }
  },
  
  'pelvic_pain': {
    id: 'symptom_pelvic_pain',
    primaryTerms: ['pelvic pain'],
    patientTerms: ['lower belly pain', 'pain down there', 'groin pain'],
    medicalSynonyms: ['lower abdominal pain', 'suprapubic pain'],
    
    relationships: {
      isSubtypeOf: ['pain_symptoms'],
      associatedWith: ['urinary_symptoms', 'menstrual_symptoms', 'sexual_dysfunction'],
      differentialFrom: ['abdominal_pain', 'back_pain', 'hip_pain'],
      redFlagCombos: [
        ['pelvic_pain', 'pregnancy', 'bleeding'],
        ['pelvic_pain', 'fever', 'discharge']
      ]
    },
    
    clinicalContext: {
      systems: ['reproductive', 'urological', 'gastrointestinal'],
      urgency: 'urgent',
      specialtyReferral: ['gynecology', 'urology'],
      characteristics: {
        quality: ['cramping', 'sharp', 'dull', 'pressure'],
        timing: ['cyclic', 'constant', 'with_intercourse']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['location', 'timing', 'menstrual_relationship', 'sexual_activity', 'associated_symptoms']
    }
  },
  
  'breast_lump': {
    id: 'symptom_breast_lump',
    primaryTerms: ['breast lump', 'breast mass'],
    patientTerms: ['lump in breast', 'breast nodule', 'knot in breast'],
    medicalSynonyms: ['breast nodule', 'palpable mass'],
    
    relationships: {
      isSubtypeOf: ['reproductive_symptoms'],
      associatedWith: ['breast_pain', 'nipple_discharge', 'skin_changes'],
      differentialFrom: ['fibrocystic_changes', 'normal_breast_tissue'],
      redFlagCombos: [
        ['breast_lump', 'skin_changes', 'nipple_retraction'],
        ['breast_lump', 'fixed', 'hard']
      ]
    },
    
    clinicalContext: {
      systems: ['reproductive'],
      urgency: 'urgent',
      specialtyReferral: ['gynecology', 'oncology'],
      flags: {
        isRedFlag: false,
        isYellowFlag: true,
        isPediatricConcern: false,
        isGeriatricConcern: false,
        isPregnancyConcern: true
      }
    },
    
    validationRules: {
      requiresFollowUp: ['location', 'size', 'consistency', 'mobility', 'duration', 'menstrual_variation']
    }
  },
  
  'weakness': {
    id: 'symptom_weakness',
    primaryTerms: ['weakness'],
    patientTerms: ['weak', 'no strength', 'can\'t lift things', 'legs give out'],
    medicalSynonyms: ['asthenia', 'paresis'],
    
    relationships: {
      isSubtypeOf: ['neurological_symptoms', 'general_symptoms'],
      hasSubtypes: ['focal_weakness', 'generalized_weakness'],
      associatedWith: ['fatigue', 'numbness', 'difficulty_walking'],
      differentialFrom: ['fatigue', 'deconditioning', 'malaise'],
      redFlagCombos: [
        ['weakness', 'sudden_onset', 'facial_droop'],
        ['weakness', 'ascending_pattern'],
        ['weakness', 'bowel_bladder_dysfunction']
      ]
    },
    
    clinicalContext: {
      systems: ['neurological', 'musculoskeletal'],
      urgency: 'urgent',
      specialtyReferral: ['neurology'],
      characteristics: {
        distribution: ['focal', 'generalized', 'proximal', 'distal'],
        progression: ['sudden', 'gradual', 'fluctuating']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['location', 'onset', 'progression', 'pattern', 'associated_symptoms']
    }
  },
  
  'difficulty_walking': {
    id: 'symptom_difficulty_walking',
    primaryTerms: ['difficulty walking', 'gait disturbance'],
    patientTerms: ['can\'t walk right', 'unsteady walking', 'stumbling', 'dragging foot'],
    medicalSynonyms: ['gait abnormality', 'ataxia'],
    
    relationships: {
      isSubtypeOf: ['neurological_symptoms', 'musculoskeletal_symptoms'],
      associatedWith: ['weakness', 'numbness', 'pain', 'dizziness'],
      differentialFrom: ['arthritis', 'injury', 'deconditioning'],
      redFlagCombos: [
        ['difficulty_walking', 'sudden_onset'],
        ['difficulty_walking', 'incontinence', 'confusion']
      ]
    },
    
    clinicalContext: {
      systems: ['neurological', 'musculoskeletal'],
      urgency: 'urgent',
      specialtyReferral: ['neurology', 'orthopedics'],
      characteristics: {
        pattern: ['ataxic', 'spastic', 'steppage', 'waddling'],
        onset: ['sudden', 'gradual', 'progressive']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['pattern', 'onset', 'falls', 'pain', 'associated_symptoms']
    }
  },
  
  'memory_loss': {
    id: 'symptom_memory_loss',
    primaryTerms: ['memory loss', 'forgetfulness'],
    patientTerms: ['forgetting things', 'can\'t remember', 'memory problems', 'losing my mind'],
    medicalSynonyms: ['amnesia', 'cognitive impairment'],
    
    relationships: {
      isSubtypeOf: ['neurological_symptoms'],
      hasSubtypes: ['short_term_memory_loss', 'long_term_memory_loss'],
      associatedWith: ['confusion', 'difficulty_concentrating', 'mood_changes'],
      differentialFrom: ['normal_aging', 'stress', 'depression'],
      redFlagCombos: [
        ['memory_loss', 'personality_changes', 'progressive'],
        ['memory_loss', 'sudden_onset', 'confusion']
      ]
    },
    
    clinicalContext: {
      systems: ['neurological', 'psychiatric'],
      urgency: 'routine',
      specialtyReferral: ['neurology', 'psychiatry'],
      characteristics: {
        type: ['recent', 'remote', 'both'],
        progression: ['stable', 'progressive', 'fluctuating']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['duration', 'progression', 'impact_on_function', 'associated_symptoms', 'medications']
    }
  },
  
  'difficulty_concentrating': {
    id: 'symptom_difficulty_concentrating',
    primaryTerms: ['difficulty concentrating', 'poor concentration'],
    patientTerms: ['can\'t focus', 'brain fog', 'scattered thoughts', 'easily distracted'],
    medicalSynonyms: ['attention deficit', 'cognitive dysfunction'],
    
    relationships: {
      isSubtypeOf: ['neurological_symptoms', 'psychiatric_symptoms'],
      associatedWith: ['fatigue', 'anxiety', 'depression', 'sleep_problems'],
      differentialFrom: ['ADHD', 'normal_stress_response'],
      redFlagCombos: [
        ['difficulty_concentrating', 'memory_loss', 'personality_changes'],
        ['difficulty_concentrating', 'headache', 'vision_changes']
      ]
    },
    
    clinicalContext: {
      systems: ['neurological', 'psychiatric'],
      urgency: 'routine',
      characteristics: {
        pattern: ['constant', 'intermittent', 'situational'],
        impact: ['mild', 'moderate', 'severe']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['duration', 'triggers', 'impact_on_work', 'sleep_quality', 'mood_symptoms']
    }
  },
  
  'speech_difficulty': {
    id: 'symptom_speech_difficulty',
    primaryTerms: ['speech difficulty', 'speech problems'],
    patientTerms: ['slurred speech', 'can\'t speak clearly', 'words come out wrong'],
    medicalSynonyms: ['dysarthria', 'aphasia', 'dysphasia'],
    
    relationships: {
      isSubtypeOf: ['neurological_symptoms'],
      hasSubtypes: ['slurred_speech', 'word_finding_difficulty', 'inability_to_speak'],
      associatedWith: ['weakness', 'confusion', 'facial_droop'],
      differentialFrom: ['dental_problems', 'intoxication'],
      redFlagCombos: [
        ['speech_difficulty', 'sudden_onset', 'weakness'],
        ['speech_difficulty', 'confusion', 'headache']
      ]
    },
    
    clinicalContext: {
      systems: ['neurological'],
      urgency: 'emergent',
      specialtyReferral: ['neurology', 'emergency_medicine'],
      flags: {
        isRedFlag: true,
        isYellowFlag: false,
        isPediatricConcern: true,
        isGeriatricConcern: true,
        isPregnancyConcern: true
      }
    },
    
    validationRules: {
      requiresFollowUp: ['onset', 'type', 'progression', 'associated_symptoms', 'ability_to_understand']
    }
  },
  
  'hallucinations': {
    id: 'symptom_hallucinations',
    primaryTerms: ['hallucinations'],
    patientTerms: ['seeing things', 'hearing voices', 'imagining things'],
    medicalSynonyms: ['perceptual disturbance', 'psychotic symptoms'],
    
    relationships: {
      isSubtypeOf: ['psychiatric_symptoms'],
      hasSubtypes: ['auditory', 'visual', 'tactile', 'olfactory'],
      associatedWith: ['delusions', 'confusion', 'sleep_deprivation'],
      differentialFrom: ['illusions', 'vivid_dreams', 'spiritual_experiences'],
      redFlagCombos: [
        ['hallucinations', 'fever', 'confusion'],
        ['hallucinations', 'new_medications'],
        ['hallucinations', 'substance_use']
      ]
    },
    
    clinicalContext: {
      systems: ['psychiatric', 'neurological'],
      urgency: 'urgent',
      specialtyReferral: ['psychiatry', 'neurology'],
      characteristics: {
        type: ['auditory', 'visual', 'tactile', 'olfactory'],
        content: ['commanding', 'commentary', 'simple', 'complex']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['type', 'content', 'frequency', 'triggers', 'insight', 'substance_use']
    }
  },
  
  'suicidal_thoughts': {
    id: 'symptom_suicidal_thoughts',
    primaryTerms: ['suicidal thoughts', 'suicidal ideation'],
    patientTerms: ['want to die', 'thinking of ending it', 'no point in living'],
    medicalSynonyms: ['self-harm thoughts', 'death wish'],
    
    relationships: {
      isSubtypeOf: ['psychiatric_symptoms'],
      associatedWith: ['depression', 'hopelessness', 'anxiety'],
      differentialFrom: ['passive_death_wish', 'existential_thoughts'],
      redFlagCombos: [
        ['suicidal_thoughts', 'plan', 'means'],
        ['suicidal_thoughts', 'previous_attempts'],
        ['suicidal_thoughts', 'substance_abuse']
      ]
    },
    
    clinicalContext: {
      systems: ['psychiatric'],
      urgency: 'emergent',
      specialtyReferral: ['psychiatry', 'emergency_medicine'],
      flags: {
        isRedFlag: true,
        isYellowFlag: false,
        isPediatricConcern: true,
        isGeriatricConcern: true,
        isPregnancyConcern: true
      }
    },
    
    validationRules: {
      requiresFollowUp: ['intent', 'plan', 'means', 'protective_factors', 'support_system', 'previous_attempts']
    }
  },
  
  'excessive_thirst': {
    id: 'symptom_excessive_thirst',
    primaryTerms: ['excessive thirst', 'polydipsia'],
    patientTerms: ['always thirsty', 'can\'t quench thirst', 'drinking all the time'],
    medicalSynonyms: ['increased thirst'],
    
    relationships: {
      isSubtypeOf: ['endocrine_symptoms'],
      associatedWith: ['frequent_urination', 'dry_mouth', 'fatigue'],
      differentialFrom: ['dry_mouth', 'dehydration', 'habit'],
      redFlagCombos: [
        ['excessive_thirst', 'frequent_urination', 'weight_loss'],
        ['excessive_thirst', 'confusion', 'fruity_breath']
      ]
    },
    
    clinicalContext: {
      systems: ['endocrine'],
      urgency: 'routine',
      specialtyReferral: ['endocrinology'],
      characteristics: {
        severity: ['mild', 'moderate', 'severe'],
        timing: ['constant', 'intermittent']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['amount_drinking', 'urination_frequency', 'medications', 'associated_symptoms']
    }
  },
  
  'excessive_hunger': {
    id: 'symptom_excessive_hunger',
    primaryTerms: ['excessive hunger', 'polyphagia'],
    patientTerms: ['always hungry', 'can\'t get full', 'eating all the time'],
    medicalSynonyms: ['increased appetite', 'hyperphagia'],
    
    relationships: {
      isSubtypeOf: ['endocrine_symptoms'],
      associatedWith: ['weight_changes', 'fatigue', 'mood_changes'],
      differentialFrom: ['emotional_eating', 'boredom_eating'],
      redFlagCombos: [
        ['excessive_hunger', 'weight_loss', 'thirst'],
        ['excessive_hunger', 'tremor', 'sweating']
      ]
    },
    
    clinicalContext: {
      systems: ['endocrine', 'psychiatric'],
      urgency: 'routine',
      characteristics: {
        pattern: ['constant', 'episodic', 'specific_times']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['duration', 'weight_changes', 'eating_pattern', 'associated_symptoms']
    }
  },
  
  'hair_loss': {
    id: 'symptom_hair_loss',
    primaryTerms: ['hair loss', 'alopecia'],
    patientTerms: ['losing hair', 'balding', 'hair falling out', 'thinning hair'],
    medicalSynonyms: ['baldness'],
    
    relationships: {
      isSubtypeOf: ['dermatological_symptoms'],
      hasSubtypes: ['patchy', 'diffuse', 'total'],
      associatedWith: ['thyroid_symptoms', 'stress', 'nutritional_deficiency'],
      differentialFrom: ['normal_shedding', 'male_pattern_baldness'],
      redFlagCombos: [
        ['hair_loss', 'weight_changes', 'fatigue'],
        ['hair_loss', 'rash', 'joint_pain']
      ]
    },
    
    clinicalContext: {
      systems: ['dermatological', 'endocrine'],
      urgency: 'routine',
      specialtyReferral: ['dermatology'],
      characteristics: {
        pattern: ['patchy', 'diffuse', 'frontal', 'total'],
        onset: ['sudden', 'gradual']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['pattern', 'duration', 'associated_symptoms', 'medications', 'stressors']
    }
  },
  
  'dry_skin': {
    id: 'symptom_dry_skin',
    primaryTerms: ['dry skin', 'xerosis'],
    patientTerms: ['flaky skin', 'scaly skin', 'rough skin', 'ashy skin'],
    medicalSynonyms: ['xeroderma'],
    
    relationships: {
      isSubtypeOf: ['dermatological_symptoms'],
      associatedWith: ['itching', 'cracking', 'redness'],
      differentialFrom: ['eczema', 'psoriasis', 'ichthyosis'],
      redFlagCombos: [
        ['dry_skin', 'weight_gain', 'cold_intolerance'],
        ['dry_skin', 'excessive_thirst', 'frequent_urination']
      ]
    },
    
    clinicalContext: {
      systems: ['dermatological'],
      urgency: 'routine',
      characteristics: {
        severity: ['mild', 'moderate', 'severe'],
        distribution: ['localized', 'generalized']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['location', 'duration', 'severity', 'associated_symptoms', 'skincare_routine']
    }
  },
  
  'nail_changes': {
    id: 'symptom_nail_changes',
    primaryTerms: ['nail changes', 'nail abnormalities'],
    patientTerms: ['weird nails', 'nail discoloration', 'brittle nails', 'nail spots'],
    medicalSynonyms: ['onychodystrophy'],
    
    relationships: {
      isSubtypeOf: ['dermatological_symptoms'],
      associatedWith: ['fungal_infection', 'psoriasis', 'trauma'],
      differentialFrom: ['normal_aging', 'cosmetic_damage'],
      redFlagCombos: [
        ['nail_changes', 'clubbing', 'shortness_of_breath'],
        ['nail_changes', 'dark_lines', 'single_nail']
      ]
    },
    
    clinicalContext: {
      systems: ['dermatological'],
      urgency: 'routine',
      specialtyReferral: ['dermatology'],
      characteristics: {
        type: ['discoloration', 'thickening', 'pitting', 'ridging'],
        distribution: ['single_nail', 'multiple_nails', 'all_nails']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['appearance', 'affected_nails', 'duration', 'trauma_history', 'associated_symptoms']
    }
  },
  
  'eye_redness': {
    id: 'symptom_eye_redness',
    primaryTerms: ['eye redness', 'red eye'],
    patientTerms: ['bloodshot eyes', 'pink eye', 'red eyes'],
    medicalSynonyms: ['conjunctival injection', 'hyperemia'],
    
    relationships: {
      isSubtypeOf: ['ophthalmologic_symptoms'],
      associatedWith: ['eye_pain', 'discharge', 'vision_changes', 'itching'],
      differentialFrom: ['subconjunctival_hemorrhage', 'normal_variation'],
      redFlagCombos: [
        ['eye_redness', 'severe_pain', 'vision_loss'],
        ['eye_redness', 'photophobia', 'halos']
      ]
    },
    
    clinicalContext: {
      systems: ['ophthalmologic'],
      urgency: 'routine',
      specialtyReferral: ['ophthalmology'],
      characteristics: {
        pattern: ['diffuse', 'sectoral', 'limbal'],
        discharge: ['none', 'watery', 'purulent', 'mucoid']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['onset', 'discharge', 'vision_changes', 'pain', 'contact_lens_use']
    }
  },
  
  'eye_discharge': {
    id: 'symptom_eye_discharge',
    primaryTerms: ['eye discharge'],
    patientTerms: ['eye gunk', 'crusty eyes', 'eye pus', 'mattering'],
    medicalSynonyms: ['ocular discharge', 'rheum'],
    
    relationships: {
      isSubtypeOf: ['ophthalmologic_symptoms'],
      associatedWith: ['eye_redness', 'itching', 'crusting'],
      differentialFrom: ['normal_tears', 'allergic_tearing'],
      redFlagCombos: [
        ['eye_discharge', 'vision_changes', 'severe_pain'],
        ['eye_discharge', 'corneal_opacity']
      ]
    },
    
    clinicalContext: {
      systems: ['ophthalmologic'],
      urgency: 'routine',
      characteristics: {
        quality: ['watery', 'mucoid', 'purulent', 'bloody'],
        timing: ['morning', 'constant', 'intermittent']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['character', 'amount', 'associated_symptoms', 'contact_history']
    }
  },
  
  'floaters': {
    id: 'symptom_floaters',
    primaryTerms: ['floaters', 'eye floaters'],
    patientTerms: ['spots in vision', 'floating spots', 'cobwebs in vision'],
    medicalSynonyms: ['vitreous floaters', 'muscae volitantes'],
    
    relationships: {
      isSubtypeOf: ['ophthalmologic_symptoms'],
      associatedWith: ['flashes', 'vision_changes'],
      differentialFrom: ['migraine_aura', 'visual_hallucinations'],
      redFlagCombos: [
        ['floaters', 'sudden_increase', 'flashes'],
        ['floaters', 'curtain_vision_loss']
      ]
    },
    
    clinicalContext: {
      systems: ['ophthalmologic'],
      urgency: 'urgent',
      specialtyReferral: ['ophthalmology'],
      flags: {
        isRedFlag: true,
        isYellowFlag: false,
        isPediatricConcern: false,
        isGeriatricConcern: true,
        isPregnancyConcern: false
      }
    },
    
    validationRules: {
      requiresFollowUp: ['onset', 'number', 'progression', 'associated_flashes', 'vision_changes']
    }
  },
  
  'photophobia': {
    id: 'symptom_photophobia',
    primaryTerms: ['photophobia', 'light sensitivity'],
    patientTerms: ['eyes hurt in light', 'can\'t stand light', 'bright lights bother me'],
    medicalSynonyms: ['light intolerance'],
    
    relationships: {
      isSubtypeOf: ['ophthalmologic_symptoms', 'neurological_symptoms'],
      associatedWith: ['headache', 'eye_pain', 'nausea'],
      differentialFrom: ['normal_bright_light_response'],
      redFlagCombos: [
        ['photophobia', 'severe_headache', 'stiff_neck'],
        ['photophobia', 'eye_pain', 'vision_changes']
      ]
    },
    
    clinicalContext: {
      systems: ['ophthalmologic', 'neurological'],
      urgency: 'urgent',
      characteristics: {
        severity: ['mild', 'moderate', 'severe'],
        triggers: ['all_light', 'bright_light', 'specific_wavelengths']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['onset', 'severity', 'associated_symptoms', 'eye_pain', 'headache']
    }
  },
  
  'snoring': {
    id: 'symptom_snoring',
    primaryTerms: ['snoring'],
    patientTerms: ['loud breathing at night', 'noisy sleeping'],
    medicalSynonyms: ['stertor'],
    
    relationships: {
      isSubtypeOf: ['otolaryngologic_symptoms', 'sleep_symptoms'],
      associatedWith: ['daytime_sleepiness', 'witnessed_apneas', 'morning_headache'],
      differentialFrom: ['sleep_talking', 'normal_breathing'],
      redFlagCombos: [
        ['snoring', 'witnessed_apneas', 'daytime_sleepiness'],
        ['snoring', 'hypertension', 'obesity']
      ]
    },
    
    clinicalContext: {
      systems: ['otolaryngologic'],
      urgency: 'routine',
      specialtyReferral: ['otolaryngology', 'sleep_medicine'],
      characteristics: {
        pattern: ['positional', 'constant', 'intermittent'],
        loudness: ['soft', 'moderate', 'loud']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['frequency', 'witnessed_apneas', 'daytime_symptoms', 'sleep_position']
    }
  },
  
  'hoarseness': {
    id: 'symptom_hoarseness',
    primaryTerms: ['hoarseness', 'voice changes'],
    patientTerms: ['raspy voice', 'lost voice', 'croaky voice', 'voice sounds different'],
    medicalSynonyms: ['dysphonia', 'vocal changes'],
    
    relationships: {
      isSubtypeOf: ['otolaryngologic_symptoms'],
      associatedWith: ['sore_throat', 'cough', 'throat_clearing'],
      differentialFrom: ['normal_voice_fatigue', 'puberty_changes'],
      redFlagCombos: [
        ['hoarseness', 'duration_over_2_weeks', 'smoking_history'],
        ['hoarseness', 'difficulty_swallowing', 'weight_loss']
      ]
    },
    
    clinicalContext: {
      systems: ['otolaryngologic'],
      urgency: 'routine',
      specialtyReferral: ['otolaryngology'],
      characteristics: {
        quality: ['raspy', 'breathy', 'strained', 'weak'],
        pattern: ['constant', 'intermittent', 'progressive']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['duration', 'voice_use', 'smoking_history', 'associated_symptoms', 'reflux_symptoms']
    }
  },
  
  'bad_breath': {
    id: 'symptom_bad_breath',
    primaryTerms: ['bad breath', 'halitosis'],
    patientTerms: ['stinky breath', 'foul breath', 'mouth odor'],
    medicalSynonyms: ['oral malodor', 'fetor oris'],
    
    relationships: {
      isSubtypeOf: ['otolaryngologic_symptoms', 'gastrointestinal_symptoms'],
      associatedWith: ['dry_mouth', 'post_nasal_drip', 'dental_problems'],
      differentialFrom: ['temporary_food_odor'],
      redFlagCombos: [
        ['bad_breath', 'fruity_odor', 'excessive_thirst'],
        ['bad_breath', 'liver_disease_symptoms']
      ]
    },
    
    clinicalContext: {
      systems: ['otolaryngologic', 'gastrointestinal'],
      urgency: 'routine',
      characteristics: {
        quality: ['sulfur', 'fruity', 'fecal', 'fishy'],
        timing: ['morning', 'constant', 'after_eating']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['duration', 'oral_hygiene', 'dental_care', 'associated_symptoms', 'medications']
    }
  },
  
  'tooth_pain': {
    id: 'symptom_tooth_pain',
    primaryTerms: ['tooth pain', 'toothache'],
    patientTerms: ['tooth hurts', 'dental pain', 'tooth sensitivity'],
    medicalSynonyms: ['odontalgia', 'dental pain'],
    
    relationships: {
      isSubtypeOf: ['pain_symptoms'],
      associatedWith: ['jaw_pain', 'ear_pain', 'headache'],
      differentialFrom: ['TMJ_pain', 'trigeminal_neuralgia'],
      redFlagCombos: [
        ['tooth_pain', 'facial_swelling', 'fever'],
        ['tooth_pain', 'difficulty_swallowing']
      ]
    },
    
    clinicalContext: {
      systems: ['otolaryngologic'],
      urgency: 'routine',
      specialtyReferral: ['dentistry'],
      characteristics: {
        quality: ['sharp', 'throbbing', 'sensitive', 'constant'],
        triggers: ['hot', 'cold', 'sweet', 'pressure']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['location', 'triggers', 'duration', 'dental_history', 'swelling']
    }
  },
  
  'leg_swelling': {
    id: 'symptom_leg_swelling',
    primaryTerms: ['leg swelling', 'ankle swelling'],
    patientTerms: ['puffy legs', 'swollen ankles', 'fluid in legs'],
    medicalSynonyms: ['lower extremity edema', 'peripheral edema'],
    
    relationships: {
      isSubtypeOf: ['cardiovascular_symptoms'],
      associatedWith: ['shortness_of_breath', 'weight_gain', 'fatigue'],
      differentialFrom: ['lymphedema', 'lipedema', 'cellulitis'],
      redFlagCombos: [
        ['leg_swelling', 'unilateral', 'pain', 'warmth'],
        ['leg_swelling', 'shortness_of_breath', 'chest_pain']
      ]
    },
    
    clinicalContext: {
      systems: ['cardiovascular', 'urological'],
      urgency: 'routine',
      characteristics: {
        distribution: ['bilateral', 'unilateral', 'ankle', 'whole_leg'],
        quality: ['pitting', 'non_pitting']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['distribution', 'timing', 'associated_symptoms', 'medications', 'recent_travel']
    }
  },
  
  'leg_cramps': {
    id: 'symptom_leg_cramps',
    primaryTerms: ['leg cramps', 'muscle cramps'],
    patientTerms: ['charley horse', 'leg spasms', 'calf cramps'],
    medicalSynonyms: ['muscle spasms', 'nocturnal cramps'],
    
    relationships: {
      isSubtypeOf: ['musculoskeletal_symptoms'],
      associatedWith: ['dehydration', 'electrolyte_imbalance', 'poor_circulation'],
      differentialFrom: ['claudication', 'restless_legs', 'DVT'],
      redFlagCombos: [
        ['leg_cramps', 'weakness', 'muscle_wasting'],
        ['leg_cramps', 'dark_urine', 'muscle_pain']
      ]
    },
    
    clinicalContext: {
      systems: ['musculoskeletal', 'neurological'],
      urgency: 'routine',
      characteristics: {
        timing: ['nocturnal', 'exercise_related', 'random'],
        location: ['calf', 'thigh', 'foot']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['frequency', 'triggers', 'duration', 'medications', 'hydration_status']
    }
  },
  
  'claudication': {
    id: 'symptom_claudication',
    primaryTerms: ['claudication', 'leg pain with walking'],
    patientTerms: ['legs hurt when walking', 'have to stop walking', 'calf pain with exercise'],
    medicalSynonyms: ['intermittent claudication', 'vascular claudication'],
    
    relationships: {
      isSubtypeOf: ['cardiovascular_symptoms', 'pain_symptoms'],
      associatedWith: ['cold_feet', 'leg_weakness', 'numbness'],
      differentialFrom: ['spinal_stenosis', 'muscle_cramps', 'arthritis'],
      redFlagCombos: [
        ['claudication', 'rest_pain', 'non_healing_wounds'],
        ['claudication', 'acute_onset', 'cold_limb']
      ]
    },
    
    clinicalContext: {
      systems: ['cardiovascular'],
      urgency: 'routine',
      specialtyReferral: ['vascular_surgery', 'cardiology'],
      characteristics: {
        location: ['calf', 'thigh', 'buttock'],
        relief: ['rest', 'sitting', 'leaning_forward']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['walking_distance', 'relief_time', 'progression', 'risk_factors', 'pulses']
    }
  },
  
  'facial_swelling': {
    id: 'symptom_facial_swelling',
    primaryTerms: ['facial swelling', 'face swelling'],
    patientTerms: ['puffy face', 'swollen face', 'face puffiness'],
    medicalSynonyms: ['facial edema', 'angioedema'],
    
    relationships: {
      isSubtypeOf: ['general_symptoms'],
      associatedWith: ['rash', 'itching', 'difficulty_breathing'],
      differentialFrom: ['weight_gain', 'cushings', 'mumps'],
      redFlagCombos: [
        ['facial_swelling', 'difficulty_breathing', 'tongue_swelling'],
        ['facial_swelling', 'recent_medication', 'lip_swelling']
      ]
    },
    
    clinicalContext: {
      systems: ['immunologic', 'general'],
      urgency: 'urgent',
      specialtyReferral: ['allergy_immunology', 'emergency_medicine'],
      flags: {
        isRedFlag: true,
        isYellowFlag: false,
        isPediatricConcern: true,
        isGeriatricConcern: true,
        isPregnancyConcern: true
      }
    },
    
    validationRules: {
      requiresFollowUp: ['onset', 'triggers', 'breathing_difficulty', 'medications', 'allergies']
    }
  },
  
  'lip_swelling': {
    id: 'symptom_lip_swelling',
    primaryTerms: ['lip swelling', 'swollen lips'],
    patientTerms: ['puffy lips', 'big lips', 'lip puffiness'],
    medicalSynonyms: ['labial edema'],
    
    relationships: {
      isSubtypeOf: ['general_symptoms'],
      associatedWith: ['facial_swelling', 'tongue_swelling', 'rash'],
      differentialFrom: ['trauma', 'infection', 'cosmetic_reaction'],
      redFlagCombos: [
        ['lip_swelling', 'difficulty_breathing', 'rapid_onset'],
        ['lip_swelling', 'tongue_swelling', 'throat_tightness']
      ]
    },
    
    clinicalContext: {
      systems: ['immunologic'],
      urgency: 'urgent',
      flags: {
        isRedFlag: true,
        isYellowFlag: false,
        isPediatricConcern: true,
        isGeriatricConcern: true,
        isPregnancyConcern: true
      }
    },
    
    validationRules: {
      requiresFollowUp: ['onset_speed', 'triggers', 'other_swelling', 'breathing', 'allergies']
    }
  },
  
  'mouth_sores': {
    id: 'symptom_mouth_sores',
    primaryTerms: ['mouth sores', 'oral ulcers'],
    patientTerms: ['canker sores', 'mouth ulcers', 'sores in mouth'],
    medicalSynonyms: ['aphthous ulcers', 'stomatitis'],
    
    relationships: {
      isSubtypeOf: ['otolaryngologic_symptoms'],
      associatedWith: ['difficulty_eating', 'pain', 'fever'],
      differentialFrom: ['cold_sores', 'trauma', 'cancer'],
      redFlagCombos: [
        ['mouth_sores', 'non_healing', 'smoking_history'],
        ['mouth_sores', 'weight_loss', 'difficulty_swallowing']
      ]
    },
    
    clinicalContext: {
      systems: ['otolaryngologic'],
      urgency: 'routine',
      characteristics: {
        number: ['single', 'multiple'],
        location: ['tongue', 'cheek', 'lips', 'gums']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['duration', 'frequency', 'triggers', 'associated_symptoms', 'dental_care']
    }
  },
  
  // ===== ADDITIONAL SYMPTOMS TO REACH 100 =====
  'bloating': {
    id: 'symptom_bloating',
    primaryTerms: ['bloating', 'abdominal bloating'],
    patientTerms: ['feel bloated', 'stomach feels full', 'belly swollen', 'gassy'],
    medicalSynonyms: ['abdominal distension', 'gas retention'],
    
    relationships: {
      isSubtypeOf: ['gastrointestinal_symptoms'],
      associatedWith: ['gas', 'constipation', 'abdominal_pain'],
      differentialFrom: ['ascites', 'pregnancy', 'weight_gain'],
      redFlagCombos: [
        ['bloating', 'persistent', 'weight_loss'],
        ['bloating', 'vomiting', 'severe_pain']
      ]
    },
    
    clinicalContext: {
      systems: ['gastrointestinal'],
      urgency: 'routine',
      characteristics: {
        timing: ['after_meals', 'constant', 'cyclical'],
        severity: ['mild', 'moderate', 'severe']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['timing', 'triggers', 'associated_symptoms', 'bowel_habits', 'diet']
    }
  },
  
  'heartburn': {
    id: 'symptom_heartburn',
    primaryTerms: ['heartburn', 'acid reflux'],
    patientTerms: ['burning in chest', 'acid coming up', 'indigestion'],
    medicalSynonyms: ['pyrosis', 'acid indigestion'],
    
    relationships: {
      isSubtypeOf: ['gastrointestinal_symptoms'],
      associatedWith: ['regurgitation', 'chest_pain', 'nausea'],
      differentialFrom: ['cardiac_chest_pain', 'esophageal_spasm'],
      redFlagCombos: [
        ['heartburn', 'weight_loss', 'dysphagia'],
        ['heartburn', 'vomiting_blood']
      ]
    },
    
    clinicalContext: {
      systems: ['gastrointestinal'],
      urgency: 'routine',
      characteristics: {
        timing: ['after_meals', 'lying_down', 'bending_over'],
        triggers: ['spicy_foods', 'fatty_foods', 'alcohol']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['frequency', 'severity', 'triggers', 'relief_measures', 'alarm_symptoms']
    }
  },
  
  'gas': {
    id: 'symptom_gas',
    primaryTerms: ['gas', 'flatulence'],
    patientTerms: ['passing gas', 'farting too much', 'wind', 'gassy'],
    medicalSynonyms: ['intestinal gas', 'flatus'],
    
    relationships: {
      isSubtypeOf: ['gastrointestinal_symptoms'],
      associatedWith: ['bloating', 'abdominal_pain', 'dietary_changes'],
      differentialFrom: ['bowel_obstruction', 'IBS'],
      redFlagCombos: [
        ['gas', 'severe_pain', 'vomiting'],
        ['gas', 'blood_in_stool', 'weight_loss']
      ]
    },
    
    clinicalContext: {
      systems: ['gastrointestinal'],
      urgency: 'routine',
      characteristics: {
        frequency: ['occasional', 'frequent', 'excessive'],
        odor: ['odorless', 'foul_smelling']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['frequency', 'associated_symptoms', 'dietary_triggers', 'new_medications']
    }
  },
  
  'appetite_loss': {
    id: 'symptom_appetite_loss',
    primaryTerms: ['appetite loss', 'loss of appetite'],
    patientTerms: ['not hungry', 'don\'t want to eat', 'no appetite'],
    medicalSynonyms: ['anorexia', 'decreased appetite'],
    
    relationships: {
      isSubtypeOf: ['general_symptoms'],
      associatedWith: ['weight_loss', 'nausea', 'fatigue'],
      differentialFrom: ['early_satiety', 'food_aversion'],
      redFlagCombos: [
        ['appetite_loss', 'weight_loss', 'night_sweats'],
        ['appetite_loss', 'jaundice', 'abdominal_pain']
      ]
    },
    
    clinicalContext: {
      systems: ['gastrointestinal', 'general'],
      urgency: 'routine',
      characteristics: {
        duration: ['acute', 'chronic'],
        severity: ['mild', 'moderate', 'complete']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['duration', 'weight_changes', 'associated_symptoms', 'medications', 'mood']
    }
  },
  
  'chills': {
    id: 'symptom_chills',
    primaryTerms: ['chills'],
    patientTerms: ['shivering', 'feel cold', 'shaking with cold', 'rigors'],
    medicalSynonyms: ['rigor', 'shaking chills'],
    
    relationships: {
      isSubtypeOf: ['general_symptoms'],
      associatedWith: ['fever', 'sweating', 'body_aches'],
      differentialFrom: ['feeling_cold', 'anxiety_tremor'],
      redFlagCombos: [
        ['chills', 'high_fever', 'confusion'],
        ['chills', 'severe_headache', 'stiff_neck']
      ]
    },
    
    clinicalContext: {
      systems: ['infectious', 'general'],
      urgency: 'routine',
      characteristics: {
        pattern: ['with_fever', 'without_fever'],
        severity: ['mild', 'moderate', 'severe_rigors']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['fever_presence', 'duration', 'associated_symptoms', 'exposures']
    }
  },
  
  'body_aches': {
    id: 'symptom_body_aches',
    primaryTerms: ['body aches'],
    patientTerms: ['aching all over', 'whole body hurts', 'flu-like aches'],
    medicalSynonyms: ['myalgias', 'generalized pain'],
    
    relationships: {
      isSubtypeOf: ['pain_symptoms', 'general_symptoms'],
      associatedWith: ['fever', 'fatigue', 'weakness'],
      differentialFrom: ['fibromyalgia', 'specific_muscle_pain'],
      redFlagCombos: [
        ['body_aches', 'dark_urine', 'weakness'],
        ['body_aches', 'rash', 'joint_swelling']
      ]
    },
    
    clinicalContext: {
      systems: ['general', 'infectious'],
      urgency: 'routine',
      characteristics: {
        distribution: ['generalized', 'regional'],
        quality: ['dull', 'aching', 'throbbing']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['onset', 'associated_symptoms', 'recent_activity', 'medications']
    }
  },
  
  'stiff_neck': {
    id: 'symptom_stiff_neck',
    primaryTerms: ['stiff neck', 'neck stiffness'],
    patientTerms: ['can\'t move neck', 'neck locked up', 'rigid neck'],
    medicalSynonyms: ['nuchal rigidity', 'cervical stiffness'],
    
    relationships: {
      isSubtypeOf: ['musculoskeletal_symptoms', 'neurological_symptoms'],
      associatedWith: ['headache', 'fever', 'neck_pain'],
      differentialFrom: ['muscle_strain', 'torticollis'],
      redFlagCombos: [
        ['stiff_neck', 'fever', 'headache', 'photophobia'],
        ['stiff_neck', 'rash', 'confusion']
      ]
    },
    
    clinicalContext: {
      systems: ['neurological', 'musculoskeletal'],
      urgency: 'urgent',
      flags: {
        isRedFlag: true,
        isYellowFlag: false,
        isPediatricConcern: true,
        isGeriatricConcern: true,
        isPregnancyConcern: true
      }
    },
    
    validationRules: {
      requiresFollowUp: ['onset', 'fever', 'headache', 'rash', 'trauma_history']
    }
  },
  
  'difficulty_sleeping': {
    id: 'symptom_difficulty_sleeping',
    primaryTerms: ['difficulty sleeping', 'sleep problems'],
    patientTerms: ['can\'t fall asleep', 'tossing and turning', 'restless sleep'],
    medicalSynonyms: ['sleep disturbance', 'poor sleep quality'],
    
    relationships: {
      isSubtypeOf: ['psychiatric_symptoms', 'general_symptoms'],
      hasSubtypes: ['insomnia', 'frequent_awakening', 'early_awakening'],
      associatedWith: ['anxiety', 'depression', 'pain'],
      differentialFrom: ['sleep_apnea', 'circadian_rhythm_disorder'],
      redFlagCombos: [
        ['difficulty_sleeping', 'weight_loss', 'night_sweats'],
        ['difficulty_sleeping', 'hallucinations']
      ]
    },
    
    clinicalContext: {
      systems: ['psychiatric', 'neurological'],
      urgency: 'routine',
      characteristics: {
        pattern: ['onset', 'maintenance', 'early_waking'],
        duration: ['acute', 'chronic']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['pattern', 'duration', 'daytime_impact', 'sleep_hygiene', 'stressors']
    }
  },
  
  'racing_thoughts': {
    id: 'symptom_racing_thoughts',
    primaryTerms: ['racing thoughts'],
    patientTerms: ['mind won\'t stop', 'thoughts going fast', 'can\'t slow down thoughts'],
    medicalSynonyms: ['flight_of_ideas', 'thought_acceleration'],
    
    relationships: {
      isSubtypeOf: ['psychiatric_symptoms'],
      associatedWith: ['anxiety', 'mania', 'insomnia'],
      differentialFrom: ['normal_worry', 'ADHD'],
      redFlagCombos: [
        ['racing_thoughts', 'decreased_sleep_need', 'grandiosity'],
        ['racing_thoughts', 'hallucinations']
      ]
    },
    
    clinicalContext: {
      systems: ['psychiatric'],
      urgency: 'routine',
      specialtyReferral: ['psychiatry'],
      characteristics: {
        content: ['worry', 'grandiose', 'disorganized'],
        timing: ['nighttime', 'constant', 'episodic']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['duration', 'sleep_impact', 'mood_symptoms', 'substance_use', 'functioning']
    }
  },
  
  'mood_swings': {
    id: 'symptom_mood_swings',
    primaryTerms: ['mood swings'],
    patientTerms: ['emotional rollercoaster', 'up and down', 'moody'],
    medicalSynonyms: ['mood lability', 'affective instability'],
    
    relationships: {
      isSubtypeOf: ['psychiatric_symptoms'],
      associatedWith: ['irritability', 'anxiety', 'depression'],
      differentialFrom: ['normal_mood_variation', 'personality_traits'],
      redFlagCombos: [
        ['mood_swings', 'suicidal_thoughts'],
        ['mood_swings', 'psychotic_symptoms']
      ]
    },
    
    clinicalContext: {
      systems: ['psychiatric'],
      urgency: 'routine',
      characteristics: {
        frequency: ['daily', 'weekly', 'monthly'],
        severity: ['mild', 'moderate', 'severe']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['pattern', 'triggers', 'impact_on_relationships', 'sleep', 'menstrual_cycle']
    }
  },
  
  'restlessness': {
    id: 'symptom_restlessness',
    primaryTerms: ['restlessness'],
    patientTerms: ['can\'t sit still', 'agitated', 'fidgety', 'antsy'],
    medicalSynonyms: ['psychomotor agitation', 'akathisia'],
    
    relationships: {
      isSubtypeOf: ['psychiatric_symptoms', 'neurological_symptoms'],
      associatedWith: ['anxiety', 'medication_side_effect', 'withdrawal'],
      differentialFrom: ['hyperactivity', 'normal_energy'],
      redFlagCombos: [
        ['restlessness', 'recent_medication_change'],
        ['restlessness', 'suicidal_thoughts']
      ]
    },
    
    clinicalContext: {
      systems: ['psychiatric', 'neurological'],
      urgency: 'routine',
      characteristics: {
        quality: ['inner', 'physical', 'both'],
        timing: ['constant', 'episodic']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['onset', 'medications', 'associated_symptoms', 'substance_use']
    }
  },
  
  'paranoia': {
    id: 'symptom_paranoia',
    primaryTerms: ['paranoia', 'paranoid thoughts'],
    patientTerms: ['people are against me', 'being watched', 'they\'re out to get me'],
    medicalSynonyms: ['persecutory ideation', 'paranoid ideation'],
    
    relationships: {
      isSubtypeOf: ['psychiatric_symptoms'],
      associatedWith: ['hallucinations', 'delusions', 'anxiety'],
      differentialFrom: ['realistic_concerns', 'hypervigilance'],
      redFlagCombos: [
        ['paranoia', 'hallucinations', 'disorganized_behavior'],
        ['paranoia', 'substance_use']
      ]
    },
    
    clinicalContext: {
      systems: ['psychiatric'],
      urgency: 'urgent',
      specialtyReferral: ['psychiatry'],
      flags: {
        isRedFlag: true,
        isYellowFlag: false,
        isPediatricConcern: true,
        isGeriatricConcern: true,
        isPregnancyConcern: true
      }
    },
    
    validationRules: {
      requiresFollowUp: ['content', 'duration', 'impact_on_behavior', 'insight', 'substance_use']
    }
  },
  
  'panic_attacks': {
    id: 'symptom_panic_attacks',
    primaryTerms: ['panic attacks'],
    patientTerms: ['panic episodes', 'anxiety attacks', 'feeling like dying'],
    medicalSynonyms: ['acute anxiety episode'],
    
    relationships: {
      isSubtypeOf: ['anxiety', 'psychiatric_symptoms'],
      associatedWith: ['chest_pain', 'palpitations', 'sweating', 'fear'],
      differentialFrom: ['heart_attack', 'hypoglycemia', 'hyperthyroidism'],
      redFlagCombos: [
        ['panic_attacks', 'chest_pain', 'risk_factors'],
        ['panic_attacks', 'new_onset_over_45']
      ]
    },
    
    clinicalContext: {
      systems: ['psychiatric'],
      urgency: 'routine',
      characteristics: {
        duration: ['minutes', 'peak_10_minutes'],
        triggers: ['specific', 'random']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['frequency', 'triggers', 'physical_symptoms', 'avoidance_behavior']
    }
  },
  
  'loss_of_interest': {
    id: 'symptom_loss_of_interest',
    primaryTerms: ['loss of interest', 'anhedonia'],
    patientTerms: ['don\'t enjoy anything', 'nothing is fun', 'don\'t care anymore'],
    medicalSynonyms: ['apathy', 'avolition'],
    
    relationships: {
      isSubtypeOf: ['psychiatric_symptoms'],
      associatedWith: ['depression', 'fatigue', 'social_withdrawal'],
      differentialFrom: ['burnout', 'grief', 'boredom'],
      redFlagCombos: [
        ['loss_of_interest', 'suicidal_thoughts'],
        ['loss_of_interest', 'psychotic_symptoms']
      ]
    },
    
    clinicalContext: {
      systems: ['psychiatric'],
      urgency: 'routine',
      characteristics: {
        extent: ['partial', 'complete'],
        duration: ['weeks', 'months']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['duration', 'previous_interests', 'mood', 'functioning', 'suicidal_thoughts']
    }
  },
  
  'sexual_dysfunction': {
    id: 'symptom_sexual_dysfunction',
    primaryTerms: ['sexual dysfunction', 'sexual problems'],
    patientTerms: ['can\'t perform', 'no sex drive', 'problems in bed'],
    medicalSynonyms: ['erectile dysfunction', 'low libido', 'sexual disorder'],
    
    relationships: {
      isSubtypeOf: ['urological_symptoms', 'psychiatric_symptoms'],
      hasSubtypes: ['erectile_dysfunction', 'low_libido', 'orgasmic_dysfunction'],
      associatedWith: ['depression', 'anxiety', 'relationship_issues'],
      differentialFrom: ['normal_variation', 'relationship_issues'],
      redFlagCombos: [
        ['sexual_dysfunction', 'neurological_symptoms'],
        ['sexual_dysfunction', 'vascular_symptoms']
      ]
    },
    
    clinicalContext: {
      systems: ['urological', 'psychiatric', 'endocrine'],
      urgency: 'routine',
      characteristics: {
        type: ['desire', 'arousal', 'orgasm', 'pain'],
        onset: ['gradual', 'sudden']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['type', 'duration', 'medications', 'relationships', 'mood', 'medical_conditions']
    }
  },
  
  'urinary_urgency': {
    id: 'symptom_urinary_urgency',
    primaryTerms: ['urinary urgency'],
    patientTerms: ['sudden need to pee', 'can\'t hold it', 'urgent urination'],
    medicalSynonyms: ['urgent micturition'],
    
    relationships: {
      isSubtypeOf: ['urological_symptoms'],
      associatedWith: ['frequency', 'incontinence', 'dysuria'],
      differentialFrom: ['normal_urge', 'anxiety'],
      redFlagCombos: [
        ['urinary_urgency', 'fever', 'back_pain'],
        ['urinary_urgency', 'neurological_symptoms']
      ]
    },
    
    clinicalContext: {
      systems: ['urological'],
      urgency: 'routine',
      characteristics: {
        severity: ['mild', 'moderate', 'severe'],
        pattern: ['constant', 'intermittent']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['frequency', 'leakage', 'pain', 'fluid_intake', 'medications']
    }
  },
  
  'nocturia': {
    id: 'symptom_nocturia',
    primaryTerms: ['nocturia'],
    patientTerms: ['peeing at night', 'waking to urinate', 'nighttime bathroom trips'],
    medicalSynonyms: ['nocturnal urination'],
    
    relationships: {
      isSubtypeOf: ['urological_symptoms'],
      associatedWith: ['sleep_disruption', 'daytime_fatigue', 'fluid_intake'],
      differentialFrom: ['nocturnal_polyuria', 'sleep_disorders'],
      redFlagCombos: [
        ['nocturia', 'leg_swelling', 'shortness_of_breath'],
        ['nocturia', 'excessive_thirst', 'weight_loss']
      ]
    },
    
    clinicalContext: {
      systems: ['urological'],
      urgency: 'routine',
      characteristics: {
        frequency: ['1-2_times', '3-4_times', 'more_than_4'],
        volume: ['small', 'large']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['frequency_per_night', 'fluid_timing', 'sleep_impact', 'daytime_symptoms']
    }
  },
  
  'rectal_pain': {
    id: 'symptom_rectal_pain',
    primaryTerms: ['rectal pain', 'anal pain'],
    patientTerms: ['bottom hurts', 'pain when pooping', 'butt pain'],
    medicalSynonyms: ['proctalgia', 'anal discomfort'],
    
    relationships: {
      isSubtypeOf: ['gastrointestinal_symptoms', 'pain_symptoms'],
      associatedWith: ['constipation', 'diarrhea', 'bleeding'],
      differentialFrom: ['hemorrhoids', 'fissure', 'abscess'],
      redFlagCombos: [
        ['rectal_pain', 'fever', 'drainage'],
        ['rectal_pain', 'bleeding', 'weight_loss']
      ]
    },
    
    clinicalContext: {
      systems: ['gastrointestinal'],
      urgency: 'routine',
      characteristics: {
        timing: ['with_defecation', 'constant', 'intermittent'],
        quality: ['sharp', 'burning', 'throbbing']
      }
    },
    
    validationRules: {
      requiresFollowUp: ['timing', 'bowel_habits', 'bleeding', 'prior_issues', 'sexual_history']
    }
  }
};

// Enhanced Medical Ontology Service with additional functionality
export class MedicalOntologyService {
  private ontology: Map<string, SymptomNode> = new Map();
  private symptomIndex: Map<string, Set<string>> = new Map(); // For fast lookup
  
  constructor() {
    // Load ontology
    Object.entries(SYMPTOM_ONTOLOGY).forEach(([key, node]) => {
      this.ontology.set(key, node);
      this.indexSymptom(node);
    });
  }
  
  private indexSymptom(node: SymptomNode) {
    // Index all terms for fast lookup
    const allTerms = [
      ...node.primaryTerms,
      ...node.patientTerms,
      ...node.medicalSynonyms,
      ...(node.commonMisspellings || [])
    ];
    
    allTerms.forEach(term => {
      const normalized = term.toLowerCase().trim();
      if (!this.symptomIndex.has(normalized)) {
        this.symptomIndex.set(normalized, new Set());
      }
      this.symptomIndex.get(normalized)!.add(node.id);
    });
  }
  
  /**
   * Check if two symptoms can be conflated or if they must be kept distinct
   */
  isValidSymptomTransition(
    stated: string, 
    interpreted: string
  ): { valid: boolean; reason?: string } {
    const statedNode = this.findSymptomNode(stated);
    const interpretedNode = this.findSymptomNode(interpreted);
    
    if (!statedNode || !interpretedNode) {
      return { valid: true }; // Can't validate unknown symptoms
    }
    
    // Check if interpretation is in the differential list
    if (statedNode.relationships.differentialFrom.includes(interpretedNode.id)) {
      return { 
        valid: false, 
        reason: `"${stated}" and "${interpreted}" are medically distinct symptoms that must not be conflated`
      };
    }
    
    // Check mutual exclusivity
    if (statedNode.validationRules.cannotCoexistWith?.includes(interpretedNode.id)) {
      return {
        valid: false,
        reason: `"${stated}" and "${interpreted}" are mutually exclusive symptoms`
      };
    }
    
    // Check if they're acceptable synonyms
    if (this.areAcceptableSynonyms(statedNode, interpretedNode)) {
      return { valid: true };
    }
    
    return { 
      valid: false, 
      reason: `Cannot interpret "${stated}" as "${interpreted}"`
    };
  }
  
  /**
   * Find symptom node by any term (optimized with index)
   */
  findSymptomNode(term: string): SymptomNode | undefined {
    const normalizedTerm = term.toLowerCase().trim();
    const nodeIds = this.symptomIndex.get(normalizedTerm);
    
    if (nodeIds && nodeIds.size > 0) {
      // Return the first match (should typically be only one)
      return this.ontology.get(Array.from(nodeIds)[0]);
    }
    
    return undefined;
  }
  
  /**
   * Check if two symptom nodes represent acceptable synonyms
   */
  private areAcceptableSynonyms(node1: SymptomNode, node2: SymptomNode): boolean {
    // Same node
    if (node1.id === node2.id) return true;
    
    // Check if one is a subtype of the other
    if (node1.relationships.hasSubtypes?.includes(node2.id) ||
        node2.relationships.hasSubtypes?.includes(node1.id)) {
      return true;
    }
    
    // Check if they share a parent
    if (node1.relationships.isSubtypeOf && node2.relationships.isSubtypeOf) {
      const sharedParents = node1.relationships.isSubtypeOf.filter(
        parent => node2.relationships.isSubtypeOf!.includes(parent)
      );
      if (sharedParents.length > 0) {
        // They're siblings, check if they're not in each other's differential
        return !node1.relationships.differentialFrom.includes(node2.id);
      }
    }
    
    return false;
  }
  
  /**
   * Get required follow-up questions for a symptom
   */
  getRequiredFollowUps(symptom: string): string[] {
    const node = this.findSymptomNode(symptom);
    return node?.validationRules.requiresFollowUp || [];
  }
  
  /**
   * Check if symptoms combination is a red flag
   */
  isRedFlagCombination(symptoms: string[]): { isRedFlag: boolean; reasons: string[] } {
    const reasons: string[] = [];
    const normalizedSymptoms = symptoms.map(s => s.toLowerCase());
    
    for (const node of this.ontology.values()) {
      if (node.relationships.redFlagCombos) {
        for (const combo of node.relationships.redFlagCombos) {
          if (combo.every(s => normalizedSymptoms.some(symptom => 
            symptom.includes(s.toLowerCase())
          ))) {
            reasons.push(`${combo.join(' + ')} is a concerning combination`);
          }
        }
      }
    }
    
    return { isRedFlag: reasons.length > 0, reasons };
  }
  
  /**
   * Get urgency level for a symptom
   */
  getUrgencyLevel(symptom: string): UrgencyLevel {
    const node = this.findSymptomNode(symptom);
    return node?.clinicalContext.urgency || 'routine';
  }
  
  /**
   * Get all symptoms requiring immediate attention
   */
  getEmergentSymptoms(): SymptomNode[] {
    return Array.from(this.ontology.values()).filter(
      node => node.clinicalContext.urgency === 'emergent' ||
              node.clinicalContext.flags?.isRedFlag === true
    );
  }
  
  /**
   * Get appropriate specialists for a symptom
   */
  getSpecialtyReferrals(symptom: string): MedicalSpecialty[] {
    const node = this.findSymptomNode(symptom);
    return node?.clinicalContext.specialtyReferral || ['general_practice'];
  }
  
  /**
   * Check age-specific concerns
   */
  checkAgeSpecificConcerns(symptom: string, age: number): {
    isPediatricConcern: boolean;
    isGeriatricConcern: boolean;
    ageRestrictions?: string;
  } {
    const node = this.findSymptomNode(symptom);
    if (!node) return { isPediatricConcern: false, isGeriatricConcern: false };
    
    const result = {
      isPediatricConcern: age < 18 && (node.clinicalContext.flags?.isPediatricConcern || false),
      isGeriatricConcern: age > 65 && (node.clinicalContext.flags?.isGeriatricConcern || false),
      ageRestrictions: undefined as string | undefined
    };
    
    if (node.validationRules.ageRestrictions) {
      const { minAge, maxAge, note } = node.validationRules.ageRestrictions;
      if ((minAge && age < minAge) || (maxAge && age > maxAge)) {
        result.ageRestrictions = note || `This symptom has age restrictions: ${minAge}-${maxAge}`;
      }
    }
    
    return result;
  }
  
  /**
   * Get symptom characteristics for detailed assessment
   */
  getSymptomCharacteristics(symptom: string): SymptomCharacteristics | undefined {
    const node = this.findSymptomNode(symptom);
    return node?.clinicalContext.characteristics;
  }
  
  /**
   * Suggest related symptoms to ask about
   */
  getSuggestedAssociatedSymptoms(symptom: string): string[] {
    const node = this.findSymptomNode(symptom);
    if (!node) return [];
    
    const associated = node.relationships.associatedWith || [];
    const subtypes = node.relationships.hasSubtypes || [];
    
    return [...new Set([...associated, ...subtypes])];
  }
  
  /**
   * Get educational information for patient
   */
  getPatientEducation(symptom: string): string | undefined {
    const node = this.findSymptomNode(symptom);
    return node?.educationalNotes?.patientEducation;
  }
  
  /**
   * Validate symptom against system capabilities
   */
  validateSymptomInput(input: string): {
    isValid: boolean;
    matchedSymptom?: SymptomNode;
    suggestions?: string[];
  } {
    const node = this.findSymptomNode(input);
    
    if (node) {
      return { isValid: true, matchedSymptom: node };
    }
    
    // Try to find similar symptoms
    const normalizedInput = input.toLowerCase().trim();
    const suggestions: string[] = [];
    
    for (const [term, nodeIds] of this.symptomIndex.entries()) {
      if (term.includes(normalizedInput) || normalizedInput.includes(term)) {
        nodeIds.forEach(id => {
          const suggestedNode = this.ontology.get(id);
          if (suggestedNode) {
            suggestions.push(suggestedNode.primaryTerms[0]);
          }
        });
      }
    }
    
    return {
      isValid: false,
      suggestions: [...new Set(suggestions)].slice(0, 5) // Top 5 unique suggestions
    };
  }
}

// Export singleton instance
export const medicalOntology = new MedicalOntologyService();