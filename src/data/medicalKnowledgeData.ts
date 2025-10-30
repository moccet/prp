// Expanded Medical Knowledge Base with Comprehensive Data

export interface MedicalCondition {
  id: string;
  name: string;
  description: string;
  symptoms: string[];
  causes: string[];
  riskFactors: string[];
  treatments: string[];
  prevention: string[];
  severity: 'mild' | 'moderate' | 'severe';
  category: string;
  relatedConditions?: string[];
  whenToSeekHelp: string[];
  complications?: string[];
  diagnosticTests?: string[];
  prognosis?: string;
  // Enhanced fields for AI doctor features
  differentialDiagnoses?: string[];
  physicalExamination?: string[];
  investigations?: {
    laboratory?: string[];
    imaging?: string[];
    other?: string[];
  };
  redFlags?: string[];
  distinguishingFeatures?: string[];
}

export interface Symptom {
  id: string;
  name: string;
  description: string;
  possibleCauses: string[];
  severity: 'mild' | 'moderate' | 'severe';
  category: string;
  associatedConditions: string[];
  homeRemedies?: string[];
  warningSignals: string[];
  duration?: string;
  commonAgeGroups?: string[];
}

export interface WellnessTip {
  id: string;
  title: string;
  content: string;
  category: string;
  tags: string[];
  benefits: string[];
  recommendations: string[];
  scientificEvidence?: string;
  frequency?: string;
}

export interface MedicalInfo {
  id: string;
  title: string;
  content: string;
  category: string;
  subcategory?: string;
  tags: string[];
  lastUpdated?: string;
  references?: string[];
}

