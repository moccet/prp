import { FitnessHistoryState } from './fitness-history-manager';
import { EXERCISE_DATABASE, MEAL_DATABASE, HEALTH_MARKERS } from './fitness-knowledge-base';

export function selectExercisesForPlan(state: FitnessHistoryState) {
  const workoutDays = state.daysPerWeek || 3;
  const experience = state.experienceLevel || 'beginner';
  const hasGym = state.gymAccess || state.equipment !== 'minimal';
  const injuries = state.injuries || [];
  
  // Create workout split based on days per week
  let workoutPlan: any = {};
  
  if (workoutDays <= 2) {
    // Full body workouts
    workoutPlan = {
      'Monday': {
        type: 'Full Body A',
        exercises: [
          selectExercise('chest', experience, hasGym, injuries),
          selectExercise('back', experience, hasGym, injuries),
          selectExercise('legs', experience, hasGym, injuries, 'compound'),
          selectExercise('shoulders', experience, hasGym, injuries),
          selectExercise('core', 'beginner', true, injuries)
        ].filter(ex => ex !== null)
      },
      'Thursday': {
        type: 'Full Body B',
        exercises: [
          selectExercise('legs', experience, hasGym, injuries, 'compound'),
          selectExercise('chest', experience, hasGym, injuries),
          selectExercise('back', experience, hasGym, injuries),
          selectExercise('legs', experience, hasGym, injuries, 'isolation'),
          selectExercise('core', 'beginner', true, injuries)
        ].filter(ex => ex !== null)
      }
    };
  } else if (workoutDays === 3) {
    // Push/Pull/Legs
    workoutPlan = {
      'Monday': {
        type: 'Push (Chest, Shoulders, Triceps)',
        exercises: [
          selectExercise('chest', experience, hasGym, injuries, 'compound'),
          selectExercise('chest', experience, hasGym, injuries, 'isolation'),
          selectExercise('shoulders', experience, hasGym, injuries, 'compound'),
          selectExercise('shoulders', experience, hasGym, injuries, 'isolation'),
          selectExercise('core', 'beginner', true, injuries)
        ].filter(ex => ex !== null)
      },
      'Wednesday': {
        type: 'Pull (Back, Biceps)',
        exercises: [
          selectExercise('back', experience, hasGym, injuries, 'compound'),
          selectExercise('back', experience, hasGym, injuries, 'compound'),
          selectExercise('back', experience, hasGym, injuries, 'isolation'),
          selectExercise('core', 'beginner', true, injuries)
        ].filter(ex => ex !== null)
      },
      'Friday': {
        type: 'Legs & Core',
        exercises: [
          selectExercise('legs', experience, hasGym, injuries, 'compound'),
          selectExercise('legs', experience, hasGym, injuries, 'compound'),
          selectExercise('legs', experience, hasGym, injuries, 'isolation'),
          selectExercise('core', 'beginner', true, injuries)
        ].filter(ex => ex !== null)
      }
    };
  } else {
    // Upper/Lower split for 4+ days
    workoutPlan = {
      'Monday': {
        type: 'Upper Body A',
        exercises: [
          selectExercise('chest', experience, hasGym, injuries, 'compound'),
          selectExercise('back', experience, hasGym, injuries, 'compound'),
          selectExercise('shoulders', experience, hasGym, injuries),
          selectExercise('back', experience, hasGym, injuries, 'isolation')
        ].filter(ex => ex !== null)
      },
      'Tuesday': {
        type: 'Lower Body A',
        exercises: [
          selectExercise('legs', experience, hasGym, injuries, 'compound'),
          selectExercise('legs', experience, hasGym, injuries, 'compound'),
          selectExercise('legs', experience, hasGym, injuries, 'isolation'),
          selectExercise('core', 'beginner', true, injuries)
        ].filter(ex => ex !== null)
      },
      'Thursday': {
        type: 'Upper Body B',
        exercises: [
          selectExercise('back', experience, hasGym, injuries, 'compound'),
          selectExercise('chest', experience, hasGym, injuries),
          selectExercise('shoulders', experience, hasGym, injuries, 'isolation')
        ].filter(ex => ex !== null)
      },
      'Friday': {
        type: 'Lower Body B',
        exercises: [
          selectExercise('legs', experience, hasGym, injuries, 'compound'),
          selectExercise('legs', experience, hasGym, injuries, 'isolation'),
          selectExercise('legs', experience, hasGym, injuries, 'isolation'),
          selectExercise('core', 'beginner', true, injuries)
        ].filter(ex => ex !== null)
      }
    };
  }
  
  // Add cardio based on goals
  if (state.primaryGoal === 'weight_loss' || state.primaryGoal === 'endurance') {
    const cardio = EXERCISE_DATABASE.cardio.find(c => 
      c.difficulty === experience || c.difficulty === 'beginner'
    );
    Object.values(workoutPlan).forEach((day: any) => {
      day.cardio = cardio;
    });
  }
  
  return workoutPlan;
}

