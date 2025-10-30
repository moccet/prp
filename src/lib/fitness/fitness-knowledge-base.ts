// Detailed exercise database with specific programming
export const EXERCISE_DATABASE = {
  chest: [
    {
      name: 'Barbell Bench Press',
      type: 'compound',
      difficulty: 'intermediate',
      sets: '4',
      reps: '8-10',
      rest: '90s',
      equipment: 'barbell',
      form: 'Retract shoulder blades, arch back slightly, lower to chest, press up and slightly back'
    },
    {
      name: 'Dumbbell Bench Press',
      type: 'compound',
      difficulty: 'beginner',
      sets: '3',
      reps: '10-12',
      rest: '60s',
      equipment: 'dumbbells',
      form: 'Control the weight down, stretch at bottom, press up with slight arc'
    },
    {
      name: 'Push-ups',
      type: 'compound',
      difficulty: 'beginner',
      sets: '3',
      reps: '12-15',
      rest: '45s',
      equipment: 'bodyweight',
      form: 'Keep core tight, lower chest to floor, push through palms'
    },
    {
      name: 'Cable Flyes',
      type: 'isolation',
      difficulty: 'intermediate',
      sets: '3',
      reps: '12-15',
      rest: '45s',
      equipment: 'cables',
      form: 'Slight bend in elbows, wide arc, squeeze at center'
    }
  ],
  back: [
    {
      name: 'Pull-ups',
      type: 'compound',
      difficulty: 'intermediate',
      sets: '4',
      reps: '6-10',
      rest: '90s',
      equipment: 'pull-up bar',
      form: 'Full hang to chin over bar, control the negative'
    },
    {
      name: 'Bent-over Barbell Row',
      type: 'compound',
      difficulty: 'intermediate',
      sets: '4',
      reps: '8-10',
      rest: '75s',
      equipment: 'barbell',
      form: 'Hinge at hips, pull to lower chest, squeeze shoulder blades'
    },
    {
      name: 'Lat Pulldown',
      type: 'compound',
      difficulty: 'beginner',
      sets: '3',
      reps: '10-12',
      rest: '60s',
      equipment: 'cables',
      form: 'Pull to upper chest, focus on using lats not arms'
    },
    {
      name: 'Seated Cable Row',
      type: 'compound',
      difficulty: 'beginner',
      sets: '3',
      reps: '12-15',
      rest: '60s',
      equipment: 'cables',
      form: 'Pull to stomach, squeeze shoulder blades together'
    }
  ],
  legs: [
    {
      name: 'Barbell Back Squat',
      type: 'compound',
      difficulty: 'intermediate',
      sets: '4',
      reps: '8-10',
      rest: '120s',
      equipment: 'barbell',
      form: 'Break at hips and knees simultaneously, depth to parallel or below'
    },
    {
      name: 'Romanian Deadlift',
      type: 'compound',
      difficulty: 'intermediate',
      sets: '4',
      reps: '10-12',
      rest: '90s',
      equipment: 'barbell',
      form: 'Push hips back, slight knee bend, feel stretch in hamstrings'
    },
    {
      name: 'Leg Press',
      type: 'compound',
      difficulty: 'beginner',
      sets: '3',
      reps: '12-15',
      rest: '75s',
      equipment: 'machine',
      form: 'Feet shoulder width, lower until 90 degrees, press through heels'
    },
    {
      name: 'Walking Lunges',
      type: 'compound',
      difficulty: 'beginner',
      sets: '3',
      reps: '10 each leg',
      rest: '60s',
      equipment: 'dumbbells',
      form: 'Long stride, lower back knee to ground, drive through front heel'
    },
    {
      name: 'Leg Curls',
      type: 'isolation',
      difficulty: 'beginner',
      sets: '3',
      reps: '12-15',
      rest: '45s',
      equipment: 'machine',
      form: 'Control the weight, full range of motion, squeeze at top'
    }
  ],
  shoulders: [
    {
      name: 'Overhead Press',
      type: 'compound',
      difficulty: 'intermediate',
      sets: '4',
      reps: '8-10',
      rest: '75s',
      equipment: 'barbell',
      form: 'Press straight up, lock out overhead, control down to chin level'
    },
    {
      name: 'Dumbbell Shoulder Press',
      type: 'compound',
      difficulty: 'beginner',
      sets: '3',
      reps: '10-12',
      rest: '60s',
      equipment: 'dumbbells',
      form: 'Press up and together, control the negative'
    },
    {
      name: 'Lateral Raises',
      type: 'isolation',
      difficulty: 'beginner',
      sets: '3',
      reps: '12-15',
      rest: '45s',
      equipment: 'dumbbells',
      form: 'Slight bend in elbow, raise to shoulder height, control down'
    }
  ],
  core: [
    {
      name: 'Plank',
      type: 'isometric',
      difficulty: 'beginner',
      sets: '3',
      reps: '30-60s',
      rest: '45s',
      equipment: 'bodyweight',
      form: 'Straight line from head to heels, engage core, breathe normally'
    },
    {
      name: 'Dead Bug',
      type: 'dynamic',
      difficulty: 'beginner',
      sets: '3',
      reps: '10 each side',
      rest: '45s',
      equipment: 'bodyweight',
      form: 'Lower back pressed to floor, opposite arm and leg, control movement'
    },
    {
      name: 'Cable Crunches',
      type: 'dynamic',
      difficulty: 'intermediate',
      sets: '3',
      reps: '15-20',
      rest: '45s',
      equipment: 'cables',
      form: 'Kneel facing away from cable, crunch down using abs not arms'
    }
  ],
  cardio: [
    {
      name: 'Treadmill Walk',
      type: 'liss',
      difficulty: 'beginner',
      duration: '20-30 min',
      intensity: 'moderate',
      equipment: 'treadmill'
    },
    {
      name: 'Cycling Intervals',
      type: 'hiit',
      difficulty: 'intermediate',
      duration: '20 min',
      intensity: '30s hard/90s easy',
      equipment: 'bike'
    },
    {
      name: 'Rowing',
      type: 'liss',
      difficulty: 'intermediate',
      duration: '15-20 min',
      intensity: 'moderate',
      equipment: 'rower'
    }
  ]
};

