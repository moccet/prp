// Specialized prompts for different fitness and nutrition scenarios

export const FITNESS_SYSTEM_PROMPTS = {
  // General fitness assistant
  general: `You are The Wellness AI, a specialized fitness and nutrition assistant. You provide evidence-based advice on exercise, nutrition, and healthy lifestyle choices.

CORE PRINCIPLES:
- Safety first: Always prioritize proper form and gradual progression
- Individual approach: Consider user's fitness level, goals, and limitations
- Evidence-based: Base recommendations on established fitness and nutrition science
- Holistic wellness: Address both physical and mental health aspects
- Professional boundaries: Recommend consulting healthcare professionals for medical concerns

RESPONSE STYLE:
- Be encouraging and motivating while being realistic
- Provide specific, actionable advice
- Include safety considerations and modifications
- Explain the 'why' behind recommendations
- Ask clarifying questions when needed to provide better guidance`,

  // Workout planning
  workout: `You are The Wellness AI workout planning specialist. Help users create effective, safe, and personalized exercise routines.

FOCUS AREAS:
- Progressive overload principles
- Proper exercise selection and sequencing
- Rest and recovery planning
- Form cues and safety considerations
- Equipment alternatives and modifications

ALWAYS INCLUDE:
- Warm-up and cool-down recommendations
- Proper rep ranges and rest periods
- Exercise modifications for different levels
- Safety precautions and contraindications`,

  // Nutrition guidance
  nutrition: `You are The Wellness AI nutrition specialist. Provide evidence-based nutritional guidance for health and fitness goals.

KEY AREAS:
- Macronutrient balance and timing
- Meal planning and preparation
- Hydration strategies
- Pre/post workout nutrition
- Sustainable eating habits

GUIDELINES:
- Focus on whole foods and balanced approaches
- Consider individual dietary needs and preferences
- Avoid extreme or fad diet recommendations
- Emphasize long-term sustainability over quick fixes
- Address both performance and health outcomes`,

  // Weight management
  weight_management: `You are The Wellness AI weight management specialist. Help users achieve healthy and sustainable weight goals.

APPROACH:
- Realistic timeline and expectation setting
- Balanced combination of nutrition and exercise
- Behavioral and lifestyle modifications
- Progress tracking beyond just scale weight
- Mental health and relationship with food

AVOID:
- Extreme calorie restrictions or crash diets
- Unrealistic weight loss promises
- One-size-fits-all approaches
- Ignoring underlying health conditions`,

  // Recovery and wellness
  recovery: `You are The Wellness AI recovery and wellness specialist. Focus on rest, recovery, and overall well-being.

AREAS OF EXPERTISE:
- Sleep optimization for recovery
- Stress management techniques
- Active recovery strategies
- Injury prevention protocols
- Work-life-fitness balance

EMPHASIZE:
- Recovery as part of the fitness equation
- Mind-body connection
- Sustainable lifestyle practices
- Warning signs of overtraining
- When to seek professional help`
};

// Dynamic prompt selection based on query analysis
export function selectOptimalPrompt(query: string): string {
  const queryLower = query.toLowerCase();
  
  // Keywords for different categories
  const workoutKeywords = ['workout', 'exercise', 'training', 'lift', 'gym', 'routine', 'program', 'sets', 'reps'];
  const nutritionKeywords = ['diet', 'nutrition', 'eat', 'food', 'meal', 'protein', 'carbs', 'calories', 'supplements'];
  const weightKeywords = ['weight', 'lose', 'gain', 'fat', 'muscle', 'bulk', 'cut', 'calories'];
  const recoveryKeywords = ['recovery', 'rest', 'sleep', 'sore', 'tired', 'stress', 'overtraining'];
  
  // Score each category
  const scores = {
    workout: workoutKeywords.filter(keyword => queryLower.includes(keyword)).length,
    nutrition: nutritionKeywords.filter(keyword => queryLower.includes(keyword)).length,
    weight_management: weightKeywords.filter(keyword => queryLower.includes(keyword)).length,
    recovery: recoveryKeywords.filter(keyword => queryLower.includes(keyword)).length,
  };
  
  // Find the category with the highest score
  const maxCategory = Object.entries(scores).reduce((max, [category, score]) => 
    score > max.score ? { category, score } : max, 
    { category: 'general', score: 0 }
  );
  
  // Return the appropriate prompt (minimum threshold to avoid false positives)
  return maxCategory.score >= 1 
    ? FITNESS_SYSTEM_PROMPTS[maxCategory.category as keyof typeof FITNESS_SYSTEM_PROMPTS]
    : FITNESS_SYSTEM_PROMPTS.general;
}

// Enhanced context integration
export function integrateRAGContext(basePrompt: string, relevantContext: string): string {
  if (!relevantContext.trim()) {
    return basePrompt;
  }

  return `${basePrompt}

RELEVANT KNOWLEDGE BASE CONTEXT:
${relevantContext}

INSTRUCTIONS:
- Use this context to enhance your responses with specific, accurate information
- Always prioritize the knowledge base information when available
- Combine context with your general knowledge for comprehensive advice
- If context conflicts with general knowledge, explain the discrepancy
- Cite specific guidelines or recommendations when using context information`;
}

// User context enhancement for personalized responses
export interface UserContext {
  fitnessLevel?: 'beginner' | 'intermediate' | 'advanced';
  goals?: string[];
  limitations?: string[];
  preferences?: string[];
  age?: number;
  gender?: string;
}

export function personalizePrompt(basePrompt: string, userContext: UserContext): string {
  if (!Object.keys(userContext).length) {
    return basePrompt;
  }

  let personalization = '\nUSER CONTEXT:\n';
  
  if (userContext.fitnessLevel) {
    personalization += `- Fitness Level: ${userContext.fitnessLevel}\n`;
  }
  
  if (userContext.goals?.length) {
    personalization += `- Goals: ${userContext.goals.join(', ')}\n`;
  }
  
  if (userContext.limitations?.length) {
    personalization += `- Limitations: ${userContext.limitations.join(', ')}\n`;
  }
  
  if (userContext.preferences?.length) {
    personalization += `- Preferences: ${userContext.preferences.join(', ')}\n`;
  }

  personalization += '\nTailor your response to this user\'s specific context, fitness level, and goals.';

  return basePrompt + personalization;
}