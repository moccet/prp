import { FitnessHistoryState } from './fitness-history-manager';
import { 
  selectExercisesForPlan, 
  selectMealsForPlan, 
  getHealthRecommendations,
  formatWorkoutPlan,
  formatMealPlan
} from './workout-meal-selector';
import { EXERCISE_DATABASE } from './fitness-knowledge-base';

export interface FitnessPlanProfile {
  age: number;
  gender?: string;
  height: number;
  weight: number;
  goal: string;
  experience?: string;
  daysPerWeek: number;
  equipment: string;
  healthConditions?: string[];
  dietaryRestrictions?: string[];
}

export interface MacronutrientTargets {
  protein: number;
  carbs: number;
  fats: number;
  calories: number;
}

export interface WorkoutDay {
  type: string;
  warmup: string;
  exercises: Array<{
    name: string;
    sets: string;
    reps: string;
    rest: string;
    form: string;
  }>;
  cooldown: string;
}

export interface MealPlanDay {
  breakfast: any;
  lunch: any;
  dinner: any;
  snacks?: any[];
  totalCalories: number;
  totalProtein: number;
  totalCarbs: number;
  totalFats: number;
}

export interface FitnessPlan {
  profile: FitnessPlanProfile;
  macros: MacronutrientTargets;
  workoutPlan: Record<string, WorkoutDay>;
  mealPlan: Record<string, MealPlanDay>;
  nutritionGuidelines: string[];
  progressStrategy: string[];
  disclaimer: string;
  generatedDate: string;
}

export class FitnessPlanGenerator {
  calculateBMR(weight: number, height: number, age: number, gender: string = 'male'): number {
    if (gender.toLowerCase() === 'female') {
      return Math.round(10 * weight + 6.25 * height - 5 * age - 161);
    }
    return Math.round(10 * weight + 6.25 * height - 5 * age + 5);
  }

  calculateTDEE(bmr: number, activityLevel: string, daysPerWeek: number): number {
    const activityMultipliers: Record<string, number> = {
      sedentary: 1.2,
      lightly_active: 1.375,
      moderately_active: 1.55,
      very_active: 1.725,
      extremely_active: 1.9
    };

    let multiplier = 1.2;
    if (daysPerWeek <= 2) {
      multiplier = 1.375;
    } else if (daysPerWeek <= 4) {
      multiplier = 1.55;
    } else if (daysPerWeek <= 6) {
      multiplier = 1.725;
    } else {
      multiplier = 1.9;
    }

    if (activityLevel && activityMultipliers[activityLevel]) {
      multiplier = activityMultipliers[activityLevel];
    }

    return Math.round(bmr * multiplier);
  }

  calculateCalorieTarget(tdee: number, goal: string): number {
    switch (goal.toLowerCase()) {
      case 'weight_loss':
      case 'fat_loss':
        return Math.round(tdee - 400);
      case 'muscle_gain':
      case 'bulk':
      case 'muscle gain':
        return Math.round(tdee + 300);
      case 'recomp':
      case 'body_recomposition':
        return tdee;
      default:
        return tdee;
    }
  }

  calculateMacros(calories: number, weight: number, goal: string): MacronutrientTargets {
    let proteinRatio = 0.30;
    let carbRatio = 0.45;
    let fatRatio = 0.25;

    switch (goal.toLowerCase()) {
      case 'weight_loss':
      case 'fat_loss':
        proteinRatio = 0.35;
        carbRatio = 0.35;
        fatRatio = 0.30;
        break;
      case 'muscle_gain':
      case 'bulk':
      case 'muscle gain':
        proteinRatio = 0.30;
        carbRatio = 0.45;
        fatRatio = 0.25;
        break;
      case 'endurance':
        proteinRatio = 0.20;
        carbRatio = 0.55;
        fatRatio = 0.25;
        break;
      case 'recomp':
      case 'body_recomposition':
        proteinRatio = 0.35;
        carbRatio = 0.40;
        fatRatio = 0.25;
        break;
    }

    const proteinGrams = Math.round((calories * proteinRatio) / 4);
    const carbGrams = Math.round((calories * carbRatio) / 4);
    const fatGrams = Math.round((calories * fatRatio) / 9);

    const minProtein = Math.round(weight * 1.6);
    const adjustedProtein = Math.max(proteinGrams, minProtein);

    if (adjustedProtein > proteinGrams) {
      const extraProteinCalories = (adjustedProtein - proteinGrams) * 4;
      const adjustedCarbs = Math.round((calories * carbRatio - extraProteinCalories) / 4);
      
      return {
        protein: adjustedProtein,
        carbs: Math.max(adjustedCarbs, 100),
        fats: fatGrams,
        calories
      };
    }

    return {
      protein: proteinGrams,
      carbs: carbGrams,
      fats: fatGrams,
      calories
    };
  }