// Expanded Medical Conditions (showing comprehensive expansion)
export const medicalConditions: MedicalCondition[] = [
  // Original conditions included...
  {
    id: "condition_hypertension",
    name: "Hypertension (High Blood Pressure)",
    description: "A chronic condition where blood pressure in the arteries is persistently elevated. Often called the 'silent killer' because it typically has no symptoms but can lead to serious health complications.",
    symptoms: [
      "Usually no symptoms (silent condition)",
      "Severe headaches (in hypertensive crisis)",
      "Shortness of breath",
      "Nosebleeds",
      "Chest pain",
      "Vision changes",
      "Blood in urine",
      "Fatigue",
      "Confusion",
      "Irregular heartbeat"
    ],
    causes: [
      "Genetics and family history",
      "Excessive salt intake",
      "Obesity",
      "Lack of physical activity",
      "Chronic stress",
      "Excessive alcohol consumption",
      "Smoking",
      "Sleep apnea",
      "Kidney disease",
      "Adrenal gland tumors",
      "Thyroid problems",
      "Certain medications"
    ],
    riskFactors: [
      "Age (risk increases with age)",
      "Family history",
      "Being overweight or obese",
      "Physical inactivity",
      "High-sodium diet",
      "Excessive alcohol use",
      "Stress",
      "Certain chronic conditions",
      "Race (higher in African Americans)",
      "Pregnancy",
      "Birth control pills"
    ],
    treatments: [
      "Lifestyle modifications (diet, exercise)",
      "ACE inhibitors",
      "ARBs (Angiotensin receptor blockers)",
      "Diuretics",
      "Beta-blockers",
      "Calcium channel blockers",
      "Regular blood pressure monitoring",
      "Alpha blockers",
      "Alpha-beta blockers",
      "Central agonists",
      "Vasodilators",
      "Combination medications"
    ],
    prevention: [
      "Maintain healthy weight",
      "Exercise regularly (150 minutes/week)",
      "Limit sodium intake to less than 2,300mg daily",
      "Follow DASH diet",
      "Limit alcohol consumption",
      "Manage stress",
      "Get adequate sleep",
      "Don't smoke",
      "Monitor blood pressure regularly",
      "Limit caffeine",
      "Take medications as prescribed"
    ],
    severity: "moderate",
    category: "Cardiovascular",
    relatedConditions: ["Heart Disease", "Stroke", "Kidney Disease", "Metabolic Syndrome", "Diabetes"],
    whenToSeekHelp: [
      "Blood pressure reading above 180/120",
      "Chest pain",
      "Severe headache",
      "Vision problems",
      "Difficulty breathing",
      "Irregular heartbeat",
      "Numbness or weakness",
      "Difficulty speaking"
    ],
    complications: [
      "Heart attack",
      "Stroke",
      "Heart failure",
      "Kidney disease",
      "Vision loss",
      "Sexual dysfunction",
      "Peripheral artery disease",
      "Vascular dementia"
    ],
    diagnosticTests: [
      "Blood pressure measurement",
      "24-hour ambulatory monitoring",
      "Blood tests",
      "Urinalysis",
      "Electrocardiogram (ECG)",
      "Echocardiogram",
      "Kidney ultrasound"
    ],
    prognosis: "Excellent with proper management. Uncontrolled hypertension significantly increases risk of cardiovascular events."
  },
  
  // New comprehensive conditions
  {
    id: "condition_coronary_artery_disease",
    name: "Coronary Artery Disease (CAD)",
    description: "The most common type of heart disease, caused by plaque buildup in the coronary arteries that supply blood to the heart muscle. This can lead to reduced blood flow and oxygen to the heart.",
    symptoms: [
      "Chest pain or discomfort (angina)",
      "Shortness of breath",
      "Fatigue with activity",
      "Nausea",
      "Sweating",
      "Dizziness or lightheadedness",
      "Pain in neck, jaw, throat, upper abdomen, or back",
      "Numbness or coldness in extremities",
      "Irregular heartbeat",
      "Weakness"
    ],
    causes: [
      "Atherosclerosis (plaque buildup)",
      "High cholesterol",
      "High blood pressure",
      "Smoking",
      "Diabetes",
      "Obesity",
      "Physical inactivity",
      "Unhealthy diet",
      "Chronic inflammation",
      "Genetics"
    ],
    riskFactors: [
      "Age (men >45, women >55)",
      "Male gender",
      "Family history of heart disease",
      "Smoking",
      "High LDL cholesterol",
      "Low HDL cholesterol",
      "High blood pressure",
      "Diabetes",
      "Obesity",
      "Physical inactivity",
      "Chronic stress",
      "Sleep apnea"
    ],
    treatments: [
      "Lifestyle changes",
      "Statins",
      "Beta-blockers",
      "ACE inhibitors",
      "Aspirin therapy",
      "Nitroglycerin",
      "Calcium channel blockers",
      "Angioplasty and stenting",
      "Coronary artery bypass surgery",
      "Cardiac rehabilitation",
      "Enhanced external counterpulsation"
    ],
    prevention: [
      "Don't smoke or quit smoking",
      "Control blood pressure",
      "Manage cholesterol levels",
      "Exercise regularly",
      "Maintain healthy weight",
      "Eat heart-healthy diet",
      "Manage diabetes",
      "Limit alcohol",
      "Manage stress",
      "Get quality sleep"
    ],
    severity: "severe",
    category: "Cardiovascular",
    relatedConditions: ["Heart Attack", "Heart Failure", "Arrhythmias", "Stroke", "Peripheral Artery Disease"],
    whenToSeekHelp: [
      "Chest pain or pressure",
      "Pain spreading to arms, neck, jaw",
      "Severe shortness of breath",
      "Rapid or irregular heartbeat",
      "Dizziness or fainting",
      "Persistent fatigue",
      "Swelling in legs"
    ],
    complications: [
      "Heart attack",
      "Heart failure",
      "Arrhythmia",
      "Sudden cardiac death",
      "Cardiogenic shock"
    ],
    diagnosticTests: [
      "Electrocardiogram (ECG)",
      "Stress test",
      "Echocardiogram",
      "Cardiac catheterization",
      "Coronary angiography",
      "CT coronary angiogram",
      "Blood tests (cholesterol, cardiac enzymes)"
    ],
    prognosis: "Variable depending on severity and treatment. Early detection and management significantly improve outcomes."
  },
  
  {
    id: "condition_heart_failure",
    name: "Heart Failure",
    description: "A chronic condition where the heart muscle doesn't pump blood as well as it should. Despite its name, heart failure doesn't mean the heart has stopped working, but that it needs support to work better.",
    symptoms: [
      "Shortness of breath during activity or at rest",
      "Persistent cough with white or pink phlegm",
      "Swelling in legs, ankles, and feet",
      "Rapid weight gain from fluid retention",
      "Fatigue and weakness",
      "Rapid or irregular heartbeat",
      "Reduced ability to exercise",
      "Persistent wheezing",
      "Swelling of abdomen",
      "Nausea and lack of appetite",
      "Difficulty concentrating",
      "Chest pain if caused by heart attack"
    ],
    causes: [
      "Coronary artery disease",
      "Previous heart attack",
      "High blood pressure",
      "Damaged heart valves",
      "Cardiomyopathy",
      "Myocarditis",
      "Congenital heart defects",
      "Arrhythmias",
      "Chronic diseases (diabetes, thyroid disorders)",
      "Alcohol or drug abuse",
      "Certain medications",
      "Viral infections"
    ],
    riskFactors: [
      "Previous heart attack",
      "Coronary artery disease",
      "High blood pressure",
      "Diabetes",
      "Sleep apnea",
      "Valvular heart disease",
      "Obesity",
      "Age 65 or older",
      "Family history",
      "Smoking",
      "Excessive alcohol use",
      "Certain chemotherapy drugs"
    ],
    treatments: [
      "ACE inhibitors or ARBs",
      "Beta-blockers",
      "Diuretics",
      "Aldosterone antagonists",
      "SGLT2 inhibitors",
      "Digoxin",
      "Hydralazine and nitrates",
      "ICD (implantable cardioverter-defibrillator)",
      "CRT (cardiac resynchronization therapy)",
      "Heart valve repair or replacement",
      "Coronary bypass surgery",
      "Heart transplant",
      "Ventricular assist devices",
      "Lifestyle modifications"
    ],
    prevention: [
      "Manage blood pressure",
      "Control cholesterol",
      "Maintain healthy weight",
      "Exercise regularly",
      "Don't smoke",
      "Limit alcohol",
      "Manage stress",
      "Control diabetes",
      "Take medications as prescribed",
      "Regular check-ups"
    ],
    severity: "severe",
    category: "Cardiovascular",
    relatedConditions: ["Coronary Artery Disease", "Hypertension", "Arrhythmias", "Kidney Disease", "Sleep Apnea"],
    whenToSeekHelp: [
      "Sudden weight gain (2-3 pounds in a day)",
      "Increasing shortness of breath",
      "Chest pain",
      "Fainting or severe weakness",
      "Rapid or irregular heartbeat",
      "Persistent cough with pink phlegm",
      "Severe abdominal swelling"
    ],
    complications: [
      "Kidney damage or failure",
      "Liver damage",
      "Heart valve problems",
      "Heart rhythm problems",
      "Pulmonary hypertension",
      "Blood clots",
      "Stroke"
    ],
    diagnosticTests: [
      "Blood tests (BNP, NT-proBNP)",
      "Chest X-ray",
      "Electrocardiogram (ECG)",
      "Echocardiogram",
      "Stress test",
      "Cardiac MRI",
      "Coronary angiogram",
      "Myocardial biopsy"
    ],
    prognosis: "Varies by type and stage. With proper treatment, many people live full lives. Early stages have better outcomes."
  },
  
  {
    id: "condition_stroke",
    name: "Stroke",
    description: "A medical emergency that occurs when blood supply to part of the brain is interrupted or reduced, preventing brain tissue from getting oxygen and nutrients. Brain cells begin to die within minutes.",
    symptoms: [
      "Sudden numbness or weakness of face, arm, or leg (especially on one side)",
      "Sudden confusion or trouble speaking",
      "Sudden trouble seeing in one or both eyes",
      "Sudden trouble walking, dizziness, loss of balance",
      "Sudden severe headache with no known cause",
      "Facial drooping",
      "Arm weakness",
      "Speech difficulties",
      "Loss of consciousness",
      "Seizures"
    ],
    causes: [
      "Blocked artery (ischemic stroke)",
      "Leaking or burst blood vessel (hemorrhagic stroke)",
      "Atherosclerosis",
      "Blood clots",
      "High blood pressure",
      "Aneurysm",
      "Arteriovenous malformation",
      "Temporary blood flow disruption (TIA)",
      "Heart conditions",
      "Blood disorders"
    ],
    riskFactors: [
      "High blood pressure",
      "Smoking",
      "Diabetes",
      "High cholesterol",
      "Obesity",
      "Cardiovascular disease",
      "Previous stroke or TIA",
      "Age 55 or older",
      "Family history",
      "Race (higher in African Americans)",
      "Gender (higher in men)",
      "Birth control pills or hormone therapy"
    ],
    treatments: [
      "Emergency tPA (clot-busting drug)",
      "Emergency endovascular procedures",
      "Mechanical thrombectomy",
      "Antiplatelet drugs",
      "Anticoagulants",
      "Blood pressure medications",
      "Statins",
      "Surgery (for hemorrhagic stroke)",
      "Rehabilitation therapy",
      "Speech therapy",
      "Physical therapy",
      "Occupational therapy"
    ],
    prevention: [
      "Control high blood pressure",
      "Lower cholesterol",
      "Don't smoke",
      "Manage diabetes",
      "Maintain healthy weight",
      "Exercise regularly",
      "Limit alcohol",
      "Treat sleep apnea",
      "Avoid illegal drugs",
      "Take preventive medications if prescribed"
    ],
    severity: "severe",
    category: "Neurological",
    relatedConditions: ["TIA", "Atrial Fibrillation", "Carotid Artery Disease", "Heart Disease", "Diabetes"],
    whenToSeekHelp: [
      "Any stroke symptoms require immediate 911 call",
      "Use FAST: Face drooping, Arm weakness, Speech difficulty, Time to call 911",
      "Don't wait to see if symptoms improve",
      "Note time symptoms started"
    ],
    complications: [
      "Paralysis",
      "Difficulty talking or swallowing",
      "Memory loss",
      "Emotional problems",
      "Pain",
      "Changes in behavior",
      "Ability to care for self"
    ],
    diagnosticTests: [
      "CT scan",
      "MRI",
      "Carotid ultrasound",
      "Cerebral angiogram",
      "Echocardiogram",
      "Blood tests",
      "ECG"
    ],
    prognosis: "Highly variable. Quick treatment improves outcomes. Many stroke survivors have some permanent disability."
  },
  
  {
    id: "condition_copd",
    name: "Chronic Obstructive Pulmonary Disease (COPD)",
    description: "A group of progressive lung diseases, primarily emphysema and chronic bronchitis, that cause airflow blockage and breathing problems. It's typically caused by long-term exposure to irritating gases or particulate matter.",
    symptoms: [
      "Chronic cough with mucus",
      "Shortness of breath, especially during activities",
      "Wheezing",
      "Chest tightness",
      "Frequent respiratory infections",
      "Lack of energy",
      "Unintended weight loss (advanced stages)",
      "Swelling in ankles, feet, or legs",
      "Blue lips or fingernail beds",
      "Morning headaches"
    ],
    causes: [
      "Cigarette smoking (primary cause)",
      "Long-term exposure to lung irritants",
      "Alpha-1-antitrypsin deficiency",
      "Secondhand smoke",
      "Air pollution",
      "Chemical fumes and dust",
      "Genetic factors",
      "History of childhood respiratory infections",
      "Asthma"
    ],
    riskFactors: [
      "Smoking or history of smoking",
      "Age 40 or older",
      "Occupational dust and chemicals",
      "Secondhand smoke exposure",
      "Indoor air pollution",
      "Outdoor air pollution",
      "Genetic factors",
      "History of asthma",
      "Frequent childhood respiratory infections"
    ],
    treatments: [
      "Smoking cessation",
      "Bronchodilators (short and long-acting)",
      "Inhaled corticosteroids",
      "Combination inhalers",
      "Oral steroids",
      "Phosphodiesterase-4 inhibitors",
      "Theophylline",
      "Antibiotics for infections",
      "Oxygen therapy",
      "Pulmonary rehabilitation",
      "Surgery (bullectomy, lung volume reduction, transplant)",
      "Non-invasive ventilation"
    ],
    prevention: [
      "Never smoke or quit smoking",
      "Avoid secondhand smoke",
      "Minimize exposure to pollutants",
      "Use protective equipment at work",
      "Get annual flu vaccination",
      "Get pneumonia vaccination",
      "Maintain good overall health",
      "Regular exercise"
    ],
    severity: "severe",
    category: "Respiratory",
    relatedConditions: ["Emphysema", "Chronic Bronchitis", "Asthma", "Lung Cancer", "Heart Disease", "Osteoporosis"],
    whenToSeekHelp: [
      "Increased shortness of breath",
      "Changes in mucus",
      "Worsening cough",
      "Fever",
      "Increased swelling",
      "Confusion or slurred speech",
      "Rapid heartbeat",
      "Blue lips or fingernails"
    ],
    complications: [
      "Respiratory infections",
      "Heart problems",
      "Lung cancer",
      "Pulmonary hypertension",
      "Depression",
      "Respiratory failure",
      "Pneumothorax"
    ],
    diagnosticTests: [
      "Spirometry",
      "Chest X-ray",
      "CT scan",
      "Arterial blood gas analysis",
      "Pulse oximetry",
      "Exercise testing",
      "Alpha-1-antitrypsin test"
    ],
    prognosis: "Progressive disease but treatment can slow progression. Smoking cessation is crucial. Life expectancy varies by stage."
  },
  
  {
    id: "condition_pneumonia",
    name: "Pneumonia",
    description: "An infection that inflames the air sacs in one or both lungs. The air sacs may fill with fluid or pus, causing cough with phlegm, fever, chills, and difficulty breathing. Can range from mild to life-threatening.",
    symptoms: [
      "Cough producing phlegm",
      "Fever, sweating, and chills",
      "Shortness of breath",
      "Sharp chest pain when breathing or coughing",
      "Fatigue and weakness",
      "Nausea, vomiting, or diarrhea",
      "Confusion (especially in older adults)",
      "Lower than normal body temperature (in older adults)",
      "Headache",
      "Muscle pain"
    ],
    causes: [
      "Bacteria (most common: Streptococcus pneumoniae)",
      "Viruses (including COVID-19, influenza)",
      "Fungi",
      "Mycoplasma",
      "Aspiration of food or liquid",
      "Hospital-acquired infections",
      "Ventilator-associated pneumonia"
    ],
    riskFactors: [
      "Age (under 2 or over 65)",
      "Smoking",
      "Chronic diseases (COPD, asthma, heart disease)",
      "Weakened immune system",
      "Recent respiratory infection",
      "Hospitalization",
      "Difficulty swallowing",
      "Alcohol abuse",
      "Malnutrition"
    ],
    treatments: [
      "Antibiotics (for bacterial pneumonia)",
      "Antiviral medications (for viral pneumonia)",
      "Antifungal medications (for fungal pneumonia)",
      "Fever reducers",
      "Cough medicine",
      "Rest and fluids",
      "Oxygen therapy",
      "Hospitalization (severe cases)",
      "Mechanical ventilation (critical cases)",
      "Chest physiotherapy"
    ],
    prevention: [
      "Pneumonia vaccination",
      "Flu vaccination",
      "Good hygiene practices",
      "Don't smoke",
      "Maintain strong immune system",
      "Avoid sick people",
      "Practice good oral hygiene",
      "Manage chronic conditions"
    ],
    severity: "moderate",
    category: "Respiratory",
    relatedConditions: ["Bronchitis", "COPD", "Asthma", "Influenza", "COVID-19"],
    whenToSeekHelp: [
      "Persistent fever above 102°F",
      "Chest pain",
      "Difficulty breathing",
      "Confusion",
      "Coughing up blood",
      "Symptoms worsen after initial improvement",
      "High-risk individuals with symptoms"
    ],
    complications: [
      "Bacteremia",
      "Lung abscess",
      "Pleural effusion",
      "Respiratory failure",
      "Sepsis",
      "Acute respiratory distress syndrome"
    ],
    diagnosticTests: [
      "Chest X-ray",
      "Blood tests",
      "Pulse oximetry",
      "Sputum test",
      "CT scan",
      "Pleural fluid culture",
      "Bronchoscopy"
    ],
    prognosis: "Most people recover within 1-3 weeks with treatment. Can be serious in infants, elderly, and immunocompromised."
  },
  
  {
    id: "condition_gastroesophageal_reflux",
    name: "Gastroesophageal Reflux Disease (GERD)",
    description: "A chronic digestive disorder where stomach acid frequently flows back into the esophagus. This acid reflux can irritate the esophageal lining and cause uncomfortable symptoms.",
    symptoms: [
      "Heartburn (burning chest pain)",
      "Acid regurgitation",
      "Difficulty swallowing",
      "Chest pain",
      "Sensation of lump in throat",
      "Chronic cough",
      "Laryngitis",
      "New or worsening asthma",
      "Disrupted sleep",
      "Bad breath",
      "Tooth erosion",
      "Nausea"
    ],
    causes: [
      "Weak lower esophageal sphincter",
      "Hiatal hernia",
      "Obesity",
      "Pregnancy",
      "Delayed stomach emptying",
      "Connective tissue disorders",
      "Certain medications",
      "Smoking"
    ],
    riskFactors: [
      "Obesity",
      "Pregnancy",
      "Smoking",
      "Eating large meals",
      "Eating late at night",
      "Fatty or fried foods",
      "Alcohol or coffee",
      "Certain medications (aspirin)",
      "Hiatal hernia"
    ],
    treatments: [
      "Lifestyle modifications",
      "Antacids",
      "H2 receptor blockers",
      "Proton pump inhibitors (PPIs)",
      "Prokinetics",
      "Surgery (fundoplication)",
      "LINX device",
      "Endoscopic procedures",
      "Weight loss"
    ],
    prevention: [
      "Maintain healthy weight",
      "Avoid trigger foods",
      "Eat smaller meals",
      "Don't lie down after eating",
      "Elevate head of bed",
      "Don't smoke",
      "Limit alcohol",
      "Wear loose clothing",
      "Manage stress"
    ],
    severity: "mild",
    category: "Gastrointestinal",
    relatedConditions: ["Barrett's Esophagus", "Esophageal Cancer", "Esophagitis", "Respiratory Problems"],
    whenToSeekHelp: [
      "Symptoms occur more than twice a week",
      "Difficulty swallowing",
      "Persistent nausea or vomiting",
      "Weight loss",
      "Symptoms persist despite OTC medications",
      "Chest pain (rule out heart problems first)"
    ],
    complications: [
      "Esophagitis",
      "Esophageal stricture",
      "Barrett's esophagus",
      "Esophageal cancer",
      "Respiratory problems",
      "Dental erosion"
    ],
    diagnosticTests: [
      "Upper endoscopy",
      "Ambulatory acid probe test",
      "Esophageal manometry",
      "Upper GI series",
      "Biopsy",
      "pH monitoring"
    ],
    prognosis: "Excellent with lifestyle changes and medication. Most people can manage symptoms effectively."
  },
  
  {
    id: "condition_ibs",
    name: "Irritable Bowel Syndrome (IBS)",
    description: "A common disorder affecting the large intestine, causing cramping, abdominal pain, bloating, gas, diarrhea, and constipation. It's a chronic condition that requires long-term management.",
    symptoms: [
      "Abdominal pain or cramping",
      "Bloating and gas",
      "Diarrhea (IBS-D)",
      "Constipation (IBS-C)",
      "Alternating diarrhea and constipation (IBS-M)",
      "Mucus in stool",
      "Feeling of incomplete bowel movement",
      "Urgency to have bowel movement",
      "Symptoms triggered by food",
      "Symptoms worse during stress"
    ],
    causes: [
      "Unknown exact cause",
      "Muscle contractions in intestine",
      "Nervous system abnormalities",
      "Gut-brain axis dysfunction",
      "Intestinal inflammation",
      "Severe infection",
      "Changes in gut microbiome",
      "Food sensitivities",
      "Stress"
    ],
    riskFactors: [
      "Age under 50",
      "Female gender",
      "Family history of IBS",
      "Mental health problems",
      "History of abuse",
      "Gastrointestinal infection",
      "Food intolerances",
      "Stress"
    ],
    treatments: [
      "Dietary modifications (low FODMAP diet)",
      "Fiber supplements",
      "Anti-diarrheal medications",
      "Laxatives",
      "Antispasmodic medications",
      "Antidepressants",
      "IBS-specific medications",
      "Probiotics",
      "Stress management",
      "Cognitive behavioral therapy"
    ],
    prevention: [
      "Identify and avoid trigger foods",
      "Eat regular meals",
      "Stay hydrated",
      "Exercise regularly",
      "Get adequate sleep",
      "Manage stress",
      "Consider probiotics",
      "Keep food diary"
    ],
    severity: "mild",
    category: "Gastrointestinal",
    relatedConditions: ["IBD", "Celiac Disease", "Food Intolerances", "Anxiety", "Depression"],
    whenToSeekHelp: [
      "Persistent change in bowel habits",
      "Weight loss",
      "Rectal bleeding",
      "Iron deficiency anemia",
      "Unexplained vomiting",
      "Persistent pain",
      "Symptoms at night"
    ],
    complications: [
      "Poor quality of life",
      "Mood disorders",
      "Hemorrhoids (from constipation)",
      "Malnutrition (if avoiding many foods)"
    ],
    diagnosticTests: [
      "Medical history and physical exam",
      "Blood tests",
      "Stool tests",
      "Colonoscopy",
      "CT scan",
      "Upper endoscopy",
      "Lactose intolerance test"
    ],
    prognosis: "Chronic but manageable condition. Doesn't cause permanent damage or increase cancer risk."
  },
  
  {
    id: "condition_rheumatoid_arthritis",
    name: "Rheumatoid Arthritis",
    description: "A chronic autoimmune disorder that primarily affects joints, causing painful swelling that can eventually result in bone erosion and joint deformity. Unlike osteoarthritis, RA affects the lining of joints.",
    symptoms: [
      "Tender, warm, swollen joints",
      "Joint stiffness worse in mornings",
      "Fatigue, fever, and loss of appetite",
      "Symmetrical joint involvement",
      "Small joints affected first",
      "Rheumatoid nodules",
      "Dry eyes and mouth",
      "Shortness of breath",
      "Nerve compression symptoms",
      "Anemia symptoms"
    ],
    causes: [
      "Autoimmune response",
      "Genetic factors",
      "Environmental triggers",
      "Hormonal factors",
      "Infections (possible trigger)",
      "Smoking",
      "Obesity"
    ],
    riskFactors: [
      "Female gender",
      "Age 40-60",
      "Family history",
      "Smoking",
      "Environmental exposures",
      "Obesity",
      "Previous viral infections"
    ],
    treatments: [
      "NSAIDs",
      "Corticosteroids",
      "Disease-modifying antirheumatic drugs (DMARDs)",
      "Biologic agents",
      "JAK inhibitors",
      "Physical therapy",
      "Occupational therapy",
      "Surgery (severe cases)",
      "Regular monitoring"
    ],
    prevention: [
      "Don't smoke",
      "Maintain healthy weight",
      "Regular exercise",
      "Early treatment if diagnosed",
      "Dental hygiene",
      "Limit alcohol"
    ],
    severity: "moderate",
    category: "Autoimmune/Rheumatologic",
    relatedConditions: ["Osteoporosis", "Cardiovascular Disease", "Lung Disease", "Lymphoma", "Sjogren's Syndrome"],
    whenToSeekHelp: [
      "Joint pain and swelling",
      "Morning stiffness over 30 minutes",
      "Fatigue with joint symptoms",
      "Fever with joint pain",
      "Multiple joints affected",
      "Symptoms persist over 6 weeks"
    ],
    complications: [
      "Joint damage and deformity",
      "Osteoporosis",
      "Rheumatoid nodules",
      "Dry eyes and mouth",
      "Infections",
      "Heart problems",
      "Lung disease",
      "Lymphoma"
    ],
    diagnosticTests: [
      "Rheumatoid factor test",
      "Anti-CCP antibodies",
      "ESR and CRP",
      "Complete blood count",
      "X-rays",
      "MRI",
      "Ultrasound"
    ],
    prognosis: "Variable. Early, aggressive treatment can prevent joint damage and disability. No cure but remission possible."
  },
  
  {
    id: "condition_osteoarthritis",
    name: "Osteoarthritis",
    description: "The most common form of arthritis, occurring when the protective cartilage that cushions the ends of bones wears down over time. It can affect any joint but commonly affects hands, knees, hips, and spine.",
    symptoms: [
      "Joint pain during or after movement",
      "Joint stiffness upon awakening",
      "Tenderness when applying pressure",
      "Loss of flexibility",
      "Grating sensation in joint",
      "Bone spurs",
      "Swelling around joint",
      "Decreased range of motion",
      "Joint instability",
      "Muscle weakness around joint"
    ],
    causes: [
      "Age-related wear and tear",
      "Joint injury or overuse",
      "Obesity",
      "Genetics",
      "Bone deformities",
      "Metabolic diseases",
      "Repeated stress on joint"
    ],
    riskFactors: [
      "Older age",
      "Female gender",
      "Obesity",
      "Joint injuries",
      "Repeated joint stress",
      "Genetics",
      "Bone deformities",
      "Certain metabolic diseases"
    ],
    treatments: [
      "Exercise and physical therapy",
      "Weight loss",
      "Acetaminophen",
      "NSAIDs",
      "Topical pain relievers",
      "Duloxetine",
      "Corticosteroid injections",
      "Hyaluronic acid injections",
      "Platelet-rich plasma",
      "Joint replacement surgery",
      "Arthroscopy",
      "Osteotomy"
    ],
    prevention: [
      "Maintain healthy weight",
      "Stay active",
      "Avoid joint injuries",
      "Use proper body mechanics",
      "Choose low-impact activities",
      "Strengthen muscles around joints",
      "Maintain good posture"
    ],
    severity: "moderate",
    category: "Musculoskeletal",
    relatedConditions: ["Rheumatoid Arthritis", "Gout", "Bursitis", "Fibromyalgia"],
    whenToSeekHelp: [
      "Joint pain persists",
      "Joint swelling",
      "Joint feels warm",
      "Joint stiffness limits activities",
      "Joint gives way",
      "Decreased quality of life"
    ],
    complications: [
      "Chronic pain",
      "Decreased mobility",
      "Sleep disruption",
      "Depression",
      "Work limitations",
      "Need for joint replacement"
    ],
    diagnosticTests: [
      "Physical examination",
      "X-rays",
      "MRI",
      "Blood tests (to rule out other arthritis)",
      "Joint fluid analysis"
    ],
    prognosis: "Progressive condition but symptoms can be managed. Rate of progression varies. Cannot be reversed but can be slowed."
  },
  
  {
    id: "condition_alzheimers",
    name: "Alzheimer's Disease",
    description: "A progressive neurological disorder that causes brain cells to degenerate and die, leading to a continuous decline in thinking, behavioral, and social skills. It's the most common cause of dementia.",
    symptoms: [
      "Memory loss affecting daily activities",
      "Difficulty planning or solving problems",
      "Difficulty completing familiar tasks",
      "Confusion with time or place",
      "Trouble understanding visual images",
      "Problems with words in speaking or writing",
      "Misplacing things",
      "Decreased or poor judgment",
      "Withdrawal from social activities",
      "Changes in mood and personality",
      "Increased anxiety or aggression",
      "Sleep disturbances"
    ],
    causes: [
      "Abnormal protein deposits (amyloid plaques)",
      "Neurofibrillary tangles (tau protein)",
      "Loss of neuronal connections",
      "Brain atrophy",
      "Genetics",
      "Age-related changes",
      "Possible environmental factors"
    ],
    riskFactors: [
      "Age (65 and older)",
      "Family history",
      "Genetics (APOE e4 gene)",
      "Down syndrome",
      "Female gender",
      "Mild cognitive impairment",
      "Head trauma",
      "Poor heart health",
      "Low education levels",
      "Social isolation"
    ],
    treatments: [
      "Cholinesterase inhibitors",
      "Memantine",
      "Behavioral interventions",
      "Environmental modifications",
      "Caregiver support",
      "Cognitive stimulation",
      "Physical activity programs",
      "Social engagement",
      "Management of other conditions",
      "Clinical trials"
    ],
    prevention: [
      "Regular physical exercise",
      "Social engagement",
      "Mental stimulation",
      "Heart-healthy diet",
      "Quality sleep",
      "Manage cardiovascular risk",
      "Avoid head trauma",
      "Limit alcohol",
      "Don't smoke"
    ],
    severity: "severe",
    category: "Neurological",
    relatedConditions: ["Vascular Dementia", "Lewy Body Dementia", "Frontotemporal Dementia", "Parkinson's Disease"],
    whenToSeekHelp: [
      "Memory loss disrupting daily life",
      "Difficulty with familiar tasks",
      "Confusion about time or place",
      "Personality changes",
      "Getting lost in familiar places",
      "Poor judgment decisions"
    ],
    complications: [
      "Inability to communicate",
      "Complete dependence on others",
      "Malnutrition and dehydration",
      "Falls and fractures",
      "Infections",
      "Aspiration pneumonia",
      "Pressure sores"
    ],
    diagnosticTests: [
      "Medical history and mental status testing",
      "Neurological exam",
      "Brain imaging (CT, MRI, PET)",
      "Blood tests",
      "Neuropsychological testing",
      "Genetic testing",
      "Cerebrospinal fluid tests"
    ],
    prognosis: "Progressive and currently incurable. Average survival 4-8 years after diagnosis, but can live 20 years."
  },
  
  {
    id: "condition_parkinsons",
    name: "Parkinson's Disease",
    description: "A progressive neurological disorder affecting movement, caused by the breakdown of dopamine-producing neurons in the brain. Symptoms start gradually and worsen over time.",
    symptoms: [
      "Tremor (often starting in hand)",
      "Slowed movement (bradykinesia)",
      "Rigid muscles",
      "Impaired posture and balance",
      "Loss of automatic movements",
      "Speech changes",
      "Writing changes",
      "Masked face expression",
      "Shuffling gait",
      "Freezing when walking",
      "Soft or monotone voice",
      "Drooling",
      "Sleep problems",
      "Constipation"
    ],
    causes: [
      "Loss of dopamine-producing neurons",
      "Presence of Lewy bodies",
      "Genetic mutations (rare)",
      "Environmental toxins",
      "Unknown factors in most cases"
    ],
    riskFactors: [
      "Age (60 and older)",
      "Male gender",
      "Family history",
      "Exposure to toxins",
      "Head injuries",
      "Certain medications",
      "Well water consumption"
    ],
    treatments: [
      "Levodopa/Carbidopa",
      "Dopamine agonists",
      "MAO B inhibitors",
      "COMT inhibitors",
      "Anticholinergics",
      "Amantadine",
      "Deep brain stimulation",
      "Physical therapy",
      "Occupational therapy",
      "Speech therapy",
      "Exercise programs"
    ],
    prevention: [
      "Regular aerobic exercise",
      "Caffeine consumption (possibly protective)",
      "Avoid pesticide exposure",
      "Maintain overall health",
      "Protect against head injuries"
    ],
    severity: "severe",
    category: "Neurological",
    relatedConditions: ["Lewy Body Dementia", "Multiple System Atrophy", "Essential Tremor", "Depression"],
    whenToSeekHelp: [
      "Persistent tremor",
      "Slowed movements",
      "Balance problems",
      "Changes in handwriting",
      "Muscle stiffness",
      "Changes in facial expression"
    ],
    complications: [
      "Thinking difficulties",
      "Depression and anxiety",
      "Swallowing problems",
      "Sleep disorders",
      "Bladder problems",
      "Constipation",
      "Blood pressure changes",
      "Fatigue",
      "Sexual dysfunction"
    ],
    diagnosticTests: [
      "Neurological examination",
      "Medical history",
      "DaTscan",
      "Blood tests",
      "MRI or CT scan",
      "Response to Parkinson's medication"
    ],
    prognosis: "Progressive disorder but not fatal. Life expectancy near normal with treatment. Quality of life varies."
  },
  
  {
    id: "condition_hypothyroidism",
    name: "Hypothyroidism",
    description: "A condition where the thyroid gland doesn't produce enough thyroid hormones, leading to a slowdown in body functions. It's more common in women and people over 60.",
    symptoms: [
      "Fatigue and weakness",
      "Weight gain",
      "Cold intolerance",
      "Dry skin and hair",
      "Hair loss",
      "Constipation",
      "Depression",
      "Memory problems",
      "Muscle aches and stiffness",
      "Joint pain",
      "Heavy or irregular periods",
      "Slow heart rate",
      "Puffy face",
      "Hoarse voice"
    ],
    causes: [
      "Hashimoto's thyroiditis",
      "Thyroid surgery",
      "Radiation therapy",
      "Radioactive iodine treatment",
      "Certain medications",
      "Iodine deficiency",
      "Pituitary disorder",
      "Congenital hypothyroidism",
      "Pregnancy"
    ],
    riskFactors: [
      "Female gender",
      "Age over 60",
      "Family history",
      "Autoimmune disease",
      "Previous thyroid treatment",
      "Radiation exposure",
      "Certain medications",
      "Pregnancy"
    ],
    treatments: [
      "Levothyroxine (synthetic thyroid hormone)",
      "Regular monitoring of TSH levels",
      "Dose adjustments as needed",
      "Lifestyle modifications",
      "Treatment of underlying causes"
    ],
    prevention: [
      "Adequate iodine intake",
      "Regular screening if at risk",
      "Careful monitoring during pregnancy",
      "Awareness of medication effects"
    ],
    severity: "moderate",
    category: "Endocrine",
    relatedConditions: ["Hashimoto's Thyroiditis", "Hyperthyroidism", "Goiter", "Thyroid Nodules"],
    whenToSeekHelp: [
      "Persistent fatigue",
      "Unexplained weight gain",
      "Feeling cold constantly",
      "Depression symptoms",
      "Hair loss",
      "Irregular menstruation"
    ],
    complications: [
      "Myxedema coma (rare)",
      "Heart problems",
      "Mental health issues",
      "Peripheral neuropathy",
      "Infertility",
      "Birth defects",
      "Goiter"
    ],
    diagnosticTests: [
      "TSH test",
      "Free T4 test",
      "Thyroid antibodies",
      "Complete blood count",
      "Lipid profile",
      "Thyroid ultrasound"
    ],
    prognosis: "Excellent with proper treatment. Requires lifelong medication but allows normal life."
  },
  
  {
    id: "condition_hyperthyroidism",
    name: "Hyperthyroidism",
    description: "A condition where the thyroid gland produces too much thyroid hormone, accelerating the body's metabolism. This can cause unintentional weight loss and rapid or irregular heartbeat.",
    symptoms: [
      "Unintentional weight loss",
      "Rapid heartbeat (tachycardia)",
      "Irregular heartbeat",
      "Pounding heart (palpitations)",
      "Increased appetite",
      "Nervousness and anxiety",
      "Tremor in hands and fingers",
      "Sweating",
      "Heat intolerance",
      "More frequent bowel movements",
      "Enlarged thyroid (goiter)",
      "Fatigue and muscle weakness",
      "Sleep problems",
      "Thin skin",
      "Fine, brittle hair"
    ],
    causes: [
      "Graves' disease",
      "Toxic adenoma",
      "Toxic multinodular goiter",
      "Thyroiditis",
      "Excessive iodine intake",
      "Excessive thyroid hormone medication",
      "Pituitary adenoma (rare)"
    ],
    riskFactors: [
      "Female gender",
      "Family history",
      "Other autoimmune diseases",
      "Age over 60",
      "Recent pregnancy",
      "Iodine intake",
      "Certain medications"
    ],
    treatments: [
      "Anti-thyroid medications",
      "Radioactive iodine therapy",
      "Beta blockers",
      "Thyroid surgery",
      "Regular monitoring",
      "Lifestyle modifications"
    ],
    prevention: [
      "Regular screening if at risk",
      "Careful iodine intake",
      "Monitor thyroid during pregnancy",
      "Avoid excessive thyroid medication"
    ],
    severity: "moderate",
    category: "Endocrine",
    relatedConditions: ["Graves' Disease", "Thyroid Storm", "Atrial Fibrillation", "Osteoporosis"],
    whenToSeekHelp: [
      "Rapid heartbeat",
      "Unexplained weight loss",
      "Excessive sweating",
      "Tremors",
      "Anxiety with physical symptoms",
      "Eye problems"
    ],
    complications: [
      "Heart problems",
      "Brittle bones",
      "Eye problems (Graves' ophthalmopathy)",
      "Red, swollen skin",
      "Thyrotoxic crisis"
    ],
    diagnosticTests: [
      "TSH test",
      "Free T4 and T3 tests",
      "Thyroid antibodies",
      "Radioiodine uptake test",
      "Thyroid scan",
      "Thyroid ultrasound"
    ],
    prognosis: "Good with treatment. Various effective treatment options available. May require ongoing monitoring."
  },
  
  {
    id: "condition_lupus",
    name: "Systemic Lupus Erythematosus (SLE)",
    description: "A chronic autoimmune disease where the immune system attacks healthy tissue throughout the body. It can affect joints, skin, kidneys, blood cells, brain, heart, and lungs.",
    symptoms: [
      "Butterfly-shaped facial rash",
      "Joint pain and swelling",
      "Fatigue and fever",
      "Skin lesions worsening with sun",
      "Raynaud's phenomenon",
      "Shortness of breath",
      "Chest pain",
      "Dry eyes",
      "Headaches",
      "Confusion and memory loss",
      "Hair loss",
      "Mouth ulcers",
      "Swollen lymph nodes"
    ],
    causes: [
      "Autoimmune response",
      "Genetic predisposition",
      "Environmental triggers",
      "Hormonal factors",
      "Certain medications",
      "Viral infections",
      "Sunlight exposure",
      "Stress"
    ],
    riskFactors: [
      "Female gender",
      "Age 15-45",
      "African, Asian, Hispanic ancestry",
      "Family history",
      "Environmental exposures",
      "Certain medications",
      "Viral infections"
    ],
    treatments: [
      "NSAIDs",
      "Antimalarial drugs",
      "Corticosteroids",
      "Immunosuppressants",
      "Biologics",
      "Lifestyle modifications",
      "Sun protection",
      "Regular monitoring"
    ],
    prevention: [
      "Sun protection",
      "Stress management",
      "Healthy lifestyle",
      "Avoid triggers",
      "Regular medical care",
      "Vaccinations as recommended"
    ],
    severity: "moderate",
    category: "Autoimmune/Rheumatologic",
    relatedConditions: ["Antiphospholipid Syndrome", "Sjogren's Syndrome", "Fibromyalgia", "Raynaud's Disease"],
    whenToSeekHelp: [
      "Unexplained rashes",
      "Persistent fever",
      "Joint pain and swelling",
      "Chest pain",
      "Severe headaches",
      "Vision changes",
      "Blood in urine"
    ],
    complications: [
      "Kidney damage",
      "Brain and CNS problems",
      "Blood problems",
      "Lung inflammation",
      "Heart inflammation",
      "Infection risk",
      "Pregnancy complications",
      "Bone tissue death"
    ],
    diagnosticTests: [
      "ANA test",
      "Complete blood count",
      "ESR and CRP",
      "Kidney and liver tests",
      "Urinalysis",
      "Anti-DNA antibodies",
      "Complement levels",
      "Chest X-ray"
    ],
    prognosis: "Variable. Most people with treatment lead normal lives. Regular monitoring essential. No cure but manageable."
  }
];