function selectExercise(bodyPart: string, experience: string, hasGym: boolean, injuries: string[], type?: string) {
  const exercises = EXERCISE_DATABASE[bodyPart as keyof typeof EXERCISE_DATABASE] || [];
  
  if (!Array.isArray(exercises)) return null;
  
  // Filter by equipment availability
  let available = exercises.filter((ex: any) => {
    if (!hasGym && (ex.equipment === 'barbell' || ex.equipment === 'machine' || ex.equipment === 'cables')) {
      return false;
    }
    return true;
  });
  
  // Filter by experience level
  available = available.filter((ex: any) => {
    if (experience === 'beginner' && ex.difficulty === 'advanced') return false;
    if (experience === 'beginner' && ex.difficulty === 'intermediate') return Math.random() > 0.7; // 30% chance
    return true;
  });
  
  // Filter by type if specified
  if (type) {
    available = available.filter((ex: any) => ex.type === type);
  }
  
  // Check for injury modifications
  const hasKneeIssue = injuries.some(i => i.toLowerCase().includes('knee'));
  const hasBackIssue = injuries.some(i => i.toLowerCase().includes('back'));
  const hasShoulderIssue = injuries.some(i => i.toLowerCase().includes('shoulder'));
  
  if (hasKneeIssue && bodyPart === 'legs') {
    available = available.filter((ex: any) => 
      !ex.name.toLowerCase().includes('squat') && 
      !ex.name.toLowerCase().includes('lunge')
    );
  }
  
  if (hasBackIssue) {
    available = available.filter((ex: any) => 
      !ex.name.toLowerCase().includes('deadlift') && 
      !ex.name.toLowerCase().includes('row')
    );
  }
  
  if (hasShoulderIssue && (bodyPart === 'shoulders' || bodyPart === 'chest')) {
    available = available.filter((ex: any) => 
      !ex.name.toLowerCase().includes('overhead') && 
      !ex.name.toLowerCase().includes('press')
    );
  }
  
  // Return random exercise from available options
  return available.length > 0 ? available[Math.floor(Math.random() * available.length)] : null;
}

export function selectMealsForPlan(state: FitnessHistoryState, calories: number, macros: any) {
  const mealPlan: any = {};
  
  // Determine meal category based on goals and health markers
  let breakfastCategory = 'high_protein';
  let lunchCategory = 'high_protein';
  let dinnerCategory = 'high_protein';
  
  if (state.primaryGoal === 'weight_loss') {
    breakfastCategory = state.cholesterolLDL && state.cholesterolLDL > 130 ? 'low_carb' : 'moderate_carb';
    lunchCategory = 'moderate_carb';
    dinnerCategory = 'high_protein';
  }
  
  if (state.bloodPressureSystolic && state.bloodPressureSystolic > 130) {
    // Adjust for high blood pressure - prefer moderate carb options (lower sodium)
    breakfastCategory = 'moderate_carb';
    lunchCategory = 'moderate_carb';
  }
  
  if (state.fastingGlucose && state.fastingGlucose > 100) {
    // Adjust for blood sugar - prefer low carb options
    breakfastCategory = 'low_carb';
    dinnerCategory = 'moderate_carb';
  }
  
  // Create 7-day meal plan
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  
  days.forEach((day, index) => {
    const breakfast = MEAL_DATABASE.breakfast[breakfastCategory as keyof typeof MEAL_DATABASE.breakfast] || MEAL_DATABASE.breakfast.high_protein;
    const lunch = MEAL_DATABASE.lunch[lunchCategory as keyof typeof MEAL_DATABASE.lunch] || MEAL_DATABASE.lunch.high_protein;
    const dinner = MEAL_DATABASE.dinner[dinnerCategory as keyof typeof MEAL_DATABASE.dinner] || MEAL_DATABASE.dinner.high_protein;
    const snacks = MEAL_DATABASE.snacks;
    
    // Use different meals each day for variety (cycle through available options)
    const breakfastIndex = index % breakfast.length;
    const lunchIndex = index % lunch.length;
    const dinnerIndex = index % dinner.length;
    
    mealPlan[day] = {
      breakfast: breakfast[breakfastIndex],
      midMorningSnack: snacks[index % snacks.length],
      lunch: lunch[lunchIndex],
      preWorkoutSnack: state.daysPerWeek && state.daysPerWeek > 0 ? 
        snacks.find(s => s.name === 'Apple with Almond Butter') || snacks[0] : null,
      dinner: dinner[dinnerIndex],
      eveningSnack: calories > 2000 ? snacks[(index + 2) % snacks.length] : null
    };
  });
  
  return { mealPlan, targetCalories: calories, targetMacros: macros };
}