  generateWorkoutProgram(
    daysPerWeek: number, 
    experience: string = 'beginner',
    goal: string = 'general_fitness',
    equipment: string = 'gym',
    injuries: string[] = []
  ): Record<string, WorkoutDay> {
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    const workoutPlan: Record<string, WorkoutDay> = {};
    
    if (daysPerWeek === 4) {
      workoutPlan['Monday'] = this.createUpperBodyWorkout('A', experience, equipment, injuries);
      workoutPlan['Tuesday'] = this.createLowerBodyWorkout('A', experience, equipment, injuries);
      workoutPlan['Wednesday'] = { type: 'Rest Day', warmup: '', exercises: [], cooldown: 'Light walking, yoga, or complete rest' };
      workoutPlan['Thursday'] = this.createLowerBodyWorkout('B', experience, equipment, injuries);
      workoutPlan['Friday'] = this.createUpperBodyWorkout('A', experience, equipment, injuries);
      workoutPlan['Saturday'] = { type: 'Rest Day', warmup: '', exercises: [], cooldown: 'Light walking, yoga, or complete rest' };
      workoutPlan['Sunday'] = { type: 'Rest Day', warmup: '', exercises: [], cooldown: 'Light walking, yoga, or complete rest' };
    } else if (daysPerWeek === 3) {
      workoutPlan['Monday'] = this.createFullBodyWorkout('A', experience, equipment, injuries);
      workoutPlan['Tuesday'] = { type: 'Rest Day', warmup: '', exercises: [], cooldown: 'Light walking, yoga, or complete rest' };
      workoutPlan['Wednesday'] = this.createFullBodyWorkout('B', experience, equipment, injuries);
      workoutPlan['Thursday'] = { type: 'Rest Day', warmup: '', exercises: [], cooldown: 'Light walking, yoga, or complete rest' };
      workoutPlan['Friday'] = this.createFullBodyWorkout('C', experience, equipment, injuries);
      workoutPlan['Saturday'] = { type: 'Rest Day', warmup: '', exercises: [], cooldown: 'Light walking, yoga, or complete rest' };
      workoutPlan['Sunday'] = { type: 'Rest Day', warmup: '', exercises: [], cooldown: 'Light walking, yoga, or complete rest' };
    } else if (daysPerWeek === 5) {
      workoutPlan['Monday'] = this.createUpperBodyWorkout('Push', experience, equipment, injuries);
      workoutPlan['Tuesday'] = this.createLowerBodyWorkout('A', experience, equipment, injuries);
      workoutPlan['Wednesday'] = this.createUpperBodyWorkout('Pull', experience, equipment, injuries);
      workoutPlan['Thursday'] = { type: 'Rest Day', warmup: '', exercises: [], cooldown: 'Light walking, yoga, or complete rest' };
      workoutPlan['Friday'] = this.createLowerBodyWorkout('B', experience, equipment, injuries);
      workoutPlan['Saturday'] = this.createUpperBodyWorkout('Full', experience, equipment, injuries);
      workoutPlan['Sunday'] = { type: 'Rest Day', warmup: '', exercises: [], cooldown: 'Light walking, yoga, or complete rest' };
    } else {
      for (let i = 0; i < 7; i++) {
        if (i < daysPerWeek) {
          if (i % 2 === 0) {
            workoutPlan[days[i]] = this.createFullBodyWorkout(String.fromCharCode(65 + i), experience, equipment, injuries);
          } else {
            workoutPlan[days[i]] = this.createFullBodyWorkout(String.fromCharCode(65 + i), experience, equipment, injuries);
          }
        } else {
          workoutPlan[days[i]] = { type: 'Rest Day', warmup: '', exercises: [], cooldown: 'Light walking, yoga, or complete rest' };
        }
      }
    }

    return workoutPlan;
  }