// Expanded Symptoms (adding many more)
export const symptoms: Symptom[] = [
  // Original symptoms included, plus many new ones
  {
    id: "symptom_fatigue",
    name: "Fatigue",
    description: "Persistent feeling of tiredness or exhaustion that doesn't improve with rest. Can be physical, mental, or both, and may indicate various underlying conditions.",
    possibleCauses: [
      "Sleep disorders",
      "Anemia",
      "Thyroid disorders",
      "Diabetes",
      "Depression",
      "Chronic fatigue syndrome",
      "Heart disease",
      "Sleep apnea",
      "Nutritional deficiencies",
      "Dehydration",
      "Medications side effects",
      "Cancer",
      "Kidney disease",
      "Liver disease"
    ],
    severity: "mild",
    category: "General",
    associatedConditions: ["Anemia", "Thyroid Disorders", "Depression", "Diabetes", "Sleep Apnea"],
    homeRemedies: [
      "Improve sleep hygiene",
      "Regular exercise",
      "Balanced diet",
      "Stay hydrated",
      "Manage stress",
      "Limit caffeine and alcohol",
      "Take breaks during work",
      "Check vitamin levels"
    ],
    warningSignals: [
      "Sudden severe fatigue",
      "Fatigue with chest pain",
      "Fatigue with shortness of breath",
      "Unexplained weight loss",
      "Persistent fatigue over 2 weeks",
      "Fatigue with fever",
      "Night sweats"
    ],
    duration: "Varies from days to chronic",
    commonAgeGroups: ["All ages"]
  },
  
  {
    id: "symptom_abdominal_pain",
    name: "Abdominal Pain",
    description: "Discomfort or pain anywhere in the belly area, from the chest to the groin. Can be sharp, dull, burning, aching, or crampy.",
    possibleCauses: [
      "Gas and bloating",
      "Constipation",
      "Food poisoning",
      "Stomach flu",
      "IBS",
      "Appendicitis",
      "Gallstones",
      "Kidney stones",
      "UTI",
      "Menstrual cramps",
      "Ulcers",
      "Inflammatory bowel disease",
      "Hernia",
      "Diverticulitis"
    ],
    severity: "moderate",
    category: "Gastrointestinal",
    associatedConditions: ["IBS", "IBD", "Appendicitis", "Gallstones", "Kidney Stones"],
    homeRemedies: [
      "Rest",
      "Heat pad on abdomen",
      "Stay hydrated",
      "Avoid solid foods initially",
      "Try BRAT diet",
      "Peppermint tea",
      "Gentle stretching"
    ],
    warningSignals: [
      "Severe, sudden pain",
      "Pain with fever",
      "Bloody stool or vomit",
      "Persistent vomiting",
      "Abdominal rigidity",
      "Pain worsening over time",
      "Yellowing of skin or eyes"
    ],
    duration: "Minutes to days depending on cause",
    commonAgeGroups: ["All ages"]
  },
  
  {
    id: "symptom_dizziness",
    name: "Dizziness",
    description: "A feeling of being lightheaded, woozy, or unbalanced. It can include sensations of spinning (vertigo), faintness, or unsteadiness.",
    possibleCauses: [
      "Inner ear problems",
      "Low blood pressure",
      "Dehydration",
      "Medication side effects",
      "Low blood sugar",
      "Anemia",
      "Heart problems",
      "Anxiety",
      "Migraine",
      "Neurological conditions",
      "Motion sickness",
      "Meniere's disease"
    ],
    severity: "mild",
    category: "Neurological",
    associatedConditions: ["Vertigo", "Meniere's Disease", "Migraine", "Anxiety", "Heart Problems"],
    homeRemedies: [
      "Sit or lie down immediately",
      "Stay hydrated",
      "Avoid sudden movements",
      "Focus on fixed point",
      "Deep breathing",
      "Ginger tea",
      "Avoid caffeine and alcohol"
    ],
    warningSignals: [
      "Sudden severe dizziness",
      "Dizziness with chest pain",
      "Severe headache",
      "Vision changes",
      "Difficulty speaking",
      "Numbness or weakness",
      "Loss of consciousness"
    ],
    duration: "Seconds to hours",
    commonAgeGroups: ["Adults", "Elderly"]
  },
  
  {
    id: "symptom_nausea",
    name: "Nausea",
    description: "An unpleasant sensation of wanting to vomit, often accompanied by stomach discomfort, dizziness, or sweating.",
    possibleCauses: [
      "Food poisoning",
      "Stomach flu",
      "Pregnancy",
      "Motion sickness",
      "Medications",
      "Migraine",
      "Anxiety",
      "Gallbladder disease",
      "Heart attack",
      "Concussion",
      "Appendicitis",
      "Chemotherapy"
    ],
    severity: "mild",
    category: "Gastrointestinal",
    associatedConditions: ["Gastroenteritis", "Pregnancy", "Migraine", "Food Poisoning"],
    homeRemedies: [
      "Sip clear fluids",
      "Eat bland foods",
      "Ginger tea or candies",
      "Fresh air",
      "Peppermint",
      "Avoid strong smells",
      "Rest",
      "Acupressure wristbands"
    ],
    warningSignals: [
      "Severe dehydration",
      "Blood in vomit",
      "Severe abdominal pain",
      "High fever",
      "Chest pain",
      "Confusion",
      "Signs of dehydration"
    ],
    duration: "Hours to days",
    commonAgeGroups: ["All ages"]
  },
  
  {
    id: "symptom_back_pain",
    name: "Back Pain",
    description: "Pain felt in the back that can range from a dull, constant ache to sudden, sharp pain. Can occur anywhere from neck to tailbone.",
    possibleCauses: [
      "Muscle strain",
      "Poor posture",
      "Herniated disc",
      "Arthritis",
      "Osteoporosis",
      "Kidney stones",
      "Spinal stenosis",
      "Scoliosis",
      "Fibromyalgia",
      "Injury",
      "Stress"
    ],
    severity: "moderate",
    category: "Musculoskeletal",
    associatedConditions: ["Herniated Disc", "Arthritis", "Osteoporosis", "Sciatica"],
    homeRemedies: [
      "Rest briefly",
      "Apply ice then heat",
      "Gentle stretching",
      "Over-the-counter pain relief",
      "Maintain good posture",
      "Stay active",
      "Proper lifting technique"
    ],
    warningSignals: [
      "Numbness or tingling",
      "Severe pain not improving",
      "Pain with fever",
      "Loss of bladder control",
      "Weakness in legs",
      "Pain after trauma",
      "Unexplained weight loss"
    ],
    duration: "Days to chronic",
    commonAgeGroups: ["Adults", "Elderly"]
  },
  
  {
    id: "symptom_joint_pain",
    name: "Joint Pain",
    description: "Discomfort, aches, or soreness in any joint of the body. Can affect single or multiple joints and may be accompanied by swelling or stiffness.",
    possibleCauses: [
      "Arthritis",
      "Injury",
      "Overuse",
      "Gout",
      "Bursitis",
      "Tendinitis",
      "Lupus",
      "Lyme disease",
      "Fibromyalgia",
      "Infections",
      "Bone cancer"
    ],
    severity: "moderate",
    category: "Musculoskeletal",
    associatedConditions: ["Arthritis", "Gout", "Lupus", "Fibromyalgia", "Bursitis"],
    homeRemedies: [
      "Rest the joint",
      "Ice for acute pain",
      "Heat for stiffness",
      "Gentle exercises",
      "Weight management",
      "Anti-inflammatory foods",
      "Topical pain relievers"
    ],
    warningSignals: [
      "Sudden severe joint pain",
      "Joint deformity",
      "Inability to use joint",
      "Intense swelling",
      "Fever with joint pain",
      "Multiple joints affected",
      "Redness and warmth"
    ],
    duration: "Days to chronic",
    commonAgeGroups: ["Adults", "Elderly"]
  },
  
  {
    id: "symptom_skin_rash",
    name: "Skin Rash",
    description: "Changes in skin color, texture, or appearance. Can be localized or widespread, and may be itchy, painful, or asymptomatic.",
    possibleCauses: [
      "Allergic reactions",
      "Eczema",
      "Psoriasis",
      "Contact dermatitis",
      "Viral infections",
      "Bacterial infections",
      "Fungal infections",
      "Heat rash",
      "Drug reactions",
      "Autoimmune conditions",
      "Stress"
    ],
    severity: "mild",
    category: "Dermatological",
    associatedConditions: ["Eczema", "Psoriasis", "Allergies", "Lupus", "Shingles"],
    homeRemedies: [
      "Keep area clean and dry",
      "Avoid scratching",
      "Cool compresses",
      "Oatmeal baths",
      "Moisturize",
      "Avoid irritants",
      "Loose clothing"
    ],
    warningSignals: [
      "Rash with fever",
      "Rapidly spreading rash",
      "Blisters or open sores",
      "Signs of infection",
      "Difficulty breathing",
      "Facial swelling",
      "Purple rash"
    ],
    duration: "Days to weeks",
    commonAgeGroups: ["All ages"]
  },
  
  {
    id: "symptom_cough",
    name: "Cough",
    description: "A reflex action to clear the airways of mucus, irritants, or foreign particles. Can be dry or productive (with phlegm).",
    possibleCauses: [
      "Common cold",
      "Flu",
      "Allergies",
      "Asthma",
      "COPD",
      "Pneumonia",
      "Bronchitis",
      "GERD",
      "Smoking",
      "ACE inhibitors",
      "Lung cancer",
      "Tuberculosis"
    ],
    severity: "mild",
    category: "Respiratory",
    associatedConditions: ["Bronchitis", "Pneumonia", "Asthma", "COPD", "GERD"],
    homeRemedies: [
      "Stay hydrated",
      "Honey (over age 1)",
      "Warm liquids",
      "Humidifier",
      "Avoid irritants",
      "Elevate head while sleeping",
      "Throat lozenges"
    ],
    warningSignals: [
      "Coughing up blood",
      "Cough with fever over 103°F",
      "Shortness of breath",
      "Chest pain",
      "Cough lasting over 3 weeks",
      "Unexplained weight loss",
      "Night sweats"
    ],
    duration: "Days to weeks",
    commonAgeGroups: ["All ages"]
  },
  
  {
    id: "symptom_sore_throat",
    name: "Sore Throat",
    description: "Pain, scratchiness, or irritation of the throat that often worsens when swallowing. One of the most common health complaints.",
    possibleCauses: [
      "Viral infections",
      "Strep throat",
      "Allergies",
      "Dry air",
      "Smoking",
      "GERD",
      "Voice strain",
      "Tonsillitis",
      "Mono",
      "Throat cancer",
      "HIV"
    ],
    severity: "mild",
    category: "ENT",
    associatedConditions: ["Strep Throat", "Tonsillitis", "Common Cold", "Flu", "Mono"],
    homeRemedies: [
      "Warm salt water gargle",
      "Honey and lemon",
      "Stay hydrated",
      "Throat lozenges",
      "Humidifier",
      "Rest voice",
      "Avoid irritants"
    ],
    warningSignals: [
      "Difficulty swallowing",
      "Difficulty breathing",
      "Drooling",
      "High fever",
      "Rash",
      "Joint pain",
      "Lasting over a week"
    ],
    duration: "3-7 days typically",
    commonAgeGroups: ["All ages"]
  },
  
  {
    id: "symptom_constipation",
    name: "Constipation",
    description: "Infrequent bowel movements or difficulty passing stools. Generally means having fewer than three bowel movements per week.",
    possibleCauses: [
      "Low fiber diet",
      "Dehydration",
      "Lack of exercise",
      "Medications",
      "IBS",
      "Pregnancy",
      "Thyroid problems",
      "Diabetes",
      "Parkinson's disease",
      "Colon cancer",
      "Holding in stools"
    ],
    severity: "mild",
    category: "Gastrointestinal",
    associatedConditions: ["IBS", "Hypothyroidism", "Diabetes", "Parkinson's Disease"],
    homeRemedies: [
      "Increase fiber intake",
      "Drink more water",
      "Exercise regularly",
      "Don't delay bowel movements",
      "Try prunes or prune juice",
      "Coffee",
      "Probiotics"
    ],
    warningSignals: [
      "Blood in stool",
      "Severe abdominal pain",
      "Unexplained weight loss",
      "Persistent change in bowel habits",
      "Severe bloating",
      "Vomiting",
      "Unable to pass gas"
    ],
    duration: "Days to chronic",
    commonAgeGroups: ["All ages, more common in elderly"]
  },
  
  {
    id: "symptom_diarrhea",
    name: "Diarrhea",
    description: "Loose, watery stools occurring more frequently than normal. Can lead to dehydration if severe or prolonged.",
    possibleCauses: [
      "Viral infections",
      "Bacterial infections",
      "Food poisoning",
      "IBS",
      "IBD",
      "Medications",
      "Lactose intolerance",
      "Celiac disease",
      "Stress",
      "Parasites",
      "Artificial sweeteners"
    ],
    severity: "mild",
    category: "Gastrointestinal",
    associatedConditions: ["Gastroenteritis", "IBS", "IBD", "Food Poisoning", "Celiac Disease"],
    homeRemedies: [
      "Stay hydrated",
      "BRAT diet",
      "Avoid dairy",
      "Probiotics",
      "Avoid caffeine",
      "Rest",
      "Electrolyte solutions"
    ],
    warningSignals: [
      "Blood in stool",
      "High fever",
      "Severe dehydration",
      "Severe abdominal pain",
      "Diarrhea over 3 days",
      "Black, tarry stools",
      "Signs of shock"
    ],
    duration: "1-3 days typically",
    commonAgeGroups: ["All ages"]
  },
  
  {
    id: "symptom_anxiety",
    name: "Anxiety",
    description: "Feelings of worry, nervousness, or unease about something with an uncertain outcome. Can manifest with physical symptoms.",
    possibleCauses: [
      "Stress",
      "Anxiety disorders",
      "Trauma",
      "Medical conditions",
      "Medications",
      "Caffeine",
      "Substance withdrawal",
      "Thyroid problems",
      "Heart problems",
      "Respiratory disorders"
    ],
    severity: "moderate",
    category: "Mental Health",
    associatedConditions: ["GAD", "Panic Disorder", "PTSD", "Depression", "Phobias"],
    homeRemedies: [
      "Deep breathing exercises",
      "Meditation",
      "Regular exercise",
      "Adequate sleep",
      "Limit caffeine",
      "Talk to someone",
      "Relaxation techniques"
    ],
    warningSignals: [
      "Panic attacks",
      "Chest pain",
      "Thoughts of self-harm",
      "Unable to function",
      "Substance abuse",
      "Severe physical symptoms"
    ],
    duration: "Minutes to chronic",
    commonAgeGroups: ["Teens", "Adults"]
  },
  
  {
    id: "symptom_insomnia",
    name: "Insomnia",
    description: "Difficulty falling asleep, staying asleep, or waking up too early and not being able to go back to sleep. Results in daytime fatigue.",
    possibleCauses: [
      "Stress",
      "Anxiety",
      "Depression",
      "Poor sleep habits",
      "Caffeine",
      "Medications",
      "Medical conditions",
      "Sleep apnea",
      "Restless leg syndrome",
      "Chronic pain",
      "Shift work"
    ],
    severity: "mild",
    category: "Sleep",
    associatedConditions: ["Depression", "Anxiety", "Sleep Apnea", "Chronic Pain"],
    homeRemedies: [
      "Regular sleep schedule",
      "Limit screen time before bed",
      "Cool, dark room",
      "Avoid caffeine late",
      "Relaxation techniques",
      "Exercise (not before bed)",
      "Limit naps"
    ],
    warningSignals: [
      "Chronic insomnia over 3 months",
      "Daytime impairment",
      "Mood changes",
      "Increased errors or accidents",
      "Reliance on sleep aids",
      "Other sleep symptoms"
    ],
    duration: "Days to chronic",
    commonAgeGroups: ["Adults", "Elderly"]
  },
  
  {
    id: "symptom_weight_loss",
    name: "Unexplained Weight Loss",
    description: "Losing weight without trying through diet or exercise. Generally concerning when more than 5% of body weight is lost in 6-12 months.",
    possibleCauses: [
      "Cancer",
      "Hyperthyroidism",
      "Diabetes",
      "Depression",
      "IBD",
      "COPD",
      "HIV/AIDS",
      "Tuberculosis",
      "Heart failure",
      "Medications",
      "Substance abuse"
    ],
    severity: "moderate",
    category: "General",
    associatedConditions: ["Cancer", "Hyperthyroidism", "Diabetes", "Depression", "IBD"],
    homeRemedies: [
      "Track weight changes",
      "Keep food diary",
      "Eat nutrient-dense foods",
      "Small frequent meals",
      "Address underlying stress",
      "Stay hydrated"
    ],
    warningSignals: [
      "Rapid weight loss",
      "Loss of more than 10% body weight",
      "Other symptoms present",
      "Loss of appetite",
      "Fatigue",
      "Night sweats"
    ],
    duration: "Weeks to months",
    commonAgeGroups: ["Adults", "Elderly"]
  },
  
  {
    id: "symptom_swelling",
    name: "Swelling (Edema)",
    description: "Abnormal accumulation of fluid in body tissues, commonly seen in feet, ankles, legs, or hands. Can also occur in face or abdomen.",
    possibleCauses: [
      "Heart failure",
      "Kidney disease",
      "Liver disease",
      "Venous insufficiency",
      "Lymphedema",
      "Medications",
      "Pregnancy",
      "Standing/sitting too long",
      "High salt intake",
      "Injury",
      "Infection"
    ],
    severity: "moderate",
    category: "Cardiovascular",
    associatedConditions: ["Heart Failure", "Kidney Disease", "Liver Disease", "DVT"],
    homeRemedies: [
      "Elevate affected area",
      "Reduce salt intake",
      "Compression stockings",
      "Gentle exercise",
      "Massage",
      "Stay hydrated",
      "Avoid standing long periods"
    ],
    warningSignals: [
      "Sudden severe swelling",
      "Swelling with shortness of breath",
      "Chest pain",
      "One-sided leg swelling",
      "Skin changes",
      "Abdominal swelling",
      "Facial swelling"
    ],
    duration: "Hours to chronic",
    commonAgeGroups: ["Adults", "Elderly", "Pregnant women"]
  },
  
  {
    id: "symptom_frequent_urination",
    name: "Frequent Urination",
    description: "Needing to urinate more often than usual, which can disrupt daily activities and sleep. Normal is 6-8 times in 24 hours.",
    possibleCauses: [
      "UTI",
      "Diabetes",
      "Pregnancy",
      "Prostate problems",
      "Overactive bladder",
      "Diuretics",
      "Caffeine/alcohol",
      "Bladder cancer",
      "Kidney stones",
      "STIs",
      "Anxiety"
    ],
    severity: "mild",
    category: "Urological",
    associatedConditions: ["UTI", "Diabetes", "BPH", "Overactive Bladder", "Pregnancy"],
    homeRemedies: [
      "Limit fluids before bed",
      "Avoid caffeine and alcohol",
      "Bladder training",
      "Pelvic floor exercises",
      "Manage fluid intake",
      "Empty bladder completely"
    ],
    warningSignals: [
      "Blood in urine",
      "Pain or burning",
      "Fever",
      "Back pain",
      "Unable to urinate",
      "Weakness or numbness",
      "Increased thirst"
    ],
    duration: "Days to chronic",
    commonAgeGroups: ["Adults", "Elderly"]
  },
  
  {
    id: "symptom_memory_loss",
    name: "Memory Loss",
    description: "Unusual forgetfulness ranging from mild lapses to more severe loss of recent or past memories. Can affect daily functioning.",
    possibleCauses: [
      "Normal aging",
      "Stress",
      "Depression",
      "Alzheimer's disease",
      "Vascular dementia",
      "Medications",
      "Vitamin B12 deficiency",
      "Thyroid problems",
      "Head injury",
      "Alcohol abuse",
      "Brain tumor"
    ],
    severity: "moderate",
    category: "Neurological",
    associatedConditions: ["Alzheimer's", "Dementia", "Depression", "Thyroid Disorders"],
    homeRemedies: [
      "Mental exercises",
      "Regular physical activity",
      "Social engagement",
      "Adequate sleep",
      "Healthy diet",
      "Organization tools",
      "Reduce stress"
    ],
    warningSignals: [
      "Rapid memory decline",
      "Getting lost in familiar places",
      "Difficulty with daily tasks",
      "Personality changes",
      "Language problems",
      "Poor judgment",
      "Social withdrawal"
    ],
    duration: "Progressive or stable",
    commonAgeGroups: ["Elderly", "Adults"]
  },
  
  {
    id: "symptom_palpitations",
    name: "Heart Palpitations",
    description: "Feeling like your heart is racing, pounding, fluttering, or skipping beats. Usually harmless but can indicate heart problems.",
    possibleCauses: [
      "Stress or anxiety",
      "Caffeine",
      "Exercise",
      "Fever",
      "Hormonal changes",
      "Medications",
      "Arrhythmia",
      "Heart disease",
      "Hyperthyroidism",
      "Anemia",
      "Dehydration"
    ],
    severity: "mild",
    category: "Cardiovascular",
    associatedConditions: ["Arrhythmia", "Anxiety", "Hyperthyroidism", "Heart Disease"],
    homeRemedies: [
      "Relaxation techniques",
      "Avoid triggers",
      "Stay hydrated",
      "Limit caffeine",
      "Regular exercise",
      "Adequate sleep",
      "Vagal maneuvers"
    ],
    warningSignals: [
      "Chest pain",
      "Severe shortness of breath",
      "Fainting",
      "Severe dizziness",
      "Rapid pulse over 150",
      "Lasting more than few minutes"
    ],
    duration: "Seconds to minutes usually",
    commonAgeGroups: ["Adults"]
  },
  
  {
    id: "symptom_numbness_tingling",
    name: "Numbness and Tingling",
    description: "Loss of sensation or pins-and-needles feeling in any part of the body. Can be temporary or chronic.",
    possibleCauses: [
      "Nerve compression",
      "Diabetes",
      "Vitamin deficiency",
      "Multiple sclerosis",
      "Stroke",
      "Carpal tunnel",
      "Herniated disc",
      "Anxiety",
      "Migraine",
      "Peripheral neuropathy",
      "Circulation problems"
    ],
    severity: "mild",
    category: "Neurological",
    associatedConditions: ["Diabetes", "MS", "Carpal Tunnel", "Neuropathy", "Stroke"],
    homeRemedies: [
      "Change positions",
      "Gentle stretching",
      "Massage",
      "Warm compress",
      "Improve posture",
      "Ergonomic adjustments",
      "Stress reduction"
    ],
    warningSignals: [
      "Sudden onset",
      "Affects entire limb",
      "Weakness",
      "Vision changes",
      "Difficulty speaking",
      "Loss of bladder control",
      "Following injury"
    ],
    duration: "Minutes to chronic",
    commonAgeGroups: ["Adults", "Elderly"]
  },
  
  {
    id: "symptom_night_sweats",
    name: "Night Sweats",
    description: "Excessive sweating during sleep that soaks nightclothes and bedding. Different from normal warmth from room temperature.",
    possibleCauses: [
      "Menopause",
      "Infections",
      "Medications",
      "Hypoglycemia",
      "Hormone disorders",
      "Cancer",
      "Anxiety",
      "Sleep apnea",
      "Hyperthyroidism",
      "Tuberculosis",
      "HIV"
    ],
    severity: "mild",
    category: "General",
    associatedConditions: ["Menopause", "Infections", "Cancer", "Hyperthyroidism"],
    homeRemedies: [
      "Cool bedroom",
      "Light bedding",
      "Moisture-wicking sleepwear",
      "Stay hydrated",
      "Avoid triggers",
      "Stress management",
      "Regular sleep schedule"
    ],
    warningSignals: [
      "Persistent night sweats",
      "Unexplained weight loss",
      "Fever",
      "Cough",
      "Fatigue",
      "Lymph node swelling"
    ],
    duration: "Varies by cause",
    commonAgeGroups: ["Adults", "Menopausal women"]
  }
];

