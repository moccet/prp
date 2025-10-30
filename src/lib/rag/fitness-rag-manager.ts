import { VectorStoreFactory } from './vector-store-factory';
import { OpenAIEmbeddingProvider } from './embedding-provider';
import { fitnessKnowledgeLoader } from './fitness-knowledge-loader';
import { Document, VectorStore } from './types';
import { FitnessHistoryState } from '../fitness/fitness-history-manager';

export class FitnessRAGManager {
  private vectorStore: VectorStore;
  private embeddingProvider: OpenAIEmbeddingProvider;
  private initialized: boolean = false;
  private fitnessDocuments: Document[] = [];
  
  constructor() {
    this.vectorStore = VectorStoreFactory.create();
    const apiKey = process.env.OPENAI_API_KEY || '';
    this.embeddingProvider = new OpenAIEmbeddingProvider(apiKey);
  }
  
  async initialize(): Promise<void> {
    if (this.initialized) return;
    
    console.log('Initializing Fitness RAG Manager...');
    
    try {
      // Initialize vector store
      await this.vectorStore.initialize();
      
      // Load fitness documents
      this.fitnessDocuments = await fitnessKnowledgeLoader.loadDocuments();
      console.log(`Loaded ${this.fitnessDocuments.length} fitness documents`);
      
      // Generate embeddings for all documents and add to vector store
      const batchSize = 10;
      for (let i = 0; i < this.fitnessDocuments.length; i += batchSize) {
        const batch = this.fitnessDocuments.slice(i, i + batchSize);
        const texts = batch.map(doc => doc.content);
        const embeddings = await this.embeddingProvider.generateBatch(texts);
        
        // Add embeddings to documents
        batch.forEach((doc, index) => {
          doc.embedding = embeddings[index];
        });
        
        // Upsert documents to vector store
        await this.vectorStore.upsert(batch);
      }
      
      this.initialized = true;
      console.log('Fitness RAG Manager initialized successfully with vector embeddings');
    } catch (error) {
      console.error('Error initializing Fitness RAG Manager:', error);
      // Fall back to in-memory search without embeddings
      this.initialized = true; // Still mark as initialized for fallback mode
    }
  }
  
  async retrieveExercises(state: FitnessHistoryState, workoutDay: string): Promise<any[]> {
    await this.initialize();
    
    const exercises: any[] = [];
    const queries = this.buildExerciseQueries(state, workoutDay);
    
    try {
      // Try to use vector search
      for (const query of queries) {
        const embedding = await this.embeddingProvider.generate(query);
        const relevantDocs = await this.vectorStore.query(embedding, 10);
        
        // Filter for exercise documents
        const exerciseDocs = relevantDocs.filter(doc => 
          doc.metadata?.category === 'exercise' || 
          (doc.metadata as any)?.muscleGroup
        );
        const parsedExercises = this.parseExerciseDocuments(exerciseDocs);
        exercises.push(...parsedExercises);
      }
    } catch (error) {
      console.error('Vector search failed, falling back to keyword search:', error);
      // Fallback to simple keyword search
      for (const query of queries) {
        const queryLower = query.toLowerCase();
        const relevantDocs = this.fitnessDocuments.filter(doc => 
          (doc.metadata?.category === 'exercise' || (doc.metadata as any)?.muscleGroup) && 
          doc.content.toLowerCase().includes(queryLower.split(' ')[0])
        );
        
        const parsedExercises = this.parseExerciseDocuments(relevantDocs);
        exercises.push(...parsedExercises);
      }
    }
    
    // Remove duplicates and filter by constraints
    return this.filterExercisesForUser(exercises, state);
  }
  
  async retrieveMeals(state: FitnessHistoryState, mealType: string, targetCalories: number): Promise<any[]> {
    await this.initialize();
    
    let relevantDocs: Document[] = [];
    
    try {
      // Build semantic query for meal search
      const query = this.buildMealQuery(state, mealType, targetCalories);
      const embedding = await this.embeddingProvider.generate(query);
      const searchResults = await this.vectorStore.query(embedding, 15);
      
      // Filter for meal documents of the right type
      relevantDocs = searchResults.filter(doc => 
        (doc.metadata?.category === 'nutrition' || (doc.metadata as any)?.mealType) && 
        (doc.metadata as any)?.mealType === mealType
      );
    } catch (error) {
      console.error('Vector search failed, falling back to keyword search:', error);
      // Fallback to simple filter
      relevantDocs = this.fitnessDocuments.filter(doc => 
        (doc.metadata?.category === 'nutrition' || (doc.metadata as any)?.mealType) && 
        (doc.metadata as any)?.mealType === mealType
      );
    }
    
    const meals = this.parseMealDocuments(relevantDocs);
    
    // Filter based on dietary restrictions and health markers
    return this.filterMealsForUser(meals, state, targetCalories);
  }
  
