/**
 * Comprehensive Symptom-Specific History Taking Protocols
 * Based on standard medical history-taking frameworks
 */

export interface SymptomProtocol {
  symptom: string;
  essentialQuestions: string[];
  associatedSymptoms: string[];
  redFlags: string[];
  differentialCategories: string[];
  requiredExaminations?: string[];
  suggestedInvestigations?: string[];
}

export const symptomProtocols: Record<string, SymptomProtocol> = {
  fever: {
    symptom: "Fever",
    essentialQuestions: [
      "What is your exact temperature reading?",
      "How long have you had the fever?",
      "Is it continuous or does it come and go?",
      "Do you have night sweats or rigors (shaking chills)?",
      "Have you traveled anywhere recently (especially abroad)?",
      "Have you been in contact with anyone who is unwell?",
      "Do you have any rashes?",
      "Any recent dental work or procedures?",
      "Any insect bites or animal contact?",
      "Are you taking any medications that could cause fever?"
    ],
    associatedSymptoms: [
      "Headache",
      "Neck stiffness",
      "Confusion",
      "Chest pain",
      "Cough",
      "Shortness of breath",
      "Abdominal pain",
      "Urinary symptoms",
      "Joint pain",
      "Rash",
      "Weight loss",
      "Night sweats"
    ],
    redFlags: [
      "Temperature >40°C",
      "Neck stiffness with photophobia",
      "Confusion or altered mental state",
      "Petechial rash (non-blanching)",
      "Severe headache",
      "Immunocompromised state",
      "Recent chemotherapy",
      "Severe shortness of breath",
      "Chest pain"
    ],
    differentialCategories: [
      "Infectious (viral, bacterial, fungal, parasitic)",
      "Inflammatory (autoimmune, vasculitis)",
      "Neoplastic (lymphoma, leukemia)",
      "Drug-induced",
      "Endocrine (thyrotoxicosis)",
      "Environmental (heat stroke)"
    ],
    requiredExaminations: [
      "Temperature measurement",
      "Full systemic examination",
      "Lymph node palpation",
      "Chest auscultation",
      "Abdominal examination",
      "Skin examination for rash"
    ],
    suggestedInvestigations: [
      "Full blood count with differential",
      "C-reactive protein",
      "Blood cultures",
      "Urine culture",
      "Chest X-ray if respiratory symptoms",
      "Further tests based on clinical findings"
    ]
  },

  cough: {
    symptom: "Cough",
    essentialQuestions: [
      "How long have you had the cough?",
      "Is it a dry cough or are you bringing up phlegm?",
      "If productive, what color is the sputum?",
      "Is there any blood in the sputum?",
      "Is the cough worse at any particular time of day?",
      "Does anything trigger the cough (exercise, cold air, lying down)?",
      "Do you have a history of asthma or allergies?",
      "Any recent upper respiratory infection?",
      "Do you smoke or have you smoked in the past?",
      "Any occupational exposures (dust, chemicals)?",
      "Are you on any medications (especially ACE inhibitors)?",
      "Any weight loss or night sweats?",
      "Any chest pain with coughing?"
    ],
    associatedSymptoms: [
      "Fever",
      "Shortness of breath",
      "Wheeze",
      "Chest pain",
      "Sputum production",
      "Hemoptysis (blood in sputum)",
      "Weight loss",
      "Night sweats",
      "Hoarseness",
      "Heartburn/reflux",
      "Postnasal drip"
    ],
    redFlags: [
      "Hemoptysis",
      "Weight loss >10% body weight",
      "Persistent cough >3 weeks",
      "Night sweats",
      "Chest pain",
      "Severe shortness of breath",
      "Signs of respiratory distress",
      "History of cancer",
      "Immunosuppression"
    ],
    differentialCategories: [
      "Acute (<3 weeks): URTI, acute bronchitis, pneumonia",
      "Subacute (3-8 weeks): Post-infectious, pertussis",
      "Chronic (>8 weeks): COPD, asthma, GERD, ACE inhibitor",
      "Serious causes: TB, lung cancer, interstitial lung disease"
    ],
    requiredExaminations: [
      "Respiratory rate and oxygen saturation",
      "Chest auscultation",
      "Lymph node examination",
      "ENT examination",
      "Cardiovascular examination"
    ],
    suggestedInvestigations: [
      "Chest X-ray for cough >3 weeks",
      "Spirometry if suspected asthma/COPD",
      "Full blood count",
      "Sputum culture if productive",
      "CT chest if suspicious features"
    ]
  },

  chestPain: {
    symptom: "Chest Pain",
    essentialQuestions: [
      "Where exactly is the pain located?",
      "When did the pain start?",
      "What were you doing when it started?",
      "How would you describe the pain (sharp, dull, crushing, burning)?",
      "Does the pain radiate anywhere (jaw, arm, back)?",
      "How long does the pain last?",
      "What makes it better or worse?",
      "Is it worse with breathing, movement, or exertion?",
      "Any associated shortness of breath, nausea, or sweating?",
      "Any previous heart problems or family history?",
      "Do you have risk factors (smoking, diabetes, high blood pressure)?"
    ],
    associatedSymptoms: [
      "Shortness of breath",
      "Nausea/vomiting",
      "Sweating",
      "Palpitations",
      "Dizziness",
      "Syncope",
      "Cough",
      "Fever",
      "Leg swelling",
      "Heartburn"
    ],
    redFlags: [
      "Crushing central chest pain",
      "Radiation to jaw or left arm",
      "Associated sweating and nausea",
      "Sudden onset severe pain",
      "Tearing pain radiating to back",
      "Shortness of breath",
      "Hypotension",
      "Risk factors for cardiac disease",
      "History of DVT/PE"
    ],
    differentialCategories: [
      "Cardiac: ACS, pericarditis, myocarditis",
      "Respiratory: PE, pneumonia, pneumothorax",
      "GI: GERD, esophageal spasm",
      "Musculoskeletal: costochondritis, muscle strain",
      "Other: anxiety, shingles, aortic dissection"
    ],
    requiredExaminations: [
      "Vital signs including BP in both arms",
      "Cardiovascular examination",
      "Respiratory examination",
      "Abdominal examination",
      "Chest wall palpation",
      "Leg examination for DVT"
    ],
    suggestedInvestigations: [
      "ECG",
      "Troponin",
      "Chest X-ray",
      "D-dimer if PE suspected",
      "CT angiography if indicated",
      "Echocardiogram if indicated"
    ]
  },

  abdominalPain: {
    symptom: "Abdominal Pain",
    essentialQuestions: [
      "Where exactly is the pain located?",
      "When did the pain start?",
      "Was the onset sudden or gradual?",
      "How would you describe the pain (sharp, dull, crampy, burning)?",
      "Does the pain radiate anywhere?",
      "Is it constant or does it come and go?",
      "What makes it better or worse?",
      "Any relationship to food?",
      "Any nausea, vomiting, or diarrhea?",
      "When was your last bowel movement?",
      "Any blood in stool or vomit?",
      "Any urinary symptoms?",
      "For women: Last menstrual period? Any chance of pregnancy?"
    ],
    associatedSymptoms: [
      "Nausea/vomiting",
      "Diarrhea/constipation",
      "Fever",
      "Jaundice",
      "Blood in stool",
      "Weight loss",
      "Bloating",
      "Urinary symptoms",
      "Vaginal discharge/bleeding"
    ],
    redFlags: [
      "Severe constant pain",
      "Signs of peritonitis (rigid abdomen)",
      "Hematemesis or melena",
      "High fever",
      "Hypotension/tachycardia",
      "Severe dehydration",
      "Elderly patient",
      "Immunosuppression",
      "Recent abdominal surgery"
    ],
    differentialCategories: [
      "Upper GI: peptic ulcer, cholecystitis, pancreatitis",
      "Lower GI: appendicitis, diverticulitis, IBD",
      "Urological: UTI, kidney stones",
      "Gynecological: ectopic pregnancy, PID",
      "Other: bowel obstruction, perforation, AAA"
    ],
    requiredExaminations: [
      "Abdominal inspection",
      "Auscultation for bowel sounds",
      "Palpation for tenderness/masses",
      "Percussion",
      "Rectal examination if indicated",
      "Pelvic examination if indicated"
    ],
    suggestedInvestigations: [
      "Full blood count",
      "Inflammatory markers",
      "Liver function tests",
      "Amylase/lipase",
      "Urinalysis",
      "Pregnancy test if applicable",
      "Abdominal ultrasound or CT"
    ]
  },

  headache: {
    symptom: "Headache",
    essentialQuestions: [
      "Where is the headache located?",
      "When did it start?",
      "How severe is it on a scale of 1-10?",
      "What does it feel like (throbbing, pressure, stabbing)?",
      "Is this your worst headache ever?",
      "How often do you get headaches?",
      "Any warning signs before the headache?",
      "Any visual changes or aura?",
      "Any triggers you've noticed?",
      "What makes it better or worse?",
      "Any recent head injury?",
      "Any fever or neck stiffness?",
      "Any weakness or numbness?"
    ],
    associatedSymptoms: [
      "Nausea/vomiting",
      "Photophobia",
      "Phonophobia",
      "Visual disturbances",
      "Neck stiffness",
      "Fever",
      "Confusion",
      "Weakness",
      "Speech problems",
      "Seizures"
    ],
    redFlags: [
      "Thunderclap headache (sudden severe onset)",
      "Worst headache of life",
      "Progressive worsening",
      "Fever with neck stiffness",
      "Focal neurological signs",
      "Papilledema",
      "New headache >50 years old",
      "Headache with systemic illness",
      "Change in pattern of chronic headaches"
    ],
    differentialCategories: [
      "Primary: migraine, tension, cluster",
      "Secondary: meningitis, SAH, raised ICP",
      "Vascular: stroke, temporal arteritis",
      "Other: medication overuse, sinusitis"
    ],
    requiredExaminations: [
      "Neurological examination",
      "Fundoscopy",
      "Blood pressure",
      "Temperature",
      "Neck stiffness assessment",
      "Temporal artery palpation"
    ],
    suggestedInvestigations: [
      "CT head if red flags",
      "Lumbar puncture if meningitis suspected",
      "ESR/CRP if temporal arteritis suspected",
      "MRI for chronic/atypical headaches"
    ]
  },

  shortness_of_breath: {
    symptom: "Shortness of Breath",
    essentialQuestions: [
      "When did the breathlessness start?",
      "Was it sudden or gradual onset?",
      "Is it constant or intermittent?",
      "What brings it on (exertion, lying flat, emotional stress)?",
      "How many pillows do you need to sleep?",
      "Do you wake up gasping for air at night?",
      "Can you walk up a flight of stairs?",
      "Any chest pain or tightness?",
      "Any cough or wheeze?",
      "Any leg swelling?",
      "History of heart or lung disease?",
      "Do you smoke?"
    ],
    associatedSymptoms: [
      "Chest pain",
      "Cough",
      "Wheeze",
      "Orthopnea",
      "Paroxysmal nocturnal dyspnea",
      "Leg swelling",
      "Palpitations",
      "Fever",
      "Weight loss",
      "Anxiety"
    ],
    redFlags: [
      "Sudden onset",
      "Severe respiratory distress",
      "Chest pain",
      "Cyanosis",
      "Confusion",
      "Unable to speak in sentences",
      "Use of accessory muscles",
      "Silent chest",
      "Hypotension"
    ],
    differentialCategories: [
      "Cardiac: heart failure, MI, arrhythmia",
      "Respiratory: asthma, COPD, pneumonia, PE",
      "Other: anemia, anxiety, metabolic acidosis"
    ],
    requiredExaminations: [
      "Respiratory rate and pattern",
      "Oxygen saturation",
      "Chest examination",
      "Cardiovascular examination",
      "JVP assessment",
      "Peripheral edema check"
    ],
    suggestedInvestigations: [
      "Chest X-ray",
      "ECG",
      "ABG if severe",
      "Full blood count",
      "BNP if heart failure suspected",
      "D-dimer/CTPA if PE suspected"
    ]
  }
};