  private createUpperBodyWorkout(variant: string, experience: string, equipment: string, injuries: string[]): WorkoutDay {
    const { EXERCISE_DATABASE } = require('./fitness-knowledge-base');
    const exercises = [];
    const hasGym = equipment === 'gym';

    // Filter exercises based on equipment and injuries
    const filterExercises = (bodyPart: string, type?: string) => {
      const availableExercises = EXERCISE_DATABASE[bodyPart] || [];
      return availableExercises.filter((ex: any) => {
        // Check equipment compatibility
        if (!hasGym && (ex.equipment === 'barbell' || ex.equipment === 'cables' || ex.equipment === 'machine')) {
          return false;
        }
        // Check injury contraindications
        if (injuries.some(inj => inj.toLowerCase().includes('shoulder')) && bodyPart === 'shoulders') {
          return false;
        }
        // Check type if specified
        if (type && ex.type !== type) {
          return false;
        }
        // Check experience level
        if (experience === 'beginner' && ex.difficulty === 'advanced') {
          return false;
        }
        return true;
      });
    };

    if (variant === 'A' || variant === 'Push') {
      // Add chest exercises
      const chestExercises = filterExercises('chest', 'compound');
      if (chestExercises.length > 0) {
        exercises.push(chestExercises[0]);
      }
      const chestIsolation = filterExercises('chest', 'isolation');
      if (chestIsolation.length > 0) {
        exercises.push(chestIsolation[0]);
      }
      
      // Add shoulder exercises
      const shoulderExercises = filterExercises('shoulders');
      if (shoulderExercises.length > 0) {
        exercises.push(shoulderExercises[0]);
      }
    }

    if (variant === 'Pull' || variant === 'Full' || variant === 'B') {
      // Add back exercises
      const backCompound = filterExercises('back', 'compound');
      if (backCompound.length > 0) {
        exercises.push(backCompound[0]);
        if (backCompound.length > 1) {
          exercises.push(backCompound[1]);
        }
      }
    }

    // Add core exercise
    const coreExercises = filterExercises('core');
    if (coreExercises.length > 0) {
      exercises.push(coreExercises[Math.floor(Math.random() * coreExercises.length)]);
    }

    return {
      type: `Upper Body ${variant}`,
      warmup: '5-10 minutes light cardio and dynamic stretching',
      exercises: exercises.map(ex => ({
        name: ex.name,
        sets: ex.sets,
        reps: ex.reps,
        rest: ex.rest,
        form: ex.form
      })),
      cooldown: '5-10 minutes static stretching'
    };
  }

  private createLowerBodyWorkout(variant: string, experience: string, equipment: string, injuries: string[]): WorkoutDay {
    const { EXERCISE_DATABASE } = require('./fitness-knowledge-base');
    const exercises = [];
    const hasGym = equipment === 'gym';

    // Filter exercises based on equipment and injuries
    const filterExercises = (bodyPart: string, type?: string) => {
      const availableExercises = EXERCISE_DATABASE[bodyPart] || [];
      return availableExercises.filter((ex: any) => {
        // Check equipment compatibility
        if (!hasGym && (ex.equipment === 'barbell' || ex.equipment === 'machine')) {
          return false;
        }
        // Check injury contraindications
        if (injuries.some(inj => inj.toLowerCase().includes('knee')) && 
            (ex.name.toLowerCase().includes('squat') || ex.name.toLowerCase().includes('lunge'))) {
          return false;
        }
        if (injuries.some(inj => inj.toLowerCase().includes('back')) && 
            ex.name.toLowerCase().includes('deadlift')) {
          return false;
        }
        // Check type if specified
        if (type && ex.type !== type) {
          return false;
        }
        // Check experience level
        if (experience === 'beginner' && ex.difficulty === 'advanced') {
          return false;
        }
        return true;
      });
    };

    // Add leg compound exercises
    const legCompound = filterExercises('legs', 'compound');
    if (legCompound.length > 0) {
      // Add 2-3 compound movements
      exercises.push(legCompound[0]);
      if (legCompound.length > 1 && variant !== 'A') {
        exercises.push(legCompound[1]);
      }
      if (legCompound.length > 2 && hasGym) {
        exercises.push(legCompound[2]);
      }
    }

    // Add leg isolation exercises
    const legIsolation = filterExercises('legs', 'isolation');
    if (legIsolation.length > 0) {
      exercises.push(legIsolation[0]);
    }

    // Add core exercise
    const coreExercises = filterExercises('core');
    if (coreExercises.length > 0) {
      exercises.push(coreExercises[Math.floor(Math.random() * coreExercises.length)]);
    }

    // Add cardio finisher
    const cardioExercises = EXERCISE_DATABASE.cardio || [];
    if (cardioExercises.length > 0 && hasGym) {
      const cardio = cardioExercises[0];
      exercises.push({
        name: cardio.name,
        sets: '1',
        reps: cardio.duration,
        rest: 'N/A',
        form: `${cardio.intensity} intensity`
      });
    }

    return {
      type: `Lower Body ${variant}`,
      warmup: '5-10 minutes light cardio and dynamic stretching',
      exercises: exercises.map(ex => ({
        name: ex.name,
        sets: ex.sets || '3',
        reps: ex.reps || '10-12',
        rest: ex.rest || '60s',
        form: ex.form || ''
      })),
      cooldown: '5-10 minutes static stretching'
    };
  }

