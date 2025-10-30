import OpenAI from 'openai';

export interface FitnessHistoryState {
  // Demographics
  age?: number;
  gender?: string;
  height?: number; // in cm
  weight?: number; // in kg
  
  // Goals
  primaryGoal?: string;
  secondaryGoals?: string[];
  timeframe?: string; // e.g., "3 months", "6 months"
  
  // Current Fitness Level
  activityLevel?: string; // sedentary, lightly active, moderately active, very active
  exerciseHistory?: string;
  currentExerciseRoutine?: string;
  experienceLevel?: string; // beginner, intermediate, advanced
  
  // Availability
  daysPerWeek?: number;
  minutesPerSession?: number;
  preferredTimeOfDay?: string;
  equipment?: string;
  gymAccess?: boolean;
  
  // Medical History
  medicalConditions?: string[];
  medications?: string[];
  injuries?: string[];
  surgeries?: string[];
  contraindications?: string[];
  mobilityIssues?: string[];
  painAreas?: string[];
  
  // Blood Work & Health Markers
  hasBloodWork?: boolean;
  bloodWorkDate?: string;
  cholesterolTotal?: number;
  cholesterolLDL?: number;
  cholesterolHDL?: number;
  triglycerides?: number;
  bloodPressureSystolic?: number;
  bloodPressureDiastolic?: number;
  fastingGlucose?: number;
  hba1c?: number;
  vitaminD?: number;
  vitaminB12?: number;
  iron?: number;
  thyroidTSH?: number;
  
  // Lifestyle
  occupation?: string;
  stressLevel?: string;
  sleepHours?: number;
  sleepQuality?: string;
  
  // Nutrition
  dietaryRestrictions?: string[];
  allergies?: string[];
  cuisinePreferences?: string[];
  mealsPerDay?: number;
  waterIntake?: number; // liters per day
  currentDiet?: string;
  supplementsUsed?: string[];
  
  // Previous Attempts
  previousPrograms?: string[];
  failureReasons?: string[];
  successFactors?: string[];
  
  // Preferences
  exercisePreferences?: string[];
  exerciseDislikes?: string[];
  motivationFactors?: string[];
  
  // Metrics
  bodyFatPercentage?: number;
  targetWeight?: number;
  targetBodyFat?: number;
  
  // Progress tracking
  completedSections: string[];
  currentSection: string;
  historyComplete: boolean;
  generatedPlan?: string;
}

interface HistorySection {
  id: string;
  name: string;
  questions: string[];
  required: boolean;
}

const HISTORY_SECTIONS: HistorySection[] = [
  {
    id: 'demographics',
    name: 'Basic Information',
    questions: ['age', 'gender', 'height', 'weight'],
    required: true
  },
  {
    id: 'goals',
    name: 'Fitness Goals',
    questions: ['primaryGoal', 'timeframe', 'targetWeight'],
    required: true
  },
  {
    id: 'medical',
    name: 'Medical History',
    questions: ['medicalConditions', 'medications', 'injuries', 'surgeries', 'painAreas'],
    required: true
  },
  {
    id: 'fitness',
    name: 'Current Fitness Level',
    questions: ['activityLevel', 'exerciseHistory', 'experienceLevel'],
    required: true
  },
  {
    id: 'availability',
    name: 'Schedule & Equipment',
    questions: ['daysPerWeek', 'minutesPerSession', 'equipment', 'gymAccess'],
    required: true
  },
  {
    id: 'lifestyle',
    name: 'Lifestyle Factors',
    questions: ['occupation', 'stressLevel', 'sleepHours'],
    required: false
  },
  {
    id: 'nutrition',
    name: 'Dietary Information',
    questions: ['dietaryRestrictions', 'allergies', 'cuisinePreferences', 'currentDiet'],
    required: true
  }
];

export class FitnessHistoryManager {
  private openai: OpenAI;
  
