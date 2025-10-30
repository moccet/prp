import { Document } from './types';
import { EXERCISE_DATABASE, MEAL_DATABASE, HEALTH_MARKERS } from '../fitness/fitness-knowledge-base';

export class FitnessKnowledgeLoader {
  async loadDocuments(): Promise<Document[]> {
    const documents: Document[] = [];
    
    // Load exercise documents
    documents.push(...this.loadExerciseDocuments());
    
    // Load meal documents
    documents.push(...this.loadMealDocuments());
    
    // Load health marker documents
    documents.push(...this.loadHealthMarkerDocuments());
    
    // Load training principles
    documents.push(...this.loadTrainingPrinciples());
    
    // Load nutrition principles
    documents.push(...this.loadNutritionPrinciples());
    
    return documents;
  }
  
  private loadExerciseDocuments(): Document[] {
    const documents: Document[] = [];
    
    // Process each muscle group
    Object.entries(EXERCISE_DATABASE).forEach(([muscleGroup, exercises]) => {
      if (Array.isArray(exercises)) {
        exercises.forEach((exercise: any) => {
          const content = `
Exercise: ${exercise.name}
Muscle Group: ${muscleGroup}
Type: ${exercise.type}
Difficulty: ${exercise.difficulty}
Equipment: ${exercise.equipment}
Sets and Reps: ${exercise.sets} sets x ${exercise.reps} reps
Rest Period: ${exercise.rest}
Form Instructions: ${exercise.form}

This exercise targets the ${muscleGroup} muscles and is suitable for ${exercise.difficulty} level trainees. 
${exercise.equipment === 'bodyweight' ? 'No equipment needed.' : `Requires ${exercise.equipment}.`}
${exercise.type === 'compound' ? 'This is a compound movement that works multiple muscle groups.' : 'This is an isolation exercise focusing on specific muscles.'}
          `.trim();
          
          documents.push({
            id: `exercise_${muscleGroup}_${exercise.name.toLowerCase().replace(/\s+/g, '_')}`,
            content,
            metadata: {
              type: 'wellness_tip' as const,
              title: exercise.name,
              category: 'exercise',
              subcategory: muscleGroup,
              tags: [exercise.difficulty, exercise.equipment, exercise.type],
              muscleGroup,
              exerciseName: exercise.name,
              difficulty: exercise.difficulty,
              equipment: exercise.equipment,
              exerciseType: exercise.type,
              sets: exercise.sets,
              reps: exercise.reps,
              rest: exercise.rest
            } as any
          } as Document);
        });
      }
    });
    
    // Add exercise selection principles
    documents.push({
      id: 'exercise_selection_principles',
      content: `
Exercise Selection Principles:
1. Beginners should focus on compound movements with lighter weights
2. Progressive overload is key - increase weight by 5-10% when all sets completed with good form
3. For muscle gain: 3-4 sets of 8-12 reps with 60-90 seconds rest
4. For strength: 4-5 sets of 4-6 reps with 2-3 minutes rest
5. For endurance: 2-3 sets of 15-20 reps with 30-45 seconds rest
6. Always prioritize form over weight
7. Include both compound and isolation exercises
8. Train each muscle group 2x per week for optimal results
      `.trim(),
      metadata: {
        type: 'wellness_tip' as const,
        title: 'Exercise Selection Principles',
        category: 'training_principles'
      } as any
    } as Document);
    
    // Add injury modifications
    documents.push({
      id: 'injury_modifications',
      content: `
Exercise Modifications for Common Injuries:

Knee Issues:
- Avoid deep squats and lunges
- Use leg press instead of squats
- Perform wall sits for quad strength
- Focus on hamstring and glute exercises
- Use cycling for cardio instead of running

Back Issues:
- Avoid heavy deadlifts from the floor
- Use rack pulls or trap bar deadlifts
- Focus on core stability exercises
- Perform chest-supported rows instead of bent-over rows
- Strengthen core with planks and bird dogs

Shoulder Issues:
- Avoid overhead pressing movements
- Use neutral grip for pressing exercises
- Perform landmine press as alternative
- Focus on rear delt and rotator cuff work
- Use cables for lateral raises with light weight
      `.trim(),
      metadata: {
        type: 'safety' as const,
        title: 'Exercise Injury Modifications',
        category: 'injury_modifications'
      } as any
    } as Document);
    
    return documents;
  }
  