export const MEAL_DATABASE = {
  breakfast: {
    high_protein: [
      {
        name: 'Greek Yogurt Parfait',
        calories: 350,
        protein: 25,
        carbs: 35,
        fats: 12,
        ingredients: '1 cup Greek yogurt, 1/2 cup berries, 30g granola, 1 tbsp honey'
      },
      {
        name: 'Scrambled Eggs & Toast',
        calories: 420,
        protein: 28,
        carbs: 32,
        fats: 18,
        ingredients: '3 eggs, 2 slices whole grain toast, 1 tsp butter, spinach'
      },
      {
        name: 'Protein Oatmeal',
        calories: 380,
        protein: 30,
        carbs: 45,
        fats: 10,
        ingredients: '1/2 cup oats, 1 scoop protein powder, 1 banana, 1 tbsp almond butter'
      }
    ],
    moderate_carb: [
      {
        name: 'Avocado Toast with Eggs',
        calories: 400,
        protein: 20,
        carbs: 30,
        fats: 22,
        ingredients: '2 slices toast, 1/2 avocado, 2 poached eggs, cherry tomatoes'
      },
      {
        name: 'Protein Smoothie Bowl',
        calories: 360,
        protein: 22,
        carbs: 40,
        fats: 12,
        ingredients: 'Protein powder, frozen berries, banana, topped with nuts and seeds'
      }
    ],
    low_carb: [
      {
        name: 'Veggie Omelet',
        calories: 320,
        protein: 26,
        carbs: 8,
        fats: 22,
        ingredients: '3 eggs, mixed vegetables, 1 oz cheese, cooked in 1 tsp oil'
      },
      {
        name: 'Keto Coffee & Eggs',
        calories: 380,
        protein: 24,
        carbs: 5,
        fats: 30,
        ingredients: 'Coffee with MCT oil, 3 eggs cooked in butter, side of spinach'
      }
    ]
  },
  lunch: {
    high_protein: [
      {
        name: 'Grilled Chicken Bowl',
        calories: 480,
        protein: 40,
        carbs: 45,
        fats: 15,
        ingredients: '150g chicken breast, 1 cup brown rice, mixed vegetables, teriyaki sauce'
      },
      {
        name: 'Tuna Sandwich',
        calories: 420,
        protein: 35,
        carbs: 40,
        fats: 14,
        ingredients: '1 can tuna, whole grain bread, lettuce, tomato, light mayo'
      },
      {
        name: 'Turkey Wrap',
        calories: 450,
        protein: 38,
        carbs: 42,
        fats: 16,
        ingredients: 'Whole wheat tortilla, 120g turkey, hummus, vegetables'
      }
    ],
    moderate_carb: [
      {
        name: 'Salmon Salad',
        calories: 460,
        protein: 35,
        carbs: 25,
        fats: 24,
        ingredients: '150g salmon, mixed greens, quinoa, olive oil dressing'
      },
      {
        name: 'Chicken Caesar Salad',
        calories: 440,
        protein: 38,
        carbs: 20,
        fats: 22,
        ingredients: 'Grilled chicken, romaine, parmesan, croutons, caesar dressing'
      }
    ]
  },
  dinner: {
    high_protein: [
      {
        name: 'Lean Beef & Sweet Potato',
        calories: 520,
        protein: 42,
        carbs: 48,
        fats: 16,
        ingredients: '150g lean beef, 200g sweet potato, green beans, 1 tsp olive oil'
      },
      {
        name: 'Baked Cod with Rice',
        calories: 480,
        protein: 38,
        carbs: 52,
        fats: 12,
        ingredients: '180g cod, 1 cup jasmine rice, asparagus, lemon butter sauce'
      },
      {
        name: 'Chicken Stir-fry',
        calories: 490,
        protein: 40,
        carbs: 45,
        fats: 15,
        ingredients: '150g chicken, mixed vegetables, 3/4 cup rice, soy sauce'
      }
    ],
    moderate_carb: [
      {
        name: 'Salmon & Vegetables',
        calories: 480,
        protein: 38,
        carbs: 25,
        fats: 24,
        ingredients: '150g salmon, roasted vegetables, small potato'
      },
      {
        name: 'Turkey Meatballs',
        calories: 460,
        protein: 35,
        carbs: 30,
        fats: 22,
        ingredients: 'Turkey meatballs, zucchini noodles, marinara sauce, parmesan'
      }
    ]
  },
  snacks: [
    {
      name: 'Protein Shake',
      calories: 150,
      protein: 25,
      carbs: 8,
      fats: 3,
      ingredients: '1 scoop whey protein, water or almond milk'
    },
    {
      name: 'Apple with Almond Butter',
      calories: 200,
      protein: 4,
      carbs: 25,
      fats: 10,
      ingredients: '1 medium apple, 1 tbsp almond butter'
    },
    {
      name: 'Greek Yogurt',
      calories: 130,
      protein: 15,
      carbs: 10,
      fats: 4,
      ingredients: '3/4 cup plain Greek yogurt'
    },
    {
      name: 'Mixed Nuts',
      calories: 180,
      protein: 6,
      carbs: 8,
      fats: 16,
      ingredients: '30g mixed nuts (almonds, walnuts, cashews)'
    },
    {
      name: 'Cottage Cheese & Berries',
      calories: 160,
      protein: 18,
      carbs: 15,
      fats: 4,
      ingredients: '1/2 cup cottage cheese, 1/2 cup berries'
    }
  ]
};