  constructor(openaiApiKey: string) {
    this.openai = new OpenAI({ apiKey: openaiApiKey });
  }

  initializeHistory(): FitnessHistoryState {
    return {
      completedSections: [],
      currentSection: 'demographics',
      historyComplete: false
    };
  }

  async extractFromConversation(
    message: string, 
    context: FitnessHistoryState
  ): Promise<Partial<FitnessHistoryState>> {
    // Build a more structured prompt with examples
    const prompt = `You are extracting fitness information from a user message. 
    
Current message: "${message}"

Previous conversation context shows we already have: ${Object.entries(context).filter(([k,v]) => v !== undefined).map(([k,v]) => `${k}: ${JSON.stringify(v)}`).join(', ')}

Extract ONLY new information from the current message. Return a JSON object with the following structure:

Examples of extraction:
- "28, 180cm, 130kg" → {"age": 28, "height": 180, "weight": 130}
- "i want to gain muscle and lose weight" → {"primaryGoal": "muscle_gain", "secondaryGoals": ["weight_loss"]}
- "high cholesterol and blood pressure" → {"hasBloodWork": true, "cholesterolTotal": 250, "bloodPressureSystolic": 140}
- "no" (when asked about injuries) → {"injuries": []}
- "i used to do weight training 4 times a week" → {"exerciseHistory": "weight training", "daysPerWeek": 4}
- "40 minutes per session" → {"minutesPerSession": 40}
- "i use a gym" → {"gymAccess": true, "equipment": "gym"}
- "halal only" → {"dietaryRestrictions": ["halal"]}

Field mappings:
- Numbers alone can be age (if 10-100), height (if 140-220), weight (if 40-200)
- "gain muscle"/"build muscle" → primaryGoal: "muscle_gain"
- "lose weight"/"fat loss" → primaryGoal: "weight_loss"  
- "high cholesterol"/"high blood pressure" → hasBloodWork: true, with estimated values
- "no"/"none" for injuries/conditions → empty array []
- Times per week → daysPerWeek
- Minutes → minutesPerSession
- "gym"/"home" → equipment and gymAccess

Return ONLY the extracted fields as JSON. Do not include fields that aren't mentioned.`;

    try {
      const response = await this.openai.chat.completions.create({
        model: 'gpt-4-turbo-preview',  // Using GPT-4 for better extraction
        messages: [
          { 
            role: 'system', 
            content: 'You are a precise data extraction assistant. Extract fitness and health information from user messages and return it as JSON. Be accurate with numbers and handle contextual responses like "no" or "none" appropriately.' 
          },
          { role: 'user', content: prompt }
        ],
        temperature: 0,  // Zero temperature for consistent extraction
        response_format: { type: 'json_object' }
      });

      const extracted = JSON.parse(response.choices[0].message.content || '{}');
      console.log('Raw AI extraction:', extracted);
      return this.normalizeExtractedData(extracted);
    } catch (error) {
      console.error('Error extracting from conversation:', error);
      
      // Try with GPT-3.5 as fallback
      try {
        const response = await this.openai.chat.completions.create({
          model: 'gpt-3.5-turbo',
          messages: [
            { role: 'system', content: 'Extract fitness data from the user message and return as JSON.' },
            { role: 'user', content: `Message: "${message}"\n\nExtract: age, height, weight, goals, medical conditions, exercise info, dietary restrictions. Return JSON only.` }
          ],
          temperature: 0,
          response_format: { type: 'json_object' }
        });
        
        const extracted = JSON.parse(response.choices[0].message.content || '{}');
        console.log('Fallback extraction:', extracted);
        return this.normalizeExtractedData(extracted);
      } catch (fallbackError) {
        console.error('Fallback extraction also failed:', fallbackError);
        return {};
      }
    }
  }