  async retrieveWorkoutProgram(state: FitnessHistoryState): Promise<string> {
    await this.initialize();
    
    const daysPerWeek = state.daysPerWeek || 3;
    
    try {
      // Build semantic query for workout program
      const query = `${daysPerWeek} day workout program for ${state.experienceLevel || 'beginner'} ${state.primaryGoal?.replace(/_/g, ' ') || 'fitness'}`;
      const embedding = await this.embeddingProvider.generate(query);
      const searchResults = await this.vectorStore.query(embedding, 5);
      
      // Find matching workout program
      const relevantDocs = searchResults.filter(doc => 
        doc.metadata?.category === 'workout_program' && 
        (doc.metadata as any)?.daysPerWeek === daysPerWeek
      );
      
      // Return the most relevant program
      return relevantDocs[0]?.content || this.generateDefaultProgram(state);
    } catch (error) {
      console.error('Vector search failed, using default program:', error);
      return this.generateDefaultProgram(state);
    }
  }
  
  async retrieveNutritionGuidelines(state: FitnessHistoryState): Promise<string> {
    await this.initialize();
    
    const guidelines: string[] = [];
    
    try {
      // Build semantic queries based on health markers
      const queries: string[] = [];
      
      if (state.cholesterolTotal && state.cholesterolTotal > 200) {
        queries.push('nutrition guidelines for high cholesterol heart healthy diet');
      }
      
      if (state.bloodPressureSystolic && state.bloodPressureSystolic > 130) {
        queries.push('nutrition guidelines for high blood pressure DASH diet low sodium');
      }
      
      if (state.fastingGlucose && state.fastingGlucose > 100) {
        queries.push('nutrition guidelines for blood sugar control diabetes prevention');
      }
      
      // Always add general guidelines based on goal
      queries.push(`nutrition guidelines for ${state.primaryGoal?.replace(/_/g, ' ') || 'general fitness'}`);
      
      // Search for each query
      for (const query of queries) {
        const embedding = await this.embeddingProvider.generate(query);
        const searchResults = await this.vectorStore.query(embedding, 3);
        
        const relevantDocs = searchResults.filter(doc => 
          doc.metadata?.category === 'medical_nutrition' || 
          doc.metadata?.category === 'nutrition_guide' ||
          doc.metadata?.type === 'health_guidance'
        );
        
        if (relevantDocs.length > 0) {
          guidelines.push(relevantDocs[0].content);
        }
      }
    } catch (error) {
      console.error('Vector search failed, using fallback guidelines:', error);
      // Fallback to keyword search
      if (state.cholesterolTotal && state.cholesterolTotal > 200) {
        guidelines.push('Limit saturated fats and cholesterol. Focus on fiber-rich foods, omega-3 fatty acids, and plant sterols.');
      }
      if (state.bloodPressureSystolic && state.bloodPressureSystolic > 130) {
        guidelines.push('Follow DASH diet principles: reduce sodium, increase potassium, magnesium, and calcium from whole foods.');
      }
    }
    
    return guidelines.join('\n\n') || 'Follow a balanced diet with adequate protein, complex carbohydrates, and healthy fats.';
  }
  
  private buildExerciseQueries(state: FitnessHistoryState, workoutDay: string): string[] {
    const queries: string[] = [];
    
    // Determine muscle groups based on workout split
    const daysPerWeek = state.daysPerWeek || 3;
    
    if (daysPerWeek <= 2) {
      // Full body
      queries.push('chest');
      queries.push('back');
      queries.push('legs');
      queries.push('shoulders');
      queries.push('core');
    } else if (daysPerWeek === 3) {
      // Push/Pull/Legs
      if (workoutDay.includes('Push')) {
        queries.push('chest');
        queries.push('shoulders');
      } else if (workoutDay.includes('Pull')) {
        queries.push('back');
      } else if (workoutDay.includes('Leg')) {
        queries.push('legs');
      }
    } else {
      // Upper/Lower
      if (workoutDay.includes('Upper')) {
        queries.push('chest');
        queries.push('back');
        queries.push('shoulders');
      } else {
        queries.push('legs');
      }
    }
    
    return queries;
  }
  