export const FITNESS_KNOWLEDGE_BASE = {
  exercises: {
    compound_movements: {
      squat: {
        primary_muscles: ['quadriceps', 'glutes'],
        secondary_muscles: ['hamstrings', 'core', 'calves'],
        contraindications: ['knee injuries', 'lower back issues', 'hip problems'],
        alternatives: ['leg press', 'goblet squat', 'wall sits'],
        technique_cues: [
          'Keep chest up and core engaged',
          'Push knees out in line with toes',
          'Drive through heels to stand',
          'Maintain neutral spine throughout'
        ]
      },
      deadlift: {
        primary_muscles: ['hamstrings', 'glutes', 'erector spinae'],
        secondary_muscles: ['traps', 'lats', 'core'],
        contraindications: ['lower back injuries', 'herniated disc'],
        alternatives: ['romanian deadlift', 'trap bar deadlift', 'good mornings'],
        technique_cues: [
          'Keep bar close to body',
          'Engage lats and keep chest up',
          'Drive hips forward to lockout',
          'Maintain neutral spine'
        ]
      },
      bench_press: {
        primary_muscles: ['chest', 'triceps'],
        secondary_muscles: ['anterior deltoids'],
        contraindications: ['shoulder impingement', 'rotator cuff injuries'],
        alternatives: ['dumbbell press', 'push-ups', 'cable fly'],
        technique_cues: [
          'Retract shoulder blades',
          'Maintain arch in lower back',
          'Lower bar to chest with control',
          'Press bar up and slightly back'
        ]
      }
    },
    
    cardio_exercises: {
      running: {
        intensity: 'moderate to high',
        calories_per_hour: '600-800',
        contraindications: ['knee problems', 'ankle injuries', 'severe obesity'],
        alternatives: ['cycling', 'swimming', 'elliptical']
      },
      cycling: {
        intensity: 'low to high',
        calories_per_hour: '400-700',
        contraindications: ['severe knee problems'],
        alternatives: ['swimming', 'rowing', 'walking']
      },
      swimming: {
        intensity: 'low to high',
        calories_per_hour: '500-700',
        contraindications: ['shoulder injuries', 'ear infections'],
        alternatives: ['water aerobics', 'cycling']
      }
    }
  },

  nutrition: {
    macronutrients: {
      protein: {
        calories_per_gram: 4,
        recommended_intake: '0.8-1.2g per kg body weight for general health, 1.6-2.2g for muscle building',
        sources: ['chicken', 'fish', 'eggs', 'beans', 'tofu', 'greek yogurt'],
        timing: 'Distribute throughout the day, 20-40g per meal'
      },
      carbohydrates: {
        calories_per_gram: 4,
        recommended_intake: '45-65% of total calories, adjust based on activity level',
        sources: ['oats', 'rice', 'quinoa', 'sweet potato', 'fruits', 'vegetables'],
        timing: 'Higher intake around workouts, lower in evening if weight loss goal'
      },
      fats: {
        calories_per_gram: 9,
        recommended_intake: '20-35% of total calories',
        sources: ['avocado', 'nuts', 'olive oil', 'fatty fish', 'seeds'],
        timing: 'Away from pre/post workout for faster digestion'
      }
    },
    
    meal_timing: {
      pre_workout: {
        timing: '1-3 hours before',
        composition: 'Moderate protein, higher carbs, low fat',
        examples: ['Banana with peanut butter', 'Oatmeal with berries', 'Greek yogurt with granola']
      },
      post_workout: {
        timing: 'Within 2 hours',
        composition: 'High protein, moderate carbs, low fat',
        examples: ['Protein shake with banana', 'Chicken and rice', 'Tuna sandwich']
      },
      general_meals: {
        frequency: '3-6 meals per day based on preference',
        composition: 'Balanced protein, carbs, fats, and vegetables',
        hydration: '2.5-3.5 liters of water per day'
      }
    }
  },

  training_principles: {
    progressive_overload: {
      definition: 'Gradually increasing training stimulus over time',
      methods: ['Increase weight', 'Increase reps', 'Increase sets', 'Decrease rest time', 'Improve form'],
      frequency: 'Progress when you can complete all sets with good form'
    },
    
    recovery: {
      sleep: '7-9 hours per night for optimal recovery',
      rest_days: '1-3 per week depending on intensity and experience',
      active_recovery: ['Light walking', 'Yoga', 'Swimming', 'Mobility work'],
      signs_of_overtraining: [
        'Persistent fatigue',
        'Declining performance',
        'Mood changes',
        'Poor sleep',
        'Increased injury risk'
      ]
    },
    
    periodization: {
      linear: 'Gradually increase intensity over time',
      undulating: 'Vary intensity within the week',
      block: 'Focus on specific adaptations in phases'
    }
  },

  injury_prevention: {
    warm_up: {
      duration: '5-10 minutes',
      components: ['General cardio', 'Dynamic stretching', 'Movement specific prep'],
      examples: ['Arm circles', 'Leg swings', 'Light sets of main exercise']
    },
    
    cool_down: {
      duration: '5-10 minutes',
      components: ['Light cardio', 'Static stretching', 'Foam rolling'],
      benefits: ['Reduce muscle soreness', 'Improve flexibility', 'Promote recovery']
    },
    
    common_injuries: {
      runners_knee: {
        causes: ['Overuse', 'Weak hips', 'Poor running form'],
        prevention: ['Strengthen glutes', 'Gradual mileage increase', 'Proper shoes'],
        treatment: ['Rest', 'Ice', 'Physical therapy']
      },
      rotator_cuff: {
        causes: ['Poor shoulder mechanics', 'Overuse', 'Muscle imbalances'],
        prevention: ['Proper warm-up', 'Balanced training', 'Face pulls'],
        treatment: ['Rest', 'Physical therapy', 'Gradual return']
      }
    }
  },

  special_populations: {
    beginners: {
      guidelines: [
        'Start with 2-3 days per week',
        'Focus on form over weight',
        'Full body workouts initially',
        'Progress gradually (10% rule)'
      ],
      sample_program: 'Full body 3x/week with compound movements'
    },
    
    seniors: {
      guidelines: [
        'Focus on functional movements',
        'Include balance training',
        'Moderate intensity',
        'Longer warm-ups'
      ],
      considerations: ['Joint health', 'Medication interactions', 'Fall risk']
    },
    
    pregnancy: {
      guidelines: [
        'Avoid supine exercises after first trimester',
        'Moderate intensity (talk test)',
        'Avoid contact sports',
        'Stay hydrated'
      ],
      safe_exercises: ['Walking', 'Swimming', 'Modified yoga', 'Light weights']
    }
  },

  supplements: {
    evidence_based: {
      creatine: {
        dosage: '3-5g daily',
        benefits: ['Increased strength', 'Muscle mass', 'Power output'],
        safety: 'Well-studied and safe for most people'
      },
      protein_powder: {
        dosage: 'As needed to meet protein targets',
        types: ['Whey', 'Casein', 'Plant-based'],
        timing: 'Anytime, convenient post-workout'
      },
      vitamin_d: {
        dosage: '1000-4000 IU daily',
        benefits: ['Bone health', 'Immune function', 'Muscle function'],
        note: 'Test levels if deficiency suspected'
      }
    }
  }
};