/**
 * Get questions for a specific symptom
 */
export function getProtocolQuestions(symptom: string): string[] {
  const normalizedSymptom = symptom.toLowerCase().replace(/\s+/g, '_');
  const protocol = symptomProtocols[normalizedSymptom];
  
  if (!protocol) {
    // Return generic questions if no specific protocol
    return [
      "How long have you had this symptom?",
      "How severe is it on a scale of 1-10?",
      "Is it getting better, worse, or staying the same?",
      "What makes it better or worse?",
      "Are you experiencing any other symptoms?"
    ];
  }
  
  return protocol.essentialQuestions;
}

/**
 * Get red flags for a symptom
 */
export function getRedFlags(symptom: string): string[] {
  const normalizedSymptom = symptom.toLowerCase().replace(/\s+/g, '_');
  const protocol = symptomProtocols[normalizedSymptom];
  return protocol?.redFlags || [];
}

/**
 * Get differential diagnosis categories
 */
export function getDifferentialCategories(symptom: string): string[] {
  const normalizedSymptom = symptom.toLowerCase().replace(/\s+/g, '_');
  const protocol = symptomProtocols[normalizedSymptom];
  return protocol?.differentialCategories || [];
}

/**
 * Analyze symptom severity based on red flags
 */
export function analyzeSymptomSeverity(symptom: string, patientDescription: string): 'low' | 'moderate' | 'high' {
  const redFlags = getRedFlags(symptom);
  const descriptionLower = patientDescription.toLowerCase();
  
  for (const flag of redFlags) {
    if (descriptionLower.includes(flag.toLowerCase())) {
      return 'high';
    }
  }
  
  // Check for concerning words
  const concerningWords = ['severe', 'worst', 'terrible', 'unbearable', 'emergency'];
  if (concerningWords.some(word => descriptionLower.includes(word))) {
    return 'high';
  }
  
  // Check for moderate severity indicators
  const moderateWords = ['moderate', 'significant', 'troublesome', 'interfering'];
  if (moderateWords.some(word => descriptionLower.includes(word))) {
    return 'moderate';
  }
  
  return 'low';
}