  private loadMealDocuments(): Document[] {
    const documents: Document[] = [];
    
    // Process each meal category
    Object.entries(MEAL_DATABASE).forEach(([mealType, categories]) => {
      Object.entries(categories).forEach(([category, meals]) => {
        if (Array.isArray(meals)) {
          meals.forEach((meal: any) => {
            const content = `
Meal: ${meal.name}
Meal Type: ${mealType}
Category: ${category}
Calories: ${meal.calories}
Protein: ${meal.protein}g
Carbohydrates: ${meal.carbs}g
Fats: ${meal.fats}g
Ingredients: ${meal.ingredients}

This ${mealType} option provides ${meal.calories} calories with a balanced macro distribution.
Protein content of ${meal.protein}g supports muscle recovery and growth.
${category === 'high_protein' ? 'High protein content makes this ideal for muscle building goals.' : ''}
${category === 'low_carb' ? 'Low carb content suitable for weight loss or ketogenic diets.' : ''}
${category === 'moderate_carb' ? 'Moderate carb content provides sustained energy.' : ''}
            `.trim();
            
            documents.push({
              id: `meal_${mealType}_${meal.name.toLowerCase().replace(/\s+/g, '_')}`,
              content,
              metadata: {
                type: 'wellness_tip' as const,
                title: meal.name,
                category: 'nutrition',
                subcategory: mealType,
                mealType,
                mealCategory: category,
                mealName: meal.name,
                calories: meal.calories,
                protein: meal.protein,
                carbs: meal.carbs,
                fats: meal.fats
              } as any
            } as Document);
          });
        }
      });
    });
    
    return documents;
  }
  
  private loadHealthMarkerDocuments(): Document[] {
    const documents: Document[] = [];
    
    Object.entries(HEALTH_MARKERS).forEach(([condition, details]) => {
      Object.entries(details).forEach(([level, recommendations]) => {
        const content = `
Health Condition: ${condition} (${level})
Dietary Considerations:
- Avoid: ${recommendations.avoid.join(', ')}
- Increase: ${recommendations.increase.join(', ')}

Recommendations:
${recommendations.recommendations.map((r: string) => `- ${r}`).join('\n')}

These dietary modifications are essential for managing ${level} ${condition}.
Following these guidelines can help improve health markers over time.
        `.trim();
        
        documents.push({
          id: `health_${condition}_${level}`,
          content,
          metadata: {
            type: 'health_guidance' as const,
            title: `${condition} - ${level}`,
            category: 'medical_nutrition',
            condition,
            level
          } as any
        } as Document);
      });
    });
    
    return documents;
  }
  
  private loadTrainingPrinciples(): Document[] {
    return [
      {
        id: 'workout_split_2_days',
        content: `
2-Day Workout Split (Full Body):
Best for beginners or those with limited time.

Day 1 - Full Body A:
- Squat or Leg Press (legs)
- Bench Press or Push-ups (chest)
- Bent-over Row or Lat Pulldown (back)
- Shoulder Press (shoulders)
- Plank (core)

Day 2 - Full Body B:
- Deadlift or Romanian Deadlift (posterior chain)
- Incline Press (upper chest)
- Pull-ups or Cable Row (back)
- Lunges (legs)
- Russian Twists (core)

Rest at least one day between workouts.
        `.trim(),
        metadata: {
          type: 'wellness_tip' as const,
          title: '2-Day Full Body Workout',
          category: 'workout_program',
          daysPerWeek: 2,
          split: 'full_body'
        } as any
      } as Document,
      {
        id: 'workout_split_3_days',
        content: `
3-Day Workout Split (Push/Pull/Legs):
Ideal for intermediate trainees.

Day 1 - Push (Chest, Shoulders, Triceps):
- Bench Press (4x8-10)
- Overhead Press (3x8-10)
- Incline Dumbbell Press (3x10-12)
- Lateral Raises (3x12-15)
- Tricep Dips (3x10-12)

Day 2 - Pull (Back, Biceps):
- Deadlift (4x6-8)
- Pull-ups (3x8-10)
- Barbell Row (3x8-10)
- Face Pulls (3x12-15)
- Bicep Curls (3x10-12)

Day 3 - Legs:
- Squat (4x8-10)
- Romanian Deadlift (3x10-12)
- Leg Press (3x12-15)
- Leg Curls (3x12-15)
- Calf Raises (4x15-20)
        `.trim(),
        metadata: {
          type: 'wellness_tip' as const,
          title: '3-Day Push/Pull/Legs',
          category: 'workout_program',
          daysPerWeek: 3,
          split: 'push_pull_legs'
        } as any
      } as Document,
      {
        id: 'workout_split_4_days',
        content: `
4-Day Workout Split (Upper/Lower):
Great for intermediate to advanced trainees.

Day 1 - Upper Power:
- Bench Press (5x5)
- Bent-over Row (5x5)
- Overhead Press (4x6)
- Weighted Pull-ups (4x6)

Day 2 - Lower Power:
- Squat (5x5)
- Romanian Deadlift (4x6)
- Front Squat (3x8)
- Leg Curls (3x10)

Day 3 - Upper Hypertrophy:
- Incline Press (4x10)
- Cable Row (4x10)
- Dumbbell Press (3x12)
- Lat Pulldown (3x12)
- Arms Superset (3x15)

Day 4 - Lower Hypertrophy:
- Leg Press (4x12)
- Walking Lunges (3x10 each)
- Leg Extensions (3x15)
- Leg Curls (3x15)
- Calf Raises (4x20)
        `.trim(),
        metadata: {
          type: 'wellness_tip' as const,
          title: '4-Day Upper/Lower Split',
          category: 'workout_program',
          daysPerWeek: 4,
          split: 'upper_lower'
        } as any
      } as Document
    ] as Document[];
  }
  