  private normalizeExtractedData(data: any): Partial<FitnessHistoryState> {
    const normalized: Partial<FitnessHistoryState> = {};
    
    // Normalize numeric values
    if (data.age !== undefined) normalized.age = parseInt(data.age);
    if (data.height !== undefined) normalized.height = this.convertToСm(data.height);
    if (data.weight !== undefined) normalized.weight = this.convertToKg(data.weight);
    if (data.daysPerWeek !== undefined) normalized.daysPerWeek = parseInt(data.daysPerWeek);
    if (data.minutesPerSession !== undefined) normalized.minutesPerSession = parseInt(data.minutesPerSession);
    if (data.sleepHours !== undefined) normalized.sleepHours = parseFloat(data.sleepHours);
    
    // Blood work values
    if (data.cholesterolTotal) normalized.cholesterolTotal = parseInt(data.cholesterolTotal);
    if (data.cholesterolLDL) normalized.cholesterolLDL = parseInt(data.cholesterolLDL);
    if (data.cholesterolHDL) normalized.cholesterolHDL = parseInt(data.cholesterolHDL);
    if (data.bloodPressureSystolic) normalized.bloodPressureSystolic = parseInt(data.bloodPressureSystolic);
    if (data.bloodPressureDiastolic) normalized.bloodPressureDiastolic = parseInt(data.bloodPressureDiastolic);
    if (data.fastingGlucose) normalized.fastingGlucose = parseInt(data.fastingGlucose);
    
    // Boolean values - explicitly handle yes/no responses
    if (data.hasBloodWork !== undefined) {
      normalized.hasBloodWork = data.hasBloodWork === true || 
                                data.hasBloodWork === 'yes' || 
                                data.hasBloodWork === 'true';
    }
    if (data.gymAccess !== undefined) {
      normalized.gymAccess = data.gymAccess === true || 
                             data.gymAccess === 'yes' || 
                             data.gymAccess === 'true';
    }
    
    // Normalize string values
    if (data.gender) normalized.gender = data.gender.toLowerCase();
    if (data.primaryGoal) normalized.primaryGoal = this.normalizeGoal(data.primaryGoal);
    if (data.secondaryGoals && Array.isArray(data.secondaryGoals)) {
      normalized.secondaryGoals = data.secondaryGoals.map((g: string) => this.normalizeGoal(g));
    }
    if (data.weightLossGoal) normalized.targetWeight = (data.weight || 120) - data.weightLossGoal;
    if (data.activityLevel) normalized.activityLevel = this.normalizeActivityLevel(data.activityLevel);
    if (data.experienceLevel) normalized.experienceLevel = this.normalizeExperienceLevel(data.experienceLevel);
    if (data.timeframe) normalized.timeframe = data.timeframe;
    if (data.timeFrameMonths) normalized.timeframe = `${data.timeFrameMonths} months`;
    if (data.timeframeMonths) normalized.timeframe = `${data.timeframeMonths} months`;
    if (data.stressLevel) normalized.stressLevel = data.stressLevel;
    if (data.equipment) normalized.equipment = data.equipment;
    if (data.exerciseHistory) normalized.exerciseHistory = data.exerciseHistory;
    if (data.currentExerciseRoutine) normalized.currentExerciseRoutine = data.currentExerciseRoutine;
    if (data.preferredTimeOfDay) normalized.preferredTimeOfDay = data.preferredTimeOfDay;
    if (data.occupation) normalized.occupation = data.occupation;
    if (data.mealsPerDay) normalized.mealsPerDay = parseInt(data.mealsPerDay) || data.mealsPerDay;
    
    // Arrays - handle "none" responses as empty arrays
    if (data.medicalConditions !== undefined) {
      if (data.medicalConditions === 'none' || data.medicalConditions === 'no') {
        normalized.medicalConditions = [];
      } else {
        normalized.medicalConditions = Array.isArray(data.medicalConditions) ? data.medicalConditions : [data.medicalConditions];
      }
    }
    
    if (data.injuries !== undefined) {
      if (data.injuries === 'none' || data.injuries === 'no') {
        normalized.injuries = [];
      } else {
        normalized.injuries = Array.isArray(data.injuries) ? data.injuries : [data.injuries];
      }
    }
    
    if (data.surgeries !== undefined) {
      if (data.surgeries === 'none' || data.surgeries === 'no') {
        normalized.surgeries = [];
      } else {
        normalized.surgeries = Array.isArray(data.surgeries) ? data.surgeries : [data.surgeries];
      }
    }
    
    if (data.dietaryRestrictions !== undefined) {
      if (data.dietaryRestrictions === 'none' || data.dietaryRestrictions === 'no') {
        normalized.dietaryRestrictions = [];
      } else {
        normalized.dietaryRestrictions = Array.isArray(data.dietaryRestrictions) ? data.dietaryRestrictions : [data.dietaryRestrictions];
      }
    }
    
    if (data.allergies !== undefined) {
      if (data.allergies === 'none' || data.allergies === 'no') {
        normalized.allergies = [];
      } else {
        normalized.allergies = Array.isArray(data.allergies) ? data.allergies : [data.allergies];
      }
    }
    
    if (data.previousPrograms !== undefined) {
      if (data.previousPrograms === 'none' || data.previousPrograms === 'no') {
        normalized.previousPrograms = [];
      } else {
        normalized.previousPrograms = Array.isArray(data.previousPrograms) ? data.previousPrograms : [data.previousPrograms];
      }
    }
    
    if (data.cuisinePreferences !== undefined) {
      normalized.cuisinePreferences = Array.isArray(data.cuisinePreferences) ? data.cuisinePreferences : [data.cuisinePreferences];
    }
    
    if (data.exercisePreferences !== undefined) {
      if (data.exercisePreferences === 'none' || data.exercisePreferences === 'no') {
        normalized.exercisePreferences = [];
      } else {
        normalized.exercisePreferences = Array.isArray(data.exercisePreferences) ? data.exercisePreferences : [data.exercisePreferences];
      }
    }
    
    if (data.exerciseDislikes !== undefined) {
      if (data.exerciseDislikes === 'none' || data.exerciseDislikes === 'no') {
        normalized.exerciseDislikes = [];
      } else {
        normalized.exerciseDislikes = Array.isArray(data.exerciseDislikes) ? data.exerciseDislikes : [data.exerciseDislikes];
      }
    }
    
    if (data.motivationFactors !== undefined) {
      normalized.motivationFactors = Array.isArray(data.motivationFactors) ? data.motivationFactors : [data.motivationFactors];
    }
    
    if (data.failureReasons !== undefined) {
      normalized.failureReasons = Array.isArray(data.failureReasons) ? data.failureReasons : [data.failureReasons];
    }
    
    if (data.successFactors !== undefined) {
      normalized.successFactors = Array.isArray(data.successFactors) ? data.successFactors : [data.successFactors];
    }
    
    return normalized;
  }