export function getHealthRecommendations(state: FitnessHistoryState): string[] {
  const recommendations: string[] = [];
  
  if (state.cholesterolLDL && state.cholesterolLDL > 130) {
    recommendations.push(...HEALTH_MARKERS.cholesterol.high.recommendations);
  }
  
  if (state.cholesterolTotal && state.cholesterolTotal > 200) {
    recommendations.push('Monitor cholesterol levels monthly');
    recommendations.push('Consider adding plant sterols to diet');
  }
  
  if (state.bloodPressureSystolic && state.bloodPressureSystolic > 130) {
    recommendations.push(...HEALTH_MARKERS.blood_pressure.high.recommendations);
  }
  
  if (state.fastingGlucose && state.fastingGlucose > 100) {
    recommendations.push(...HEALTH_MARKERS.blood_sugar.high.recommendations);
  }
  
  if (state.triglycerides && state.triglycerides > 150) {
    recommendations.push(...HEALTH_MARKERS.triglycerides.high.recommendations);
  }
  
  if (state.vitaminD && state.vitaminD < 30) {
    recommendations.push('Consider Vitamin D supplementation (2000-4000 IU daily)');
    recommendations.push('Increase sun exposure to 15-20 minutes daily');
  }
  
  return [...new Set(recommendations)]; // Remove duplicates
}

export function formatWorkoutPlan(workoutPlan: any): string {
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  let formatted = '# WEEKLY WORKOUT SCHEDULE\n\n';
  
  days.forEach(day => {
    if (workoutPlan[day]) {
      const workout = workoutPlan[day];
      formatted += `## ${day}: ${workout.type}\n\n`;
      formatted += '**Warm-up (5-10 minutes):**\n';
      formatted += '- 5 min light cardio (treadmill walk or bike)\n';
      formatted += '- Dynamic stretching\n';
      formatted += '- Light sets of first exercise\n\n';
      
      formatted += '**Main Workout:**\n';
      workout.exercises.forEach((ex: any, i: number) => {
        formatted += `${i + 1}. **${ex.name}**: ${ex.sets} sets x ${ex.reps} reps (Rest: ${ex.rest})\n`;
        formatted += `   - ${ex.form}\n`;
      });
      
      if (workout.cardio) {
        formatted += `\n**Cardio:** ${workout.cardio.name} - ${workout.cardio.duration} at ${workout.cardio.intensity} intensity\n`;
      }
      
      formatted += '\n**Cool-down (5-10 minutes):**\n';
      formatted += '- Static stretching\n';
      formatted += '- Foam rolling (optional)\n\n';
    } else {
      formatted += `## ${day}: Rest Day\n`;
      formatted += '- Light walking or yoga (optional)\n';
      formatted += '- Focus on recovery and mobility\n\n';
    }
  });
  
  return formatted;
}