  private createFullBodyWorkout(variant: string, experience: string, equipment: string, injuries: string[]): WorkoutDay {
    const { EXERCISE_DATABASE } = require('./fitness-knowledge-base');
    const exercises = [];
    const hasGym = equipment === 'gym';

    // Filter exercises based on equipment and injuries
    const filterExercises = (bodyPart: string, type?: string) => {
      const availableExercises = EXERCISE_DATABASE[bodyPart] || [];
      return availableExercises.filter((ex: any) => {
        // Check equipment compatibility
        if (!hasGym && (ex.equipment === 'barbell' || ex.equipment === 'cables' || ex.equipment === 'machine')) {
          return false;
        }
        // Check injury contraindications
        if (injuries.some(inj => inj.toLowerCase().includes('knee')) && 
            (ex.name.toLowerCase().includes('squat') || ex.name.toLowerCase().includes('lunge'))) {
          return false;
        }
        if (injuries.some(inj => inj.toLowerCase().includes('back')) && 
            ex.name.toLowerCase().includes('deadlift')) {
          return false;
        }
        if (injuries.some(inj => inj.toLowerCase().includes('shoulder')) && 
            ex.name.toLowerCase().includes('press')) {
          return false;
        }
        // Check type if specified
        if (type && ex.type !== type) {
          return false;
        }
        // Check experience level
        if (experience === 'beginner' && ex.difficulty === 'advanced') {
          return false;
        }
        return true;
      });
    };

    // Vary exercises based on variant (A, B, C)
    const variantIndex = variant.charCodeAt(0) - 65; // Convert A=0, B=1, C=2

    // Add one leg exercise
    const legExercises = filterExercises('legs', 'compound');
    if (legExercises.length > 0) {
      exercises.push(legExercises[variantIndex % legExercises.length]);
    }

    // Add one chest exercise
    const chestExercises = filterExercises('chest');
    if (chestExercises.length > 0) {
      exercises.push(chestExercises[variantIndex % chestExercises.length]);
    }

    // Add one back exercise
    const backExercises = filterExercises('back');
    if (backExercises.length > 0) {
      exercises.push(backExercises[(variantIndex + 1) % backExercises.length]);
    }

    // Add one shoulder exercise (alternating)
    if (variantIndex % 2 === 0) {
      const shoulderExercises = filterExercises('shoulders');
      if (shoulderExercises.length > 0) {
        exercises.push(shoulderExercises[0]);
      }
    } else {
      // Add another leg exercise on alternate days
      const legIsolation = filterExercises('legs', 'isolation');
      if (legIsolation.length > 0) {
        exercises.push(legIsolation[0]);
      }
    }

    // Add core exercise
    const coreExercises = filterExercises('core');
    if (coreExercises.length > 0) {
      exercises.push(coreExercises[variantIndex % coreExercises.length]);
    }

    return {
      type: `Full Body ${variant}`,
      warmup: '5-10 minutes light cardio and dynamic stretching',
      exercises: exercises.map(ex => ({
        name: ex.name,
        sets: ex.sets || '3',
        reps: ex.reps || '10-12',
        rest: ex.rest || '60s',
        form: ex.form || ''
      })),
      cooldown: '5-10 minutes static stretching'
    };
  }