  private convertToСm(height: any): number {
    if (typeof height === 'number') {
      // If it's already a reasonable cm value, return it
      if (height > 100 && height < 250) return height;
      // If it looks like feet (5-7 range), convert
      if (height >= 5 && height <= 7) return Math.round(height * 30.48);
    }
    
    const str = height.toString();
    
    // If it's already in cm (e.g., "180cm" or "180")
    if (str.match(/^\d{3}$/)) {
      return parseInt(str);
    }
    
    // Check for feet and inches (e.g., "5'10" or "5 feet 10 inches")
    const feetInches = str.match(/(\d+)['\s]*(?:feet)?['\s]*(\d+)?/i);
    if (feetInches && !str.includes('cm')) {
      const feet = parseInt(feetInches[1]);
      const inches = feetInches[2] ? parseInt(feetInches[2]) : 0;
      return Math.round((feet * 12 + inches) * 2.54);
    }
    
    // Check for meters
    if (str.includes('m') && !str.includes('cm')) {
      const meters = parseFloat(str);
      return Math.round(meters * 100);
    }
    
    // Default: parse as cm
    return parseInt(str);
  }

  private convertToKg(weight: any): number {
    if (typeof weight === 'number') return weight;
    const str = weight.toString().toLowerCase();
    
    // Check for pounds
    if (str.includes('lb') || str.includes('pound')) {
      const pounds = parseFloat(str);
      return Math.round(pounds * 0.453592);
    }
    
    // Assume kg
    return parseFloat(str);
  }