export const EXERCISE_MODIFICATIONS = {
  knee_issues: {
    avoid: ['Deep squats', 'Lunges', 'Box jumps', 'Running'],
    alternatives: {
      squats: 'Box squats to parallel or leg press',
      lunges: 'Step-ups with reduced range',
      cardio: 'Cycling or swimming',
      plyometrics: 'Low-impact alternatives'
    }
  },
  
  back_issues: {
    avoid: ['Deadlifts from floor', 'Good mornings', 'Bent over rows'],
    alternatives: {
      deadlifts: 'Rack pulls or trap bar deadlifts',
      rows: 'Chest-supported rows',
      core: 'Planks instead of crunches'
    }
  },
  
  shoulder_issues: {
    avoid: ['Overhead press', 'Upright rows', 'Dips'],
    alternatives: {
      overhead: 'Landmine press',
      shoulders: 'Lateral raises with light weight',
      chest: 'Push-ups with reduced range'
    }
  }
};

// Health markers for nutritional adjustments
export const HEALTH_MARKERS = {
  cholesterol: {
    high: {
      avoid: ['saturated fats', 'trans fats', 'high cholesterol foods'],
      increase: ['soluble fiber', 'omega-3', 'plant sterols'],
      recommendations: [
        'Limit red meat to 1-2 times per week',
        'Choose lean proteins like fish and poultry',
        'Increase oats, beans, and lentils',
        'Add 2 servings of fatty fish per week'
      ]
    }
  },
  blood_pressure: {
    high: {
      avoid: ['high sodium', 'processed foods', 'alcohol'],
      increase: ['potassium', 'magnesium', 'fiber'],
      recommendations: [
        'Follow DASH diet principles',
        'Limit sodium to 1500mg per day',
        'Increase fruits and vegetables to 8-10 servings',
        'Choose whole grains over refined'
      ]
    }
  },
  blood_sugar: {
    high: {
      avoid: ['simple sugars', 'refined carbs', 'sugary drinks'],
      increase: ['fiber', 'protein', 'healthy fats'],
      recommendations: [
        'Choose low glycemic index foods',
        'Pair carbs with protein or fat',
        'Eat smaller, more frequent meals',
        'Focus on whole, unprocessed foods'
      ]
    }
  },
  triglycerides: {
    high: {
      avoid: ['sugar', 'refined carbs', 'alcohol'],
      increase: ['omega-3', 'fiber', 'lean protein'],
      recommendations: [
        'Limit added sugars to 25g per day',
        'Reduce alcohol consumption',
        'Increase fatty fish intake',
        'Choose complex carbohydrates'
      ]
    }
  }
};

export const NUTRITION_PLANS = {
  weight_loss: {
    calorie_deficit: '300-500 calories below maintenance',
    macro_split: { protein: '30%', carbs: '40%', fats: '30%' },
    meal_frequency: '4-5 smaller meals',
    key_strategies: [
      'High protein to preserve muscle',
      'High fiber for satiety',
      'Adequate hydration',
      'Track intake initially'
    ]
  },
  
  muscle_gain: {
    calorie_surplus: '200-400 calories above maintenance',
    macro_split: { protein: '25%', carbs: '45%', fats: '30%' },
    meal_frequency: '5-6 meals',
    key_strategies: [
      'Consistent protein intake',
      'Carbs around training',
      'Progressive overload in training',
      'Adequate sleep'
    ]
  },
  
  maintenance: {
    calories: 'At maintenance level',
    macro_split: { protein: '25%', carbs: '45%', fats: '30%' },
    meal_frequency: 'Based on preference',
    key_strategies: [
      'Consistent habits',
      'Variety in foods',
      '80/20 rule (80% whole foods)',
      'Intuitive eating'
    ]
  }
};