  generateSimpleMealPlan(calories: number, macros: MacronutrientTargets, restrictions: string[] = []): Record<string, MealPlanDay> {
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    const mealPlan: Record<string, MealPlanDay> = {};
    
    // Import the actual meal database
    const { MEAL_DATABASE } = require('./fitness-knowledge-base');
    
    // Calculate meal distribution (40% breakfast+lunch, 35% dinner, 25% snacks)
    const breakfastCalories = Math.round(calories * 0.25);
    const lunchCalories = Math.round(calories * 0.30);
    const dinnerCalories = Math.round(calories * 0.35);
    const snackCalories = Math.round(calories * 0.10);
    
    days.forEach((day, dayIndex) => {
      let dayCalories = 0;
      let dayProtein = 0;
      let dayCarbs = 0;
      let dayFats = 0;
      
      // Select breakfast - rotate through available options
      const breakfastOptions = MEAL_DATABASE.breakfast.high_protein;
      const breakfastMeal = breakfastOptions[dayIndex % breakfastOptions.length];
      
      // Select lunch - ensure variety
      const lunchOptions = MEAL_DATABASE.lunch.high_protein;
      const lunchMeal = lunchOptions[(dayIndex + 1) % lunchOptions.length];
      
      // Select dinner - ensure variety
      const dinnerOptions = MEAL_DATABASE.dinner.high_protein;
      const dinnerMeal = dinnerOptions[(dayIndex + 2) % dinnerOptions.length];
      
      // Add snacks based on calorie needs
      const snacks = [];
      let remainingSnackCalories = snackCalories;
      
      if (calories > 2000) {
        // Add protein shake for high calorie diets
        const proteinShake = MEAL_DATABASE.snacks.find((s: any) => s.name === 'Protein Shake');
        if (proteinShake) {
          snacks.push(proteinShake);
          remainingSnackCalories -= proteinShake.calories;
          dayCalories += proteinShake.calories;
          dayProtein += proteinShake.protein;
          dayCarbs += proteinShake.carbs;
          dayFats += proteinShake.fats;
        }
      }
      
      // Add a different snack for variety
      const otherSnack = MEAL_DATABASE.snacks[dayIndex % MEAL_DATABASE.snacks.length];
      if (remainingSnackCalories > 100 && otherSnack) {
        snacks.push(otherSnack);
        dayCalories += otherSnack.calories;
        dayProtein += otherSnack.protein;
        dayCarbs += otherSnack.carbs;
        dayFats += otherSnack.fats;
      }
      
      // Calculate totals
      dayCalories += breakfastMeal.calories + lunchMeal.calories + dinnerMeal.calories;
      dayProtein += breakfastMeal.protein + lunchMeal.protein + dinnerMeal.protein;
      dayCarbs += breakfastMeal.carbs + lunchMeal.carbs + dinnerMeal.carbs;
      dayFats += breakfastMeal.fats + lunchMeal.fats + dinnerMeal.fats;
      
      mealPlan[day] = {
        breakfast: {
          name: breakfastMeal.name,
          description: breakfastMeal.ingredients,
          calories: breakfastMeal.calories,
          protein: breakfastMeal.protein,
          carbs: breakfastMeal.carbs,
          fats: breakfastMeal.fats
        },
        lunch: {
          name: lunchMeal.name,
          description: lunchMeal.ingredients,
          calories: lunchMeal.calories,
          protein: lunchMeal.protein,
          carbs: lunchMeal.carbs,
          fats: lunchMeal.fats
        },
        dinner: {
          name: dinnerMeal.name,
          description: dinnerMeal.ingredients,
          calories: dinnerMeal.calories,
          protein: dinnerMeal.protein,
          carbs: dinnerMeal.carbs,
          fats: dinnerMeal.fats
        },
        snacks: snacks.map(s => ({
          name: s.name,
          description: s.ingredients,
          calories: s.calories,
          protein: s.protein,
          carbs: s.carbs,
          fats: s.fats
        })),
        totalCalories: dayCalories,
        totalProtein: dayProtein,
        totalCarbs: dayCarbs,
        totalFats: dayFats
      };
    });

    return mealPlan;
  }