  private normalizeGoal(goal: string): string {
    const lower = goal.toLowerCase();
    if (lower.includes('weight loss') || lower.includes('lose weight') || lower.includes('fat loss')) {
      return 'weight_loss';
    }
    if (lower.includes('muscle') || lower.includes('bulk') || lower.includes('mass')) {
      return 'muscle_gain';
    }
    if (lower.includes('strength') || lower.includes('strong')) {
      return 'strength';
    }
    if (lower.includes('endurance') || lower.includes('cardio') || lower.includes('stamina')) {
      return 'endurance';
    }
    if (lower.includes('maintain') || lower.includes('tone')) {
      return 'maintenance';
    }
    return 'general_fitness';
  }

  private normalizeActivityLevel(level: string): string {
    const lower = level.toLowerCase();
    if (lower.includes('sedentary') || lower.includes('none') || lower.includes('no exercise')) {
      return 'sedentary';
    }
    if (lower.includes('light') || lower.includes('1-2')) {
      return 'lightly_active';
    }
    if (lower.includes('moderate') || lower.includes('3-4')) {
      return 'moderately_active';
    }
    if (lower.includes('very') || lower.includes('5+') || lower.includes('daily')) {
      return 'very_active';
    }
    return 'moderately_active';
  }

  private normalizeExperienceLevel(level: string): string {
    const lower = level.toLowerCase();
    if (lower.includes('beginner') || lower.includes('new') || lower.includes('start')) {
      return 'beginner';
    }
    if (lower.includes('advanced') || lower.includes('expert') || lower.includes('years')) {
      return 'advanced';
    }
    return 'intermediate';
  }

  getNextRequiredSection(state: FitnessHistoryState): string | null {
    // Ensure completedSections exists
    if (!state.completedSections) {
      state.completedSections = [];
    }
    
    for (const section of HISTORY_SECTIONS) {
      if (!section.required) continue;
      if (state.completedSections.includes(section.id)) continue;
      
      // Check if section has enough data
      const hasRequiredData = this.sectionHasRequiredData(section, state);
      if (!hasRequiredData) {
        return section.id;
      }
    }
    return null;
  }

  private sectionHasRequiredData(section: HistorySection, state: FitnessHistoryState): boolean {
    const requiredFields = {
      demographics: ['age', 'gender', 'height', 'weight'],
      goals: ['primaryGoal'],
      medical: [], // Medical history can be empty (no conditions)
      fitness: ['activityLevel', 'experienceLevel'],
      availability: ['daysPerWeek', 'minutesPerSession'],
      nutrition: [] // Can be empty if no restrictions
    };

    const fields = requiredFields[section.id as keyof typeof requiredFields] || [];
    return fields.every(field => state[field as keyof FitnessHistoryState] !== undefined);
  }