// Expanded Wellness Tips
export const wellnessTips: WellnessTip[] = [
  // Original tips included, plus many new ones
  {
    id: "tip_hydration",
    title: "Stay Properly Hydrated",
    content: "Proper hydration is essential for every bodily function. Aim for 8-10 glasses of water daily, more if you're active or in hot weather. Your urine should be pale yellow - dark urine indicates dehydration.",
    category: "Nutrition",
    tags: ["hydration", "water", "health basics"],
    benefits: [
      "Improves energy levels",
      "Enhances skin health",
      "Aids digestion",
      "Regulates body temperature",
      "Supports kidney function",
      "Improves cognitive function",
      "Helps nutrient transport",
      "Maintains blood pressure"
    ],
    recommendations: [
      "Start your day with a glass of water",
      "Keep a water bottle with you",
      "Eat water-rich foods (cucumbers, watermelon)",
      "Set reminders to drink water",
      "Drink before, during, and after exercise",
      "Limit caffeine and alcohol",
      "Flavor water with fruits",
      "Monitor urine color"
    ],
    scientificEvidence: "Studies show even mild dehydration can impact mood, memory, and brain performance",
    frequency: "Throughout the day"
  },
  
  {
    id: "tip_mediterranean_diet",
    title: "Follow the Mediterranean Diet Pattern",
    content: "The Mediterranean diet emphasizes whole foods, healthy fats, and plant-based eating. It's associated with numerous health benefits and is sustainable long-term.",
    category: "Nutrition",
    tags: ["diet", "heart health", "longevity"],
    benefits: [
      "Reduced heart disease risk",
      "Lower inflammation",
      "Better brain health",
      "Weight management",
      "Reduced cancer risk",
      "Improved gut health",
      "Better blood sugar control",
      "Increased longevity"
    ],
    recommendations: [
      "Olive oil as primary fat",
      "Daily fruits and vegetables",
      "Whole grains over refined",
      "Fish twice weekly",
      "Nuts and legumes regularly",
      "Moderate dairy consumption",
      "Limited red meat",
      "Red wine in moderation (optional)"
    ],
    scientificEvidence: "Large studies show 30% reduction in cardiovascular events",
    frequency: "Daily dietary pattern"
  },
  
  {
    id: "tip_strength_training",
    title: "Incorporate Strength Training",
    content: "Resistance training is crucial for maintaining muscle mass, bone density, and metabolic health as we age. It's beneficial for all ages and fitness levels.",
    category: "Fitness",
    tags: ["exercise", "strength", "aging", "metabolism"],
    benefits: [
      "Increased muscle mass",
      "Stronger bones",
      "Better metabolism",
      "Improved posture",
      "Enhanced daily function",
      "Reduced injury risk",
      "Better glucose control",
      "Improved mental health"
    ],
    recommendations: [
      "Train 2-3 times per week",
      "Work all major muscle groups",
      "Progressive overload principle",
      "Proper form over heavy weight",
      "Allow rest between sessions",
      "Include compound movements",
      "Consider bodyweight exercises",
      "Seek guidance when starting"
    ],
    scientificEvidence: "Resistance training can increase metabolic rate by 7% and reduce age-related muscle loss",
    frequency: "2-3 times per week"
  },
  
  {
    id: "tip_mindfulness_meditation",
    title: "Practice Mindfulness Meditation",
    content: "Mindfulness meditation involves paying attention to the present moment without judgment. Regular practice can transform mental and physical health.",
    category: "Mental Health",
    tags: ["meditation", "stress", "mindfulness", "mental health"],
    benefits: [
      "Reduced stress and anxiety",
      "Improved focus",
      "Better emotional regulation",
      "Lower blood pressure",
      "Enhanced self-awareness",
      "Better sleep",
      "Reduced pain perception",
      "Increased gray matter density"
    ],
    recommendations: [
      "Start with 5-10 minutes daily",
      "Find quiet, comfortable space",
      "Focus on breath",
      "Notice thoughts without judgment",
      "Use guided apps initially",
      "Be patient with yourself",
      "Practice at same time daily",
      "Join meditation group"
    ],
    scientificEvidence: "MRI studies show meditation changes brain structure in areas associated with attention and emotional regulation",
    frequency: "Daily"
  },
  
  {
    id: "tip_gut_health",
    title: "Optimize Your Gut Microbiome",
    content: "A healthy gut microbiome is linked to better digestion, immunity, mental health, and overall wellness. Diet and lifestyle significantly impact gut bacteria.",
    category: "Digestive Health",
    tags: ["gut health", "microbiome", "probiotics", "digestion"],
    benefits: [
      "Better digestion",
      "Stronger immune system",
      "Improved mood",
      "Better nutrient absorption",
      "Reduced inflammation",
      "Healthy weight maintenance",
      "Better skin health",
      "Reduced disease risk"
    ],
    recommendations: [
      "Eat diverse plant foods",
      "Include fermented foods",
      "Limit processed foods",
      "Consider probiotic supplements",
      "Eat prebiotic foods",
      "Manage stress",
      "Avoid unnecessary antibiotics",
      "Get adequate sleep"
    ],
    scientificEvidence: "Research shows gut microbiome diversity correlates with better health outcomes",
    frequency: "Daily dietary choices"
  },
  
  {
    id: "tip_social_connections",
    title: "Nurture Social Relationships",
    content: "Strong social connections are as important for health as diet and exercise. Loneliness and isolation can significantly impact physical and mental health.",
    category: "Mental Health",
    tags: ["relationships", "social health", "longevity", "mental health"],
    benefits: [
      "Increased longevity",
      "Better mental health",
      "Stronger immune system",
      "Lower stress levels",
      "Better cognitive function",
      "Improved self-esteem",
      "Greater sense of purpose",
      "Better health behaviors"
    ],
    recommendations: [
      "Schedule regular social time",
      "Join clubs or groups",
      "Volunteer in community",
      "Maintain family connections",
      "Practice active listening",
      "Be vulnerable with others",
      "Limit social media",
      "Quality over quantity"
    ],
    scientificEvidence: "Studies show social isolation increases premature death risk by 50%",
    frequency: "Regular ongoing effort"
  },
  
  {
    id: "tip_sun_safety",
    title: "Practice Smart Sun Protection",
    content: "While some sun exposure is beneficial for vitamin D, protecting your skin from harmful UV rays is crucial for preventing skin cancer and premature aging.",
    category: "Skin Health",
    tags: ["sun protection", "skin cancer", "vitamin D", "skincare"],
    benefits: [
      "Reduced skin cancer risk",
      "Prevented premature aging",
      "Fewer sunburns",
      "Even skin tone",
      "Reduced wrinkles",
      "Protected eye health",
      "Balanced vitamin D",
      "Healthier skin barrier"
    ],
    recommendations: [
      "Use SPF 30+ daily",
      "Reapply every 2 hours",
      "Seek shade 10am-4pm",
      "Wear protective clothing",
      "Use broad-spectrum sunscreen",
      "Don't forget lips and ears",
      "Get vitamin D safely",
      "Regular skin checks"
    ],
    scientificEvidence: "Daily sunscreen use reduces melanoma risk by 50% and skin aging by 24%",
    frequency: "Daily"
  },
  
  {
    id: "tip_dental_hygiene",
    title: "Maintain Excellent Oral Health",
    content: "Oral health is linked to overall health, with poor dental hygiene associated with heart disease, diabetes, and other conditions. Prevention is key.",
    category: "Dental Health",
    tags: ["dental", "oral hygiene", "prevention"],
    benefits: [
      "Prevented tooth decay",
      "Reduced gum disease",
      "Fresh breath",
      "Lower heart disease risk",
      "Better diabetes control",
      "Reduced pregnancy complications",
      "Prevented tooth loss",
      "Improved confidence"
    ],
    recommendations: [
      "Brush twice daily for 2 minutes",
      "Floss daily",
      "Use fluoride toothpaste",
      "Replace toothbrush every 3 months",
      "Limit sugary foods",
      "Don't smoke",
      "Regular dental checkups",
      "Consider mouthwash"
    ],
    scientificEvidence: "Gum disease is associated with 2-3 times higher risk of heart attack and stroke",
    frequency: "Twice daily brushing, daily flossing"
  },
  
  {
    id: "tip_posture_awareness",
    title: "Improve Your Posture",
    content: "Good posture reduces strain on muscles and ligaments, prevents pain, and can even affect mood and confidence. Modern lifestyles often promote poor posture.",
    category: "Musculoskeletal Health",
    tags: ["posture", "back pain", "ergonomics"],
    benefits: [
      "Reduced back pain",
      "Less neck strain",
      "Better breathing",
      "Improved digestion",
      "Increased energy",
      "Better circulation",
      "Improved confidence",
      "Prevented injuries"
    ],
    recommendations: [
      "Ergonomic workspace setup",
      "Take regular breaks",
      "Strengthen core muscles",
      "Stretch hip flexors",
      "Keep screens at eye level",
      "Sleep in neutral position",
      "Practice posture checks",
      "Consider standing desk"
    ],
    scientificEvidence: "Poor posture can reduce lung capacity by 30% and contribute to chronic pain",
    frequency: "Constant awareness"
  },
  
  {
    id: "tip_brain_training",
    title: "Keep Your Brain Active",
    content: "Cognitive stimulation throughout life can help maintain brain function and potentially reduce dementia risk. The brain benefits from varied challenges.",
    category: "Cognitive Health",
    tags: ["brain health", "memory", "cognitive function", "aging"],
    benefits: [
      "Better memory",
      "Improved focus",
      "Faster processing speed",
      "Reduced dementia risk",
      "Better problem-solving",
      "Enhanced creativity",
      "Improved mood",
      "Greater mental flexibility"
    ],
    recommendations: [
      "Learn new skills",
      "Read regularly",
      "Do puzzles or games",
      "Learn a language",
      "Take up an instrument",
      "Socialize regularly",
      "Try new experiences",
      "Teach others"
    ],
    scientificEvidence: "Cognitive training can improve memory performance by 20% in older adults",
    frequency: "Daily mental stimulation"
  },
  
  {
    id: "tip_nature_exposure",
    title: "Spend Time in Nature",
    content: "Regular exposure to natural environments has profound effects on physical and mental health. Even small doses of nature can be beneficial.",
    category: "Mental Health",
    tags: ["nature", "outdoor", "mental health", "stress"],
    benefits: [
      "Reduced stress hormones",
      "Lower blood pressure",
      "Improved mood",
      "Better immune function",
      "Enhanced creativity",
      "Better sleep",
      "Increased vitamin D",
      "Improved focus"
    ],
    recommendations: [
      "Daily outdoor time",
      "Weekend nature trips",
      "Garden or tend plants",
      "Exercise outdoors",
      "Eat lunch outside",
      "Open windows for fresh air",
      "Take walking meetings",
      "Practice earthing/grounding"
    ],
    scientificEvidence: "120 minutes per week in nature associated with good health and well-being",
    frequency: "Daily if possible"
  },
  
  {
    id: "tip_intermittent_fasting",
    title: "Consider Intermittent Fasting",
    content: "Intermittent fasting involves cycling between periods of eating and fasting. It may offer various health benefits beyond weight loss.",
    category: "Nutrition",
    tags: ["fasting", "metabolism", "weight management", "longevity"],
    benefits: [
      "Weight loss",
      "Improved insulin sensitivity",
      "Reduced inflammation",
      "Better brain function",
      "Increased longevity markers",
      "Cellular repair",
      "Heart health",
      "Simplified eating"
    ],
    recommendations: [
      "Start with 12-hour fast",
      "Try 16:8 method",
      "Stay hydrated",
      "Eat nutrient-dense foods",
      "Listen to your body",
      "Consult doctor if diabetic",
      "Avoid if pregnant",
      "Break fast gently"
    ],
    scientificEvidence: "Studies show intermittent fasting can reduce insulin resistance by 20-31%",
    frequency: "Daily or several times per week"
  },
  
  {
    id: "tip_breathing_exercises",
    title: "Practice Breathing Exercises",
    content: "Conscious breathing techniques can quickly reduce stress, improve focus, and regulate the nervous system. Simple yet powerful tool for health.",
    category: "Stress Management",
    tags: ["breathing", "stress", "relaxation", "anxiety"],
    benefits: [
      "Immediate stress reduction",
      "Lower blood pressure",
      "Better oxygen delivery",
      "Improved focus",
      "Reduced anxiety",
      "Better sleep",
      "Pain management",
      "Emotional regulation"
    ],
    recommendations: [
      "Try 4-7-8 breathing",
      "Practice box breathing",
      "Do morning breathing routine",
      "Use during stress",
      "Combine with meditation",
      "Focus on belly breathing",
      "Practice regularly",
      "Use apps for guidance"
    ],
    scientificEvidence: "Controlled breathing can reduce cortisol levels by up to 50%",
    frequency: "Multiple times daily"
  },
  
  {
    id: "tip_limit_screen_time",
    title: "Manage Screen Time Wisely",
    content: "Excessive screen time can impact sleep, posture, eye health, and mental well-being. Setting boundaries with technology is increasingly important.",
    category: "Digital Wellness",
    tags: ["screen time", "digital health", "sleep", "eye strain"],
    benefits: [
      "Better sleep quality",
      "Reduced eye strain",
      "Improved posture",
      "More physical activity",
      "Better social connections",
      "Increased productivity",
      "Reduced anxiety",
      "More time for hobbies"
    ],
    recommendations: [
      "Use 20-20-20 rule",
      "No screens before bed",
      "Take regular breaks",
      "Use blue light filters",
      "Set app time limits",
      "Create phone-free zones",
      "Practice digital detox",
      "Find offline activities"
    ],
    scientificEvidence: "Reducing evening screen time by 1 hour improves sleep quality by 23%",
    frequency: "Daily limits and breaks"
  },
  
  {
    id: "tip_gratitude_practice",
    title: "Cultivate Gratitude",
    content: "Regular gratitude practice has been shown to improve mental and physical health. It's a simple practice with profound effects on well-being.",
    category: "Mental Health",
    tags: ["gratitude", "mental health", "happiness", "mindfulness"],
    benefits: [
      "Increased happiness",
      "Better relationships",
      "Improved sleep",
      "Stronger immune system",
      "Reduced depression",
      "Higher self-esteem",
      "Greater resilience",
      "More optimism"
    ],
    recommendations: [
      "Keep gratitude journal",
      "Write 3 things daily",
      "Express gratitude to others",
      "Gratitude meditation",
      "Gratitude letters",
      "Morning gratitude ritual",
      "Share at dinner",
      "Use gratitude apps"
    ],
    scientificEvidence: "Gratitude journaling for 2 weeks increases life satisfaction by 25%",
    frequency: "Daily practice"
  },
  
  {
    id: "tip_cold_exposure",
    title: "Try Cold Exposure Therapy",
    content: "Controlled cold exposure through cold showers or ice baths may offer various health benefits. Start gradually and consult healthcare provider if concerns.",
    category: "Recovery",
    tags: ["cold therapy", "recovery", "immune system", "resilience"],
    benefits: [
      "Improved circulation",
      "Boosted immune system",
      "Increased alertness",
      "Reduced inflammation",
      "Better mood",
      "Increased resilience",
      "Improved recovery",
      "Fat metabolism boost"
    ],
    recommendations: [
      "Start with cool showers",
      "End shower with 30s cold",
      "Gradually increase time",
      "Focus on breathing",
      "Be consistent",
      "Avoid if heart condition",
      "Warm up after",
      "Listen to body"
    ],
    scientificEvidence: "Regular cold exposure can increase brown fat activity by 15%",
    frequency: "3-4 times per week"
  },
  
  {
    id: "tip_omega3_intake",
    title: "Optimize Omega-3 Fatty Acids",
    content: "Omega-3 fatty acids are essential for brain health, heart health, and reducing inflammation. Most people don't get enough from diet alone.",
    category: "Nutrition",
    tags: ["omega-3", "brain health", "heart health", "inflammation"],
    benefits: [
      "Reduced heart disease risk",
      "Better brain function",
      "Reduced inflammation",
      "Improved mood",
      "Better eye health",
      "Healthier skin",
      "Reduced arthritis symptoms",
      "Better pregnancy outcomes"
    ],
    recommendations: [
      "Eat fatty fish twice weekly",
      "Consider fish oil supplement",
      "Add ground flaxseed",
      "Eat walnuts",
      "Choose grass-fed meat",
      "Try algae supplements",
      "Check supplement quality",
      "Balance omega-6 intake"
    ],
    scientificEvidence: "Omega-3 supplementation reduces heart disease risk by 25%",
    frequency: "Daily through diet or supplements"
  },
  
  {
    id: "tip_functional_movement",
    title: "Focus on Functional Fitness",
    content: "Functional exercises train your muscles to work together for daily activities. This approach improves quality of life and reduces injury risk.",
    category: "Fitness",
    tags: ["functional fitness", "movement", "daily activities", "injury prevention"],
    benefits: [
      "Better daily function",
      "Reduced injury risk",
      "Improved balance",
      "Greater independence",
      "Core strength",
      "Better coordination",
      "Real-world strength",
      "Enhanced mobility"
    ],
    recommendations: [
      "Include squats",
      "Practice lunges",
      "Do planks",
      "Try farmer's walks",
      "Work on balance",
      "Include rotation movements",
      "Mimic daily activities",
      "Progress gradually"
    ],
    scientificEvidence: "Functional training reduces fall risk by 23% in older adults",
    frequency: "2-3 times per week"
  }
];