  getNutritionGuidelines(healthConditions: string[] = []): string[] {
    const guidelines = [];

    const hasHighCholesterol = healthConditions.some(c => 
      c.toLowerCase().includes('cholesterol') || c.toLowerCase().includes('high cholesterol')
    );
    
    const hasHighBloodPressure = healthConditions.some(c => 
      c.toLowerCase().includes('blood pressure') || c.toLowerCase().includes('hypertension')
    );

    if (hasHighCholesterol) {
      guidelines.push('Health Condition: cholesterol (high)');
      guidelines.push('Dietary Considerations:');
      guidelines.push('Avoid: saturated fats, trans fats, high cholesterol foods');
      guidelines.push('Increase: soluble fiber, omega-3, plant sterols');
      guidelines.push('Recommendations:');
      guidelines.push('Limit red meat to 1-2 times per week');
      guidelines.push('Choose lean proteins like fish and poultry');
      guidelines.push('Increase oats, beans, and lentils');
      guidelines.push('Add 2 servings of fatty fish per week');
      guidelines.push('These dietary modifications are essential for managing high cholesterol.');
      guidelines.push('Following these guidelines can help improve health markers over time.');
    }

    if (hasHighBloodPressure) {
      guidelines.push('Health Condition: blood_pressure (high)');
      guidelines.push('Dietary Considerations:');
      guidelines.push('Avoid: high sodium, processed foods, alcohol');
      guidelines.push('Increase: potassium, magnesium, fiber');
      guidelines.push('Recommendations:');
      guidelines.push('Follow DASH diet principles');
      guidelines.push('Limit sodium to 1500mg per day');
      guidelines.push('Increase fruits and vegetables to 8-10 servings');
      guidelines.push('Choose whole grains over refined');
      guidelines.push('These dietary modifications are essential for managing high blood_pressure.');
      guidelines.push('Following these guidelines can help improve health markers over time.');
    }

    guidelines.push('Macronutrient Distribution Guidelines:');
    guidelines.push('');
    guidelines.push('For Weight Loss:');
    guidelines.push('Protein: 35% (1g per lb bodyweight minimum)');
    guidelines.push('Carbs: 35%');
    guidelines.push('Fats: 30%');
    guidelines.push('High protein preserves muscle during deficit');
    guidelines.push('Moderate carbs for energy');
    guidelines.push('Adequate fats for hormones');
    guidelines.push('');
    guidelines.push('For Muscle Gain:');
    guidelines.push('Protein: 30% (0.8-1g per lb bodyweight)');
    guidelines.push('Carbs: 45%');
    guidelines.push('Fats: 25%');
    guidelines.push('Higher carbs fuel intense training');
    guidelines.push('Protein supports muscle growth');
    guidelines.push('Fats for hormone production');

    return guidelines;
  }

  getProgressiveOverloadStrategy(): string[] {
    return [
      'Weeks 1-4: Foundation Phase',
      'Focus on perfect form and technique',
      'Start with lighter weights to assess capability',
      'Increase weight by 5-10% when you can complete all sets with good form',
      '',
      'Weeks 5-8: Strength Building',
      'Increase weight by 5-10% every 1-2 weeks',
      'Add an extra set to main compound movements',
      'Reduce rest periods by 15 seconds'
    ];
  }

  generateCompletePlan(state: FitnessHistoryState): FitnessPlan {
    const profile: FitnessPlanProfile = {
      age: state.age || 30,
      gender: state.gender,
      height: state.height || 175,
      weight: state.weight || 75,
      goal: state.primaryGoal || 'general_fitness',
      experience: state.experienceLevel || 'beginner',
      daysPerWeek: state.daysPerWeek || 3,
      equipment: state.equipment || state.gymAccess ? 'gym' : 'minimal',
      healthConditions: state.medicalConditions || [],
      dietaryRestrictions: state.dietaryRestrictions || []
    };

    const bmr = this.calculateBMR(profile.weight, profile.height, profile.age, profile.gender);
    const tdee = this.calculateTDEE(bmr, state.activityLevel || 'moderately_active', profile.daysPerWeek);
    const targetCalories = this.calculateCalorieTarget(tdee, profile.goal);
    const macros = this.calculateMacros(targetCalories, profile.weight, profile.goal);

    const workoutPlan = this.generateWorkoutProgram(
      profile.daysPerWeek,
      profile.experience,
      profile.goal,
      profile.equipment,
      state.injuries || []
    );

    const mealPlan = this.generateSimpleMealPlan(targetCalories, macros, profile.dietaryRestrictions);

    const nutritionGuidelines = this.getNutritionGuidelines(profile.healthConditions);
    const progressStrategy = this.getProgressiveOverloadStrategy();

    const disclaimer = `Important Notice
This plan has been generated by AI based on the information you provided. Always consult with a qualified healthcare provider before starting any new fitness or nutrition program, especially if you have pre-existing medical conditions.`;

    return {
      profile,
      macros,
      workoutPlan,
      mealPlan,
      nutritionGuidelines,
      progressStrategy,
      disclaimer,
      generatedDate: new Date().toLocaleDateString('en-GB', { 
        day: 'numeric', 
        month: 'long', 
        year: 'numeric' 
      })
    };
  }
}