export function formatMealPlan(mealData: any): string {
  const { mealPlan, targetCalories, targetMacros } = mealData;
  let formatted = '# 7-DAY NUTRITION PLAN\n\n';
  formatted += `**Daily Targets:** ${targetCalories} calories | Protein: ${targetMacros.protein}g | Carbs: ${targetMacros.carbs}g | Fats: ${targetMacros.fats}g\n\n`;
  
  Object.entries(mealPlan).forEach(([day, meals]: [string, any]) => {
    formatted += `## ${day}\n\n`;
    
    let dailyCalories = 0;
    let dailyProtein = 0;
    let dailyCarbs = 0;
    let dailyFats = 0;
    
    if (meals.breakfast) {
      formatted += `**Breakfast (7:00 AM):**\n`;
      formatted += `- ${meals.breakfast.name}\n`;
      formatted += `- ${meals.breakfast.ingredients}\n`;
      formatted += `- Calories: ${meals.breakfast.calories} | P: ${meals.breakfast.protein}g | C: ${meals.breakfast.carbs}g | F: ${meals.breakfast.fats}g\n\n`;
      dailyCalories += meals.breakfast.calories;
      dailyProtein += meals.breakfast.protein;
      dailyCarbs += meals.breakfast.carbs;
      dailyFats += meals.breakfast.fats;
    }
    
    if (meals.midMorningSnack) {
      formatted += `**Mid-Morning Snack (10:00 AM):**\n`;
      formatted += `- ${meals.midMorningSnack.name}\n`;
      formatted += `- ${meals.midMorningSnack.ingredients}\n`;
      formatted += `- Calories: ${meals.midMorningSnack.calories} | P: ${meals.midMorningSnack.protein}g | C: ${meals.midMorningSnack.carbs}g | F: ${meals.midMorningSnack.fats}g\n\n`;
      dailyCalories += meals.midMorningSnack.calories;
      dailyProtein += meals.midMorningSnack.protein;
      dailyCarbs += meals.midMorningSnack.carbs;
      dailyFats += meals.midMorningSnack.fats;
    }
    
    if (meals.lunch) {
      formatted += `**Lunch (12:30 PM):**\n`;
      formatted += `- ${meals.lunch.name}\n`;
      formatted += `- ${meals.lunch.ingredients}\n`;
      formatted += `- Calories: ${meals.lunch.calories} | P: ${meals.lunch.protein}g | C: ${meals.lunch.carbs}g | F: ${meals.lunch.fats}g\n\n`;
      dailyCalories += meals.lunch.calories;
      dailyProtein += meals.lunch.protein;
      dailyCarbs += meals.lunch.carbs;
      dailyFats += meals.lunch.fats;
    }
    
    if (meals.preWorkoutSnack) {
      formatted += `**Pre-Workout Snack (3:30 PM):**\n`;
      formatted += `- ${meals.preWorkoutSnack.name}\n`;
      formatted += `- ${meals.preWorkoutSnack.ingredients}\n`;
      formatted += `- Calories: ${meals.preWorkoutSnack.calories} | P: ${meals.preWorkoutSnack.protein}g | C: ${meals.preWorkoutSnack.carbs}g | F: ${meals.preWorkoutSnack.fats}g\n\n`;
      dailyCalories += meals.preWorkoutSnack.calories;
      dailyProtein += meals.preWorkoutSnack.protein;
      dailyCarbs += meals.preWorkoutSnack.carbs;
      dailyFats += meals.preWorkoutSnack.fats;
    }
    
    if (meals.dinner) {
      formatted += `**Dinner (7:00 PM):**\n`;
      formatted += `- ${meals.dinner.name}\n`;
      formatted += `- ${meals.dinner.ingredients}\n`;
      formatted += `- Calories: ${meals.dinner.calories} | P: ${meals.dinner.protein}g | C: ${meals.dinner.carbs}g | F: ${meals.dinner.fats}g\n\n`;
      dailyCalories += meals.dinner.calories;
      dailyProtein += meals.dinner.protein;
      dailyCarbs += meals.dinner.carbs;
      dailyFats += meals.dinner.fats;
    }
    
    if (meals.eveningSnack) {
      formatted += `**Evening Snack (9:30 PM):**\n`;
      formatted += `- ${meals.eveningSnack.name}\n`;
      formatted += `- ${meals.eveningSnack.ingredients}\n`;
      formatted += `- Calories: ${meals.eveningSnack.calories} | P: ${meals.eveningSnack.protein}g | C: ${meals.eveningSnack.carbs}g | F: ${meals.eveningSnack.fats}g\n\n`;
      dailyCalories += meals.eveningSnack.calories;
      dailyProtein += meals.eveningSnack.protein;
      dailyCarbs += meals.eveningSnack.carbs;
      dailyFats += meals.eveningSnack.fats;
    }
    
    formatted += `**Daily Totals:** ${dailyCalories} calories | Protein: ${dailyProtein}g | Carbs: ${dailyCarbs}g | Fats: ${dailyFats}g\n\n`;
    formatted += '---\n\n';
  });
  
  return formatted;
}