// Expanded Medical Information
export const medicalInfo: MedicalInfo[] = [
  // Original info included, plus many new entries
  {
    id: "info_vitamins_minerals",
    title: "Essential Vitamins and Minerals",
    content: "Vitamins and minerals are micronutrients essential for various bodily functions. While a balanced diet usually provides adequate amounts, some people may need supplements. Key vitamins include A (vision, immune function), C (immune system, collagen), D (bone health, immune function), E (antioxidant), K (blood clotting), and B-complex (energy metabolism, nerve function). Important minerals include calcium (bones, muscle function), iron (oxygen transport), magnesium (300+ enzyme reactions), zinc (immune function, wound healing), and potassium (blood pressure, heart function). Deficiencies can lead to various health issues, while excess supplementation can also be harmful. Always consult healthcare providers before starting supplements.",
    category: "Nutrition",
    subcategory: "Supplements",
    tags: ["vitamins", "minerals", "supplements", "nutrition", "micronutrients"],
    lastUpdated: "2024",
    references: ["National Institutes of Health Office of Dietary Supplements", "Harvard T.H. Chan School of Public Health"]
  },
  
  {
    id: "info_blood_tests_explained",
    title: "Understanding Common Blood Tests",
    content: "Blood tests provide valuable information about your health. Complete Blood Count (CBC) measures red blood cells, white blood cells, and platelets to detect anemia, infection, and other conditions. Basic Metabolic Panel (BMP) checks glucose, electrolytes, and kidney function. Comprehensive Metabolic Panel (CMP) includes BMP plus liver function tests. Lipid Panel measures cholesterol levels (total, LDL, HDL, triglycerides) for heart disease risk. Thyroid Function Tests (TSH, T3, T4) assess thyroid health. Hemoglobin A1C shows average blood sugar over 3 months. Vitamin D levels check for deficiency. C-Reactive Protein (CRP) indicates inflammation. Understanding these results helps you and your healthcare provider make informed decisions about your health.",
    category: "Medical Education",
    subcategory: "Diagnostic Tests",
    tags: ["blood tests", "lab results", "diagnostics", "health screening"],
    lastUpdated: "2024",
    references: ["American Association for Clinical Chemistry", "Mayo Clinic"]
  },
  
  {
    id: "info_antibiotic_resistance",
    title: "Antibiotic Resistance: A Growing Threat",
    content: "Antibiotic resistance occurs when bacteria evolve to survive antibiotic treatment, making infections harder to treat. This global health threat is accelerated by overuse and misuse of antibiotics. Key factors include: taking antibiotics for viral infections (they only work against bacteria), not completing prescribed courses, using leftover antibiotics, and agricultural overuse. Consequences include longer illnesses, more doctor visits, expensive treatments, and increased mortality. Prevention strategies: only take antibiotics when prescribed, complete the full course even if feeling better, never share antibiotics, don't pressure doctors for antibiotics, practice good hygiene, get vaccinated, and handle food safely. Everyone has a role in preserving antibiotic effectiveness for future generations.",
    category: "Public Health",
    subcategory: "Infectious Disease",
    tags: ["antibiotics", "resistance", "public health", "infection control"],
    lastUpdated: "2024",
    references: ["CDC", "WHO"]
  },
  
  {
    id: "info_vaccine_importance",
    title: "Vaccines: How They Work and Why They Matter",
    content: "Vaccines train your immune system to recognize and fight specific pathogens without causing the disease. They contain weakened/inactive parts of organisms (antigens) that trigger an immune response, creating antibodies and memory cells for future protection. Types include: live-attenuated (weakened form), inactivated (killed version), subunit/recombinant (specific pieces), toxoid (inactivated toxins), and mRNA (genetic instructions). Benefits: prevent serious diseases, protect vulnerable populations through herd immunity, reduce healthcare costs, and have eradicated diseases like smallpox. Common vaccines include: MMR (measles, mumps, rubella), DTaP (diphtheria, tetanus, pertussis), influenza (yearly), COVID-19, HPV, and shingles. Side effects are typically mild (soreness, low fever). Serious reactions are extremely rare. Vaccines undergo rigorous testing for safety and efficacy.",
    category: "Preventive Medicine",
    subcategory: "Immunization",
    tags: ["vaccines", "immunization", "prevention", "public health"],
    lastUpdated: "2024",
    references: ["CDC", "WHO", "FDA"]
  },
  
  {
    id: "info_pain_management",
    title: "Understanding Pain and Pain Management Options",
    content: "Pain is the body's warning system, but chronic pain can significantly impact quality of life. Acute pain is sudden and temporary, while chronic pain persists beyond normal healing time (usually 3+ months). Pain management approaches include: Medications (over-the-counter NSAIDs, acetaminophen; prescription opioids, muscle relaxants; topical treatments), Non-pharmacological methods (physical therapy, exercise, massage, acupuncture, TENS units, cognitive behavioral therapy, mindfulness), Interventional procedures (injections, nerve blocks, spinal cord stimulation), and Lifestyle modifications (stress management, sleep hygiene, weight management, nutrition). Multimodal approach often works best. Important: communicate pain levels honestly, keep pain diary, understand that goal may be management not elimination, and be aware of addiction risks with certain medications.",
    category: "Pain Management",
    tags: ["pain", "chronic pain", "pain relief", "pain management"],
    lastUpdated: "2024",
    references: ["American Chronic Pain Association", "NIH"]
  },
  
  {
    id: "info_cancer_screening",
    title: "Cancer Screening Guidelines",
    content: "Early detection through screening can significantly improve cancer outcomes. Key screenings include: Breast Cancer - mammograms starting at 40-50 (earlier with family history), clinical breast exams, self-awareness. Cervical Cancer - Pap tests starting at 21, HPV testing at 30+. Colorectal Cancer - colonoscopy starting at 45, alternatives include FIT test, flexible sigmoidoscopy. Lung Cancer - low-dose CT for heavy smokers 50-80. Prostate Cancer - discuss PSA testing with doctor at 50 (45 for high risk). Skin Cancer - regular skin exams, ABCDE rule for moles. Risk factors affecting screening: family history, genetic mutations, lifestyle factors, previous cancer. Remember: guidelines vary by organization and individual risk. Discuss personal screening schedule with healthcare provider.",
    category: "Preventive Medicine",
    subcategory: "Cancer Prevention",
    tags: ["cancer screening", "prevention", "early detection"],
    lastUpdated: "2024",
    references: ["American Cancer Society", "USPSTF"]
  },
  
  {
    id: "info_sleep_disorders",
    title: "Common Sleep Disorders and Their Management",
    content: "Quality sleep is essential for health, but many suffer from sleep disorders. Insomnia involves difficulty falling/staying asleep; management includes sleep hygiene, CBT-I, and sometimes medications. Sleep Apnea causes breathing interruptions; treatment includes CPAP, oral appliances, weight loss, positional therapy. Restless Leg Syndrome creates uncomfortable leg sensations; managed with iron supplements, medications, lifestyle changes. Narcolepsy causes excessive daytime sleepiness; treated with stimulants, scheduled naps. Circadian Rhythm Disorders involve misaligned sleep-wake cycles; managed with light therapy, melatonin, schedule adjustments. General sleep hygiene: consistent schedule, dark/cool room, limit screens, avoid caffeine/alcohol, regular exercise, comfortable mattress. Seek help if sleep problems persist over 2 weeks or impact daily functioning.",
    category: "Sleep Medicine",
    tags: ["sleep", "sleep disorders", "insomnia", "sleep apnea"],
    lastUpdated: "2024",
    references: ["National Sleep Foundation", "American Academy of Sleep Medicine"]
  },
  
  {
    id: "info_diabetes_management",
    title: "Comprehensive Diabetes Management",
    content: "Effective diabetes management requires a multifaceted approach. Blood Sugar Monitoring: check levels as recommended, understand target ranges, keep logbook, recognize hypo/hyperglycemia symptoms. Medication Management: take as prescribed, understand how each works, store properly, never skip doses. Nutrition: count carbohydrates, choose low glycemic foods, portion control, regular meal timing, limit processed foods. Exercise: 150 minutes/week moderate activity, strength training twice weekly, check blood sugar before/after, carry quick-acting glucose. Foot Care: daily inspection, proper hygiene, well-fitting shoes, prompt wound care. Regular Checkups: A1C every 3-6 months, annual eye exam, dental cleanings, kidney function tests, lipid profile. Sick Day Management: monitor more frequently, stay hydrated, follow sick day plan. Technology: consider continuous glucose monitors, insulin pumps, diabetes apps.",
    category: "Chronic Disease Management",
    subcategory: "Diabetes",
    tags: ["diabetes", "blood sugar", "chronic disease", "diabetes management"],
    lastUpdated: "2024",
    references: ["American Diabetes Association", "CDC Diabetes Prevention Program"]
  },
  
  {
    id: "info_heart_healthy_lifestyle",
    title: "Building a Heart-Healthy Lifestyle",
    content: "Heart disease remains the leading cause of death, but most cases are preventable through lifestyle choices. Diet: emphasize fruits, vegetables, whole grains, lean proteins, healthy fats (olive oil, nuts, fish). Limit saturated fat, trans fat, sodium, added sugars. Exercise: 150 minutes moderate or 75 minutes vigorous aerobic activity weekly, plus strength training. Weight Management: maintain healthy BMI, focus on waist circumference, sustainable approach. Stress Management: identify triggers, practice relaxation techniques, maintain work-life balance, seek support. Sleep: 7-9 hours nightly, treat sleep disorders, consistent schedule. Avoid Tobacco: quit smoking, avoid secondhand smoke, use cessation resources. Limit Alcohol: moderate consumption if any (1 drink/day women, 2 men). Regular Checkups: monitor blood pressure, cholesterol, blood sugar. Know your numbers and family history.",
    category: "Cardiovascular Health",
    tags: ["heart health", "cardiovascular", "prevention", "lifestyle"],
    lastUpdated: "2024",
    references: ["American Heart Association", "National Heart, Lung, and Blood Institute"]
  },
  
  {
    id: "info_womens_health",
    title: "Women's Health Through the Lifespan",
    content: "Women's health needs change throughout life. Reproductive Years: regular gynecological exams, contraception options, preconception counseling, STI prevention, breast self-awareness. Pregnancy: prenatal care, nutrition (folic acid, iron), avoid harmful substances, gestational diabetes screening, postpartum care. Menopause: understand symptoms (hot flashes, mood changes, vaginal dryness), hormone therapy discussion, bone density screening, heart health focus. Throughout Life: annual well-woman visits, age-appropriate cancer screenings, bone health (calcium, vitamin D, weight-bearing exercise), heart disease prevention (leading cause of death in women), mental health awareness, healthy weight maintenance. Special Considerations: autoimmune diseases more common, different heart attack symptoms, osteoporosis risk, breast and ovarian cancer awareness.",
    category: "Women's Health",
    tags: ["women's health", "reproductive health", "menopause", "pregnancy"],
    lastUpdated: "2024",
    references: ["American College of Obstetricians and Gynecologists", "Office on Women's Health"]
  },
  
  {
    id: "info_mens_health",
    title: "Men's Health: Key Focus Areas",
    content: "Men face unique health challenges and are less likely to seek medical care. Prostate Health: discuss screening options with doctor, understand PSA testing pros/cons, recognize symptoms of enlarged prostate. Cardiovascular Health: men develop heart disease earlier than women, monitor blood pressure and cholesterol, recognize atypical symptoms. Testicular Health: monthly self-exams, awareness of testicular cancer (young men), fertility considerations. Mental Health: higher suicide rates, stigma around seeking help, depression may present as anger/irritability. Sexual Health: erectile dysfunction as cardiovascular indicator, testosterone levels, STI prevention. Cancer Prevention: higher rates of lung, colorectal cancers, skin cancer awareness. Preventive Care: annual physical exams, age-appropriate screenings, vaccinations. Lifestyle: maintain healthy weight, limit alcohol, don't smoke, regular exercise, stress management.",
    category: "Men's Health",
    tags: ["men's health", "prostate", "testosterone", "preventive care"],
    lastUpdated: "2024",
    references: ["Men's Health Network", "Urology Care Foundation"]
  },
  
  {
    id: "info_pediatric_milestones",
    title: "Child Development Milestones",
    content: "Understanding developmental milestones helps identify potential concerns early. Physical Development: rolling (4-6 months), sitting (6-8 months), crawling (7-10 months), walking (12-15 months), running/jumping (2-3 years). Language: first words (12 months), two-word phrases (2 years), sentences (3 years), clear speech (4-5 years). Social/Emotional: social smile (2 months), stranger anxiety (6-12 months), parallel play (2 years), cooperative play (3-4 years). Cognitive: object permanence (8 months), symbolic play (18 months), counting (3 years), basic reasoning (4-5 years). Red Flags: no babbling by 12 months, no pointing by 18 months, no two-word phrases by 2 years, loss of skills, poor eye contact, not responding to name. Remember: children develop at different rates, cultural factors influence development, early intervention improves outcomes.",
    category: "Pediatrics",
    subcategory: "Child Development",
    tags: ["pediatrics", "child development", "milestones", "early childhood"],
    lastUpdated: "2024",
    references: ["CDC Developmental Milestones", "American Academy of Pediatrics"]
  },
  
  {
    id: "info_emergency_signs",
    title: "Recognizing Medical Emergencies",
    content: "Knowing when to seek emergency care can save lives. Call 911 for: Chest Pain - especially with shortness of breath, sweating, nausea, pain radiating to arm/jaw. Stroke Signs - F.A.S.T. (Face drooping, Arm weakness, Speech difficulty, Time to call 911). Severe Breathing Problems - inability to speak in sentences, blue lips, severe asthma attack. Severe Bleeding - won't stop with direct pressure, spurting blood. Loss of Consciousness - unresponsive, seizures lasting >5 minutes. Severe Allergic Reaction - swelling of face/throat, difficulty breathing, rapid pulse. Severe Burns - larger than 3 inches, on face/joints/genitals, deep burns. Head Injury - with confusion, vomiting, loss of consciousness. Poisoning - call Poison Control (1-800-222-1222) immediately. Choking - unable to cough/speak. Remember: when in doubt, seek emergency care.",
    category: "Emergency Medicine",
    tags: ["emergency", "when to call 911", "urgent care", "emergency signs"],
    lastUpdated: "2024",
    references: ["American College of Emergency Physicians", "American Red Cross"]
  },
  
  {
    id: "info_nutrition_labels",
    title: "Decoding Nutrition Labels",
    content: "Understanding nutrition labels empowers healthier food choices. Serving Size: compare your portion to listed serving, all numbers based on this amount. Calories: energy provided, 2000 daily average but varies by individual. Nutrients to Limit: saturated fat (<10% daily calories), trans fat (avoid completely), sodium (<2300mg daily), added sugars (<10% daily calories). Nutrients to Increase: dietary fiber (25-35g daily), protein, vitamins D and B12, calcium, iron, potassium. Percent Daily Value (%DV): 5% or less is low, 20% or more is high. Ingredients List: ordered by weight, watch for hidden sugars (multiple names), fewer ingredients often better. Claims: 'light' (50% less fat/calories), 'low-fat' (3g or less), 'organic' (95%+ organic ingredients). Tips: compare similar products, focus on whole foods, don't fear all fats, consider full nutritional profile.",
    category: "Nutrition",
    subcategory: "Food Labels",
    tags: ["nutrition labels", "healthy eating", "food choices", "diet"],
    lastUpdated: "2024",
    references: ["FDA Nutrition Facts Label", "Academy of Nutrition and Dietetics"]
  },
  
  {
    id: "info_exercise_guidelines",
    title: "Physical Activity Guidelines by Age",
    content: "Regular physical activity is crucial for health across all ages. Children (6-17): 60+ minutes daily moderate-to-vigorous activity, include aerobic, muscle-strengthening, bone-strengthening activities 3 days/week. Adults (18-64): 150-300 minutes moderate OR 75-150 minutes vigorous aerobic weekly, muscle-strengthening 2+ days/week, add balance training as aging. Older Adults (65+): same as adults if able, include balance activities, adapt for chronic conditions, some activity better than none. Pregnant/Postpartum: 150 minutes moderate weekly if approved, avoid contact sports, lying on back after first trimester. Chronic Conditions: adapt recommendations, consult healthcare provider, often especially beneficial. Types: aerobic (walking, swimming), strength (weights, resistance bands), flexibility (stretching, yoga), balance (tai chi). Start slowly, progress gradually, find enjoyable activities.",
    category: "Fitness",
    subcategory: "Exercise Guidelines",
    tags: ["exercise", "physical activity", "fitness guidelines", "age-specific exercise"],
    lastUpdated: "2024",
    references: ["Physical Activity Guidelines for Americans", "WHO Physical Activity Recommendations"]
  },
  
  {
    id: "info_substance_abuse",
    title: "Understanding Substance Use Disorders",
    content: "Substance use disorders are treatable medical conditions. Signs: unable to limit use, cravings, neglecting responsibilities, continued use despite problems, tolerance, withdrawal symptoms, social isolation, risky behaviors. Commonly Abused: alcohol, opioids (prescription/heroin), stimulants (cocaine, methamphetamine), cannabis, benzodiazepines. Risk Factors: genetics, mental health disorders, trauma, early use, peer pressure, stress. Treatment Options: detoxification, inpatient/outpatient rehabilitation, medication-assisted treatment, behavioral therapy, support groups (AA, NA), dual diagnosis treatment. Recovery: chronic condition requiring ongoing management, relapse doesn't mean failure, strong support system crucial, address underlying issues. Getting Help: talk to healthcare provider, SAMHSA helpline (1-800-662-4357), local treatment centers, employee assistance programs. Remember: addiction is not a moral failing, treatment works, recovery is possible.",
    category: "Mental Health",
    subcategory: "Addiction",
    tags: ["substance abuse", "addiction", "recovery", "mental health"],
    lastUpdated: "2024",
    references: ["SAMHSA", "National Institute on Drug Abuse"]
  },
  
  {
    id: "info_stress_physiology",
    title: "The Science of Stress and Its Health Impact",
    content: "Stress triggers complex physiological responses that can impact health when chronic. Acute Stress Response: fight-or-flight activation, cortisol and adrenaline release, increased heart rate/blood pressure, diverted blood flow, heightened alertness. Chronic Stress Effects: cardiovascular (hypertension, heart disease), immune suppression, digestive issues, sleep disruption, mental health impacts, accelerated aging, weight gain, memory problems. Physical Signs: headaches, muscle tension, fatigue, sleep changes, appetite changes, frequent illness. Emotional Signs: anxiety, irritability, depression, mood swings, feeling overwhelmed. Stress Management: regular exercise, meditation/mindfulness, deep breathing, progressive muscle relaxation, time management, social support, hobbies, professional help when needed. Lifestyle Factors: adequate sleep, balanced nutrition, limit caffeine/alcohol, regular breaks, nature exposure, laughter.",
    category: "Mental Health",
    subcategory: "Stress",
    tags: ["stress", "cortisol", "stress management", "mental health"],
    lastUpdated: "2024",
    references: ["American Psychological Association", "National Institute of Mental Health"]
  },
  
  {
    id: "info_alternative_medicine",
    title: "Understanding Complementary and Alternative Medicine",
    content: "Complementary and alternative medicine (CAM) includes diverse practices outside conventional medicine. Common Types: acupuncture (pain, nausea), chiropractic (back pain, headaches), herbal medicine (varies by herb), massage therapy (pain, stress), meditation (stress, anxiety, pain), yoga (flexibility, stress, chronic conditions), tai chi (balance, falls prevention). Evidence Base: varies widely by practice and condition, some well-studied (acupuncture for pain), others lack rigorous research. Safety Considerations: natural doesn't mean safe, herb-drug interactions possible, verify practitioner credentials, inform all healthcare providers. Integration: best used alongside conventional care, not as replacement for serious conditions, discuss with doctor before starting. Red Flags: claims to cure everything, discourages conventional treatment, requires large upfront payment, secret ingredients. Choose practitioners who are licensed, explain treatments clearly, respect your choices.",
    category: "Integrative Medicine",
    tags: ["alternative medicine", "complementary medicine", "integrative health", "CAM"],
    lastUpdated: "2024",
    references: ["National Center for Complementary and Integrative Health", "Mayo Clinic"]
  },
  
  {
    id: "info_genetic_testing",
    title: "Genetic Testing: What You Need to Know",
    content: "Genetic testing examines DNA to identify changes that may affect health. Types: diagnostic (confirms suspected condition), predictive (risk for future disease), carrier (risk of passing conditions), pharmacogenomic (medication response), prenatal (fetal abnormalities), newborn screening. Common Tests: BRCA1/2 (breast/ovarian cancer risk), Lynch syndrome (colorectal cancer), cardiac genetic panels, whole genome sequencing. Benefits: early intervention opportunities, informed family planning, personalized treatment, peace of mind. Limitations: not all conditions have tests, variants of uncertain significance, doesn't guarantee disease development, psychological impact. Considerations: genetic counseling recommended, privacy concerns, insurance implications, family communication, ethical considerations. Process: blood/saliva sample, laboratory analysis, results interpretation with professional. Remember: genetics is one factor among many, lifestyle still crucial, ongoing research expanding options.",
    category: "Genetics",
    tags: ["genetic testing", "DNA testing", "personalized medicine", "genetic counseling"],
    lastUpdated: "2024",
    references: ["National Human Genome Research Institute", "Genetics Home Reference"]
  },
  
  {
    id: "info_telehealth",
    title: "Making the Most of Telehealth Services",
    content: "Telehealth has transformed healthcare delivery, offering convenient access to medical care. Best For: routine follow-ups, medication management, mental health counseling, specialist consultations, chronic disease monitoring, minor acute concerns, health education. Not Suitable For: emergencies, conditions requiring physical examination, procedures, new severe symptoms. Preparation: test technology beforehand, ensure privacy, good lighting, stable internet, list of medications ready, symptoms documented, questions prepared. During Visit: treat like in-person appointment, be honest about symptoms, ask questions, take notes, request visit summary. Technology Tips: use computer over phone when possible, position camera at eye level, minimize background noise, have backup connection method. Privacy: use secure platforms, avoid public WiFi, ensure confidential space. Benefits: convenience, reduced exposure to illness, access to specialists, cost savings. Limitations: technology barriers, no physical exam, insurance coverage varies.",
    category: "Healthcare Delivery",
    tags: ["telehealth", "telemedicine", "virtual care", "digital health"],
    lastUpdated: "2024",
    references: ["American Telemedicine Association", "CDC Telehealth Resource"]
  }
];