  private loadNutritionPrinciples(): Document[] {
    return [
      {
        id: 'calorie_calculation',
        content: `
Calorie Calculation Guide:

1. Calculate Basal Metabolic Rate (BMR):
   Men: (10 × weight in kg) + (6.25 × height in cm) - (5 × age) + 5
   Women: (10 × weight in kg) + (6.25 × height in cm) - (5 × age) - 161

2. Apply Activity Multiplier:
   - Sedentary (little/no exercise): BMR × 1.2
   - Lightly active (1-3 days/week): BMR × 1.375
   - Moderately active (3-5 days/week): BMR × 1.55
   - Very active (6-7 days/week): BMR × 1.725

3. Adjust for Goals:
   - Weight Loss: Subtract 300-500 calories
   - Muscle Gain: Add 200-400 calories
   - Maintenance: No adjustment

4. Monitor and Adjust:
   - Track weight weekly
   - Adjust calories by 100-200 if progress stalls
        `.trim(),
        metadata: {
          type: 'wellness_tip' as const,
          title: 'Calorie Calculation Guide',
          category: 'nutrition_guide',
          subcategory: 'calorie_calculation'
        } as any
      } as Document,
      {
        id: 'macro_distribution',
        content: `
Macronutrient Distribution Guidelines:

For Weight Loss:
- Protein: 35% (1g per lb bodyweight minimum)
- Carbs: 35%
- Fats: 30%
- High protein preserves muscle during deficit
- Moderate carbs for energy
- Adequate fats for hormones

For Muscle Gain:
- Protein: 30% (0.8-1g per lb bodyweight)
- Carbs: 45%
- Fats: 25%
- Higher carbs fuel intense training
- Protein supports muscle growth
- Fats for hormone production

For Endurance:
- Protein: 20%
- Carbs: 55%
- Fats: 25%
- High carbs for sustained energy
- Moderate protein for recovery
- Fats for long-duration fuel

For General Health:
- Protein: 25-30%
- Carbs: 40-45%
- Fats: 25-30%
- Balanced approach
- Focus on whole foods
- Variety is key
        `.trim(),
        metadata: {
          type: 'wellness_tip' as const,
          title: 'Macronutrient Distribution',
          category: 'nutrition_guide',
          subcategory: 'macronutrients'
        } as any
      } as Document,
      {
        id: 'meal_timing',
        content: `
Optimal Meal Timing for Fitness:

Pre-Workout (1-3 hours before):
- Moderate protein (20-30g)
- Higher carbs (30-50g)
- Low fat (<10g)
- Examples: Oatmeal with protein powder, banana with Greek yogurt

Post-Workout (within 30-60 minutes):
- High protein (25-40g)
- Moderate to high carbs (30-60g)
- Low to moderate fat
- Examples: Protein shake with fruit, chicken and rice

Daily Distribution:
- Breakfast: 25% of calories
- Lunch: 30% of calories
- Dinner: 30% of calories
- Snacks: 15% of calories

For Muscle Gain:
- Eat every 3-4 hours
- Protein with each meal
- Carbs around training

For Fat Loss:
- Can use intermittent fasting (16:8)
- Protein-rich breakfast
- Lighter dinner
- No eating 2-3 hours before bed
        `.trim(),
        metadata: {
          type: 'wellness_tip' as const,
          title: 'Meal Timing Guide',
          category: 'nutrition_guide',
          subcategory: 'meal_timing'
        } as any
      } as Document,
      {
        id: 'supplement_guide',
        content: `
Evidence-Based Supplement Guide:

Essential Supplements:
1. Multivitamin - Daily with breakfast
2. Omega-3 (2-3g daily) - With meals
3. Vitamin D (2000-4000 IU) - If deficient
4. Magnesium (200-400mg) - Before bed

Performance Supplements:
1. Creatine Monohydrate (5g daily) - Anytime, every day
2. Whey Protein - Post-workout or as needed
3. Caffeine (100-200mg) - 30 min pre-workout
4. Beta-Alanine (3-5g daily) - Divided doses

Recovery Supplements:
1. BCAAs - During workout if training fasted
2. Glutamine (5-10g) - Post-workout
3. Tart Cherry Extract - For sleep and recovery
4. Zinc and Magnesium - Before bed

Goal-Specific:
- Weight Loss: Green tea extract, L-carnitine
- Muscle Gain: Creatine, HMB
- Endurance: Beetroot juice, sodium bicarbonate
- Joint Health: Glucosamine, fish oil
        `.trim(),
        metadata: {
          type: 'wellness_tip' as const,
          title: 'Supplement Guide',
          category: 'supplement_guide',
          subcategory: 'supplementation'
        } as any
      } as Document
    ] as Document[];
  }
}

export const fitnessKnowledgeLoader = new FitnessKnowledgeLoader();