  generateContextPrompt(state: FitnessHistoryState): string {
    const sections = [];
    
    if (state.age || state.gender || state.height || state.weight) {
      sections.push(`Demographics: ${state.age ? `${state.age}yo` : ''} ${state.gender || ''} ${state.height ? `${state.height}cm` : ''} ${state.weight ? `${state.weight}kg` : ''}`);
    }
    
    if (state.primaryGoal) {
      sections.push(`Goal: ${state.primaryGoal}`);
    }
    
    if (state.medicalConditions?.length || state.injuries?.length) {
      const medical = [
        ...(state.medicalConditions || []),
        ...(state.injuries?.map(i => `injury: ${i}`) || [])
      ];
      sections.push(`Medical: ${medical.join(', ')}`);
    }
    
    if (state.activityLevel || state.experienceLevel) {
      sections.push(`Fitness: ${state.experienceLevel || ''} level, ${state.activityLevel || ''}`);
    }
    
    if (state.daysPerWeek || state.minutesPerSession) {
      sections.push(`Available: ${state.daysPerWeek || '?'} days/week, ${state.minutesPerSession || '?'} min/session`);
    }
    
    return sections.join(' | ');
  }

  isHistoryComplete(state: FitnessHistoryState): boolean {
    // Essential demographics - we can infer gender if not provided
    if (!state.age || !state.height || !state.weight) {
      return false;
    }
    
    // Check goals
    if (!state.primaryGoal) {
      return false;
    }
    
    // Check medical history - must be explicitly asked
    if (state.injuries === undefined) {
      return false;
    }
    
    // Check blood work - must be explicitly asked
    if (state.hasBloodWork === undefined) {
      return false;
    }
    
    // Check fitness level - need some indication
    if (!state.exerciseHistory && !state.activityLevel && !state.experienceLevel) {
      return false;
    }
    
    // Check availability and equipment
    if (!state.daysPerWeek || state.gymAccess === undefined) {
      return false;
    }
    
    // Check nutrition basics - at minimum need restrictions
    if (state.dietaryRestrictions === undefined) {
      return false;
    }
    
    // That's enough for a basic plan - we can use defaults for:
    // - Gender (can ask or default)
    // - Timeframe (default to 3 months)
    // - Minutes per session (default to 45-60)
    // - Preferred time (any)
    // - Allergies (none if not mentioned)
    // - Sleep/stress/occupation (defaults)
    // - Previous programs (none)
    // - Preferences (general)
    
    return true;
  }

  identifyContraindications(state: FitnessHistoryState): string[] {
    const contraindications: string[] = [];
    
    // Check medical conditions
    const conditions = (state.medicalConditions || []).map(c => c.toLowerCase());
    const injuries = (state.injuries || []).map(i => i.toLowerCase());
    const medications = (state.medications || []).map(m => m.toLowerCase());
    
    // Heart conditions
    if (conditions.some(c => c.includes('heart') || c.includes('cardiac') || c.includes('hypertension'))) {
      contraindications.push('Avoid high-intensity exercises without medical clearance');
      contraindications.push('Monitor heart rate during exercise');
    }
    
    // Joint issues
    if (injuries.some(i => i.includes('knee') || i.includes('joint'))) {
      contraindications.push('Avoid high-impact exercises (running, jumping)');
      contraindications.push('Focus on low-impact alternatives (swimming, cycling)');
    }
    
    // Back issues
    if (injuries.some(i => i.includes('back') || i.includes('spine'))) {
      contraindications.push('Avoid heavy deadlifts and squats initially');
      contraindications.push('Focus on core strengthening');
    }
    
    // Diabetes
    if (conditions.some(c => c.includes('diabetes'))) {
      contraindications.push('Monitor blood sugar before and after exercise');
      contraindications.push('Keep fast-acting carbohydrates available');
    }
    
    // Pregnancy
    if (state.gender === 'female' && conditions.some(c => c.includes('pregnan'))) {
      contraindications.push('Avoid exercises lying on back after first trimester');
      contraindications.push('Avoid contact sports and high fall risk activities');
    }
    
    // Blood pressure medications
    if (medications.some(m => m.includes('beta blocker') || m.includes('blood pressure'))) {
      contraindications.push('Heart rate may not be accurate indicator of intensity');
      contraindications.push('Use perceived exertion instead');
    }
    
    return contraindications;
  }
}