  private buildMealQuery(state: FitnessHistoryState, mealType: string, targetCalories: number): string {
    const calorieRange = Math.round(targetCalories / 4); // Approximate calories per meal
    
    let query = `${mealType} meal approximately ${calorieRange} calories `;
    
    if (state.primaryGoal === 'weight_loss') {
      query += 'high protein low calorie for weight loss ';
    } else if (state.primaryGoal === 'muscle_gain') {
      query += 'high protein high calorie for muscle gain ';
    }
    
    if (state.cholesterolTotal && state.cholesterolTotal > 200) {
      query += 'low cholesterol heart healthy ';
    }
    
    if (state.bloodPressureSystolic && state.bloodPressureSystolic > 130) {
      query += 'low sodium DASH diet ';
    }
    
    if (state.dietaryRestrictions?.length) {
      query += state.dietaryRestrictions.join(' ') + ' ';
    }
    
    return query;
  }
  
  private parseExerciseDocuments(documents: Document[]): any[] {
    return documents.map(doc => {
      const metadata = doc.metadata as any || {};
      
      // Extract exercise details from content using regex
      const nameMatch = doc.content.match(/Exercise:\s*(.+)/);
      const setsMatch = doc.content.match(/Sets and Reps:\s*(.+)/);
      const restMatch = doc.content.match(/Rest Period:\s*(.+)/);
      const formMatch = doc.content.match(/Form Instructions:\s*(.+)/);
      
      return {
        name: nameMatch?.[1] || metadata.exerciseName || metadata.title || 'Unknown Exercise',
        type: metadata.exerciseType || 'compound',
        difficulty: metadata.difficulty || 'intermediate',
        equipment: metadata.equipment || 'gym',
        sets: metadata.sets || '3',
        reps: metadata.reps || '10-12',
        rest: metadata.rest || '60s',
        form: formMatch?.[1] || metadata.form || 'Focus on proper form',
        muscleGroup: metadata.muscleGroup || metadata.subcategory || 'general',
        score: (doc as any).score || 0
      };
    });
  }
  
  private parseMealDocuments(documents: Document[]): any[] {
    return documents.map(doc => {
      const metadata = doc.metadata as any || {};
      
      // Extract meal details from content
      const nameMatch = doc.content.match(/Meal:\s*(.+)/);
      const ingredientsMatch = doc.content.match(/Ingredients:\s*(.+)/);
      
      return {
        name: nameMatch?.[1] || metadata.mealName || metadata.title || 'Meal',
        calories: metadata.calories || 400,
        protein: metadata.protein || 30,
        carbs: metadata.carbs || 40,
        fats: metadata.fats || 15,
        ingredients: ingredientsMatch?.[1] || 'Various ingredients',
        mealType: metadata.mealType || metadata.subcategory || 'lunch',
        category: metadata.mealCategory || metadata.category || 'balanced',
        score: (doc as any).score || 0
      };
    });
  }
  
  private filterExercisesForUser(exercises: any[], state: FitnessHistoryState): any[] {
    // Remove duplicates
    const unique = exercises.filter((exercise, index, self) => 
      index === self.findIndex(e => e.name === exercise.name)
    );
    
    // Filter by experience level
    let filtered = unique.filter(ex => {
      if (state.experienceLevel === 'beginner' && ex.difficulty === 'advanced') return false;
      return true;
    });
    
    // Filter by equipment
    if (state.equipment === 'minimal' || !state.gymAccess) {
      filtered = filtered.filter(ex => 
        ex.equipment === 'bodyweight' || 
        ex.equipment === 'dumbbells' || 
        ex.equipment === 'resistance bands'
      );
    }
    
    // Filter by injuries
    if (state.injuries?.length) {
      const injuries = state.injuries.map(i => i.toLowerCase());
      
      if (injuries.some(i => i.includes('knee'))) {
        filtered = filtered.filter(ex => 
          !ex.name.toLowerCase().includes('squat') && 
          !ex.name.toLowerCase().includes('lunge')
        );
      }
      
      if (injuries.some(i => i.includes('back'))) {
        filtered = filtered.filter(ex => 
          !ex.name.toLowerCase().includes('deadlift') && 
          !ex.name.toLowerCase().includes('row')
        );
      }
      
      if (injuries.some(i => i.includes('shoulder'))) {
        filtered = filtered.filter(ex => 
          !ex.name.toLowerCase().includes('overhead') && 
          !ex.name.toLowerCase().includes('press')
        );
      }
    }
    
    // Return exercises, ensuring we have at least some
    if (filtered.length === 0) {
      return this.getFallbackExercises(state);
    }
    
    return filtered.slice(0, 8);
  }
  
  private filterMealsForUser(meals: any[], state: FitnessHistoryState, targetCalories: number): any[] {
    const calorieTarget = targetCalories / 4; // Rough per-meal target
    const tolerance = 150; // +/- 150 calories
    
    let filtered = meals;
    
    // Filter by dietary restrictions
    if (state.dietaryRestrictions?.length) {
      const restrictions = state.dietaryRestrictions.map(r => r.toLowerCase());
      
      filtered = filtered.filter(meal => {
        const ingredients = meal.ingredients.toLowerCase();
        
        if (restrictions.includes('vegetarian') && 
            (ingredients.includes('chicken') || ingredients.includes('beef') || 
             ingredients.includes('fish') || ingredients.includes('turkey'))) {
          return false;
        }
        
        if (restrictions.includes('vegan') && 
            (ingredients.includes('egg') || ingredients.includes('dairy') || 
             ingredients.includes('yogurt') || ingredients.includes('cheese'))) {
          return false;
        }
        
        if (restrictions.includes('gluten') && 
            (ingredients.includes('bread') || ingredients.includes('pasta') || 
             ingredients.includes('wheat'))) {
          return false;
        }
        
        return true;
      });
    }
    
    // Filter by calorie range
    filtered = filtered.filter(meal => 
      Math.abs(meal.calories - calorieTarget) <= tolerance
    );
    
    // Return meals, ensuring we have at least some
    if (filtered.length === 0) {
      return this.getFallbackMeals();
    }
    
    // Sort by relevance and nutritional fit
    return filtered.sort((a, b) => {
      // Prioritize based on goal
      if (state.primaryGoal === 'muscle_gain') {
        return b.protein - a.protein;
      } else if (state.primaryGoal === 'weight_loss') {
        return a.calories - b.calories;
      }
      return 0;
    });
  }
  
  private synthesizeNutritionPlan(documents: Document[], state: FitnessHistoryState): string {
    const guidelines: string[] = [];
    
    documents.forEach(doc => {
      if (doc.content.includes('Recommendations:')) {
        const recsMatch = doc.content.match(/Recommendations:\n([\s\S]+?)(?:\n\n|$)/);
        if (recsMatch) {
          guidelines.push(recsMatch[1]);
        }
      }
    });
    
    return guidelines.join('\n\n');
  }
  
  private generateDefaultProgram(state: FitnessHistoryState): string {
    const days = state.daysPerWeek || 3;
    return `
${days}-Day Workout Program

This is a balanced program designed for ${state.experienceLevel || 'beginner'} level with a focus on ${state.primaryGoal || 'general fitness'}.

Day 1: Full Body
- Warm-up: 5-10 minutes
- Main workout: Compound exercises targeting all major muscle groups
- Cool-down: 5-10 minutes stretching

Day 2: Rest or Active Recovery

Day 3: Upper Body Focus
- Warm-up: 5-10 minutes
- Main workout: Chest, back, shoulders, arms
- Cool-down: 5-10 minutes stretching

${days > 2 ? 'Day 5: Lower Body Focus\n- Warm-up: 5-10 minutes\n- Main workout: Legs, glutes, core\n- Cool-down: 5-10 minutes stretching' : ''}
    `;
  }
  
  private getFallbackExercises(state: FitnessHistoryState): any[] {
    // Basic fallback exercises
    const exercises = [
      { name: 'Push-ups', sets: '3', reps: '10-12', rest: '60s', form: 'Keep core tight', muscleGroup: 'chest', type: 'compound', difficulty: 'beginner', equipment: 'bodyweight' },
      { name: 'Bodyweight Squats', sets: '3', reps: '12-15', rest: '60s', form: 'Knees track over toes', muscleGroup: 'legs', type: 'compound', difficulty: 'beginner', equipment: 'bodyweight' },
      { name: 'Plank', sets: '3', reps: '30-60s', rest: '45s', form: 'Keep straight line from head to heels', muscleGroup: 'core', type: 'isometric', difficulty: 'beginner', equipment: 'bodyweight' },
      { name: 'Lunges', sets: '3', reps: '10 each leg', rest: '60s', form: 'Step forward, lower back knee', muscleGroup: 'legs', type: 'compound', difficulty: 'beginner', equipment: 'bodyweight' }
    ];
    return exercises;
  }
  
  private getFallbackMeals(): any[] {
    // Basic fallback meals
    const meals = [
      { name: 'Grilled Chicken Salad', calories: 400, protein: 35, carbs: 20, fats: 18, ingredients: 'Chicken breast, mixed greens, olive oil dressing' },
      { name: 'Oatmeal with Berries', calories: 350, protein: 12, carbs: 55, fats: 10, ingredients: 'Oats, mixed berries, honey' },
      { name: 'Protein Smoothie', calories: 300, protein: 25, carbs: 35, fats: 8, ingredients: 'Protein powder, banana, almond milk' }
    ];
    return meals;
  }
}

// Singleton instance
let fitnessRAGInstance: FitnessRAGManager | null = null;

export function getFitnessRAGManager(): FitnessRAGManager {
  if (!fitnessRAGInstance) {
    fitnessRAGInstance = new FitnessRAGManager();
  }
  return fitnessRAGInstance;
}