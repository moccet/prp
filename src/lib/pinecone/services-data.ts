// Service data structure for The Wellness clinic
export interface ServiceData {
  id: string;
  category: string;
  title: string;
  description: string;
  benefits: string[];
  process?: string;
  duration?: string;
  recovery?: string;
  results?: string;
  suitableFor?: string[];
  contraindications?: string[];
  price?: string;
  price_range?: string;
  metadata?: Record<string, any>;
}

// The Wellness services data
export const wellnessServices: ServiceData[] = [
  {
    id: 'prp-hair-restoration',
    category: 'Hair Restoration',
    title: 'PRP Hair Restoration',
    description: 'Platelet-Rich Plasma (PRP) therapy is a revolutionary treatment that uses your own blood platelets to stimulate hair growth and prevent hair loss. This natural, non-surgical solution harnesses your body\'s healing properties to rejuvenate hair follicles.',
    benefits: [
      'Stimulates natural hair growth',
      'Thickens existing hair',
      'Reduces hair loss',
      'Non-surgical and minimally invasive',
      'Uses your own blood - no risk of allergic reaction',
      'No downtime required',
      'Natural-looking results'
    ],
    process: 'The treatment begins with a simple blood draw from your arm. The blood is then processed in a centrifuge to separate the platelet-rich plasma. This concentrated PRP is then carefully injected into targeted areas of the scalp where hair thinning has occurred.',
    duration: '30-60 minutes per session',
    recovery: 'No downtime - you can return to normal activities immediately',
    results: 'Initial improvements visible after 2-3 months, with optimal results after 6-12 months. Most patients require 3-4 sessions spaced 4-6 weeks apart.',
    suitableFor: [
      'Early stages of hair loss',
      'Androgenetic alopecia',
      'Hair thinning',
      'Both men and women'
    ],
    price: 'From £395',
    price_range: 'Single session from £395 | 3-4 sessions recommended | Package deals available'
  },
  {
    id: 'medical-consultation',
    category: 'Medical Services',
    title: 'Medical Consultation',
    description: 'Comprehensive medical consultations with our experienced healthcare professionals to assess your health concerns and develop personalized treatment plans.',
    benefits: [
      'Personalized health assessment',
      'Expert medical advice',
      'Tailored treatment recommendations',
      'Confidential and professional service',
      'Follow-up support'
    ],
    process: 'During your consultation, our medical professional will review your medical history, discuss your concerns, perform necessary examinations, and provide expert recommendations for your health and wellness journey.',
    duration: '30-45 minutes',
    suitableFor: [
      'General health concerns',
      'Treatment planning',
      'Second opinions',
      'Preventive care'
    ],
    price: '£150',
    price_range: 'Initial consultation £150 | Follow-up £100'
  },
  {
    id: 'prp-joints',
    category: 'PRP Treatments',
    title: 'PRP for Joints',
    description: 'Advanced platelet-rich plasma therapy for joint pain relief and natural healing. Uses your own blood platelets to accelerate healing and reduce inflammation in joints.',
    benefits: [
      'Natural pain relief',
      'Reduced inflammation',
      'Improved joint mobility',
      'Accelerated healing',
      'Non-surgical treatment',
      'Minimal downtime',
      'Long-lasting results'
    ],
    process: 'Blood is drawn and processed to concentrate healing platelets. The PRP is then precisely injected into the affected joint under ultrasound guidance for optimal placement.',
    duration: '45 minutes',
    recovery: 'Minimal downtime - may resume light activities same day',
    results: 'Initial improvement within 2-4 weeks, optimal results at 3-6 months',
    suitableFor: [
      'Knee arthritis',
      'Shoulder pain',
      'Tennis elbow',
      'Hip joint issues',
      'Tendon injuries',
      'Sports injuries'
    ],
    price: '£650',
    price_range: 'Single session £650 | 1-3 sessions typically needed | Package deals available'
  },
  {
    id: 'prp-facial',
    category: 'PRP Treatments',
    title: 'PRP Facial Treatment (Vampire Facial)',
    description: 'Rejuvenating facial treatment using platelet-rich plasma to naturally renew skin, improve texture, and restore youthful glow.',
    benefits: [
      'Improved skin texture',
      'Reduced fine lines',
      'Enhanced collagen production',
      'Natural skin rejuvenation',
      'Improved skin tone',
      'Reduced acne scarring',
      'Youthful glow'
    ],
    process: 'After blood collection and PRP preparation, the plasma is applied to the face using microneedling or injection techniques for maximum absorption and effectiveness.',
    duration: '60 minutes',
    recovery: '24-48 hours mild redness',
    results: 'Visible improvements after 2-4 weeks, optimal results with 3-4 sessions',
    suitableFor: [
      'Fine lines and wrinkles',
      'Uneven skin tone',
      'Acne scarring',
      'Dull skin',
      'Anti-aging prevention'
    ],
    price: '£415',
    price_range: 'Single session £415 | 3-4 sessions recommended | Package deals available'
  },
  {
    id: 'vitamin-d-injection',
    category: 'Wellness Injections',
    title: 'Vitamin D Injection',
    description: 'Vitamin D injections provide a quick and effective way to boost your vitamin D levels, essential for bone health, immune function, and overall wellbeing.',
    benefits: [
      'Rapid vitamin D replenishment',
      'Improved bone health',
      'Enhanced immune system',
      'Better mood and energy',
      'Reduced inflammation',
      'Support for muscle function'
    ],
    process: 'A simple intramuscular injection administered by our healthcare professional. The injection takes just a few minutes.',
    duration: '5-10 minutes',
    recovery: 'No downtime',
    results: 'Improved vitamin D levels within days, with effects lasting several months',
    suitableFor: [
      'Vitamin D deficiency',
      'Seasonal affective disorder',
      'Immune support',
      'Bone health concerns'
    ],
    price: '£45',
    price_range: 'Single injection £45 | Course of 4: £160'
  },
  {
    id: 'vitamin-b12-injection',
    category: 'Wellness Injections',
    title: 'Vitamin B12 Injection',
    description: 'B12 injections deliver this essential vitamin directly into your bloodstream, bypassing absorption issues and providing immediate benefits for energy and neurological function.',
    benefits: [
      'Increased energy levels',
      'Improved metabolism',
      'Better concentration and memory',
      'Enhanced mood',
      'Support for red blood cell formation',
      'Nervous system support'
    ],
    process: 'A quick intramuscular injection that delivers B12 directly into your system for maximum absorption.',
    duration: '5-10 minutes',
    recovery: 'No downtime',
    results: 'Many patients report increased energy within 24-72 hours',
    suitableFor: [
      'B12 deficiency',
      'Fatigue and low energy',
      'Vegetarians and vegans',
      'Digestive absorption issues'
    ],
    price: '£35',
    price_range: 'Single injection £35 | Course of 4: £120'
  },
  {
    id: 'telephone-gp-consultation',
    category: 'Private GP Services',
    title: 'Telephone GP Consultation',
    description: 'Convenient phone consultation with experienced GMC-registered doctors for medical advice, prescriptions, and sick notes.',
    benefits: [
      'Convenient phone consultation',
      'Medical advice and guidance',
      'Prescriptions if appropriate',
      'Sick notes available',
      'Follow-up recommendations',
      'No travel required',
      'Same day availability'
    ],
    process: 'Book your appointment online and receive a call from our doctor at your scheduled time. Discuss your concerns and receive professional medical advice.',
    duration: '15 minutes',
    recovery: 'Not applicable',
    results: 'Immediate medical advice and treatment plan',
    suitableFor: [
      'Non-emergency medical concerns',
      'Prescription renewals',
      'Sick note requirements',
      'Medical advice'
    ],
    price: '£49',
    price_range: 'Single consultation £49'
  },
  {
    id: 'classic-gp-appointment',
    category: 'Private GP Services',
    title: 'Classic GP Appointment',
    description: 'Comprehensive in-person examination with diagnosis, treatment plan, and specialist referrals if needed.',
    benefits: [
      'Comprehensive examination',
      'Diagnosis and treatment plan',
      'Prescriptions if needed',
      'Sick notes available',
      'Specialist referrals',
      '30 minute unhurried consultation',
      'Next day availability'
    ],
    process: 'Visit our clinic for a thorough examination. Our doctor will review your medical history, perform necessary examinations, and provide a comprehensive treatment plan.',
    duration: '30 minutes',
    recovery: 'Not applicable',
    results: 'Immediate diagnosis and treatment plan',
    suitableFor: [
      'General health concerns',
      'Physical examinations',
      'Complex medical issues',
      'Preventive care'
    ],
    price: '£150',
    price_range: 'Initial consultation £150 | Follow-up £100'
  },
  {
    id: 'same-day-urgent-gp',
    category: 'Private GP Services',
    title: 'Same Day Urgent GP',
    description: 'Priority same-day appointment for urgent health concerns with immediate treatment plans and fast-track referrals.',
    benefits: [
      'Same day appointment guaranteed',
      'Priority booking',
      'Urgent health concerns addressed',
      'Immediate treatment plan',
      'Fast-track referrals',
      'Emergency prescriptions',
      'Extended 30 minute consultation'
    ],
    process: 'Book online for same-day availability. Our doctor will prioritize your urgent concerns and provide immediate treatment recommendations.',
    duration: '30 minutes',
    recovery: 'Not applicable',
    results: 'Immediate care for urgent conditions',
    suitableFor: [
      'Urgent medical issues',
      'Acute symptoms',
      'Same-day care needs',
      'Emergency prescriptions'
    ],
    price: '£220',
    price_range: 'Single consultation £220'
  },
  {
    id: 'medical-report',
    category: 'Private GP Services',
    title: 'Medical Report',
    description: 'Professional medical reports for insurance, employment, travel, and legal purposes with 48-hour turnaround.',
    benefits: [
      'Insurance medical reports',
      'Fit-to-fly certificates',
      'Employment medicals',
      'Travel health certificates',
      'Legal medical reports',
      'Visa medical examinations',
      '48 hour turnaround'
    ],
    process: 'Submit your requirements online. Our doctor will review your medical history and prepare a comprehensive report for your specific needs.',
    duration: '48 hours turnaround',
    recovery: 'Not applicable',
    results: 'Professional medical documentation',
    suitableFor: [
      'Insurance claims',
      'Employment requirements',
      'Travel documentation',
      'Legal proceedings',
      'Visa applications'
    ],
    price: '£250',
    price_range: 'Single report £250'
  },
  {
    id: 'essential-blood-test',
    category: 'Blood Tests',
    title: 'Essential Health Check',
    description: 'Comprehensive blood test covering 40+ biomarkers for a complete health overview including organs, vitamins, and cholesterol.',
    benefits: [
      'Over 40 biomarkers tested',
      'Full blood count',
      'Liver and kidney function',
      'Cholesterol profile',
      'Vitamin D and B12 levels',
      'Thyroid function',
      'Diabetes screening',
      'Results in 48 hours'
    ],
    process: 'Quick 10-minute visit for blood collection by experienced phlebotomists. Samples analyzed in accredited laboratories.',
    duration: '10 minutes',
    recovery: 'No downtime',
    results: 'Comprehensive report within 48 hours',
    suitableFor: [
      'Annual health checks',
      'General wellness monitoring',
      'Preventive screening',
      'Health concerns'
    ],
    price: '£400',
    price_range: 'Single test £400'
  },
  {
    id: 'advanced-blood-test',
    category: 'Blood Tests',
    title: 'Advanced Health Screen',
    description: 'Extended blood panel with 60+ biomarkers including hormones, advanced cardiac markers, and nutritional analysis.',
    benefits: [
      'Over 60 biomarkers tested',
      'Hormone profiles',
      'Advanced cardiac markers',
      'Comprehensive vitamin panel',
      'Inflammation markers',
      'Metabolic screening',
      'Nutritional deficiencies',
      'Detailed doctor report'
    ],
    process: 'Professional blood draw at our clinic with results reviewed by experienced doctors.',
    duration: '15 minutes',
    recovery: 'No downtime',
    results: 'Detailed analysis within 48-72 hours',
    suitableFor: [
      'Comprehensive health assessment',
      'Hormone imbalances',
      'Fatigue investigation',
      'Sports performance'
    ],
    price: '£500',
    price_range: 'Single test £500'
  },
  {
    id: 'ultimate-blood-test',
    category: 'Blood Tests',
    title: 'Ultimate Health Screen',
    description: 'Most comprehensive blood analysis with 80+ biomarkers, genetic markers, and specialized testing for complete health insights.',
    benefits: [
      'Over 80 biomarkers tested',
      'Genetic health markers',
      'Cancer screening markers',
      'Complete hormone analysis',
      'Autoimmune screening',
      'Allergy panel',
      'Micronutrient analysis',
      'Executive health report'
    ],
    process: 'Comprehensive testing with personalized consultation to discuss results and health optimization strategies.',
    duration: '20 minutes',
    recovery: 'No downtime',
    results: 'Comprehensive report with consultation',
    suitableFor: [
      'Executive health checks',
      'Complex health issues',
      'Preventive medicine',
      'Health optimization'
    ],
    price: '£650',
    price_range: 'Single test £650 | Includes consultation'
  },
  {
    id: 'prescription-refill-standard',
    category: 'Prescription Services',
    title: 'Prescription Refill Service',
    description: 'Skip NHS queues with our private prescription refill service. GMC-registered doctors provide repeat prescriptions for existing medications.',
    benefits: [
      'Same-day prescription refills',
      'No NHS waiting times',
      'Electronic prescriptions',
      'Any UK pharmacy collection',
      'Auto-refill available',
      'Medication reviews included'
    ],
    process: 'Submit your current prescription online, our doctors review and issue electronic prescription within hours.',
    duration: 'Same day service',
    recovery: 'Not applicable',
    results: 'Prescription sent to your chosen pharmacy',
    suitableFor: [
      'Repeat prescriptions',
      'Regular medications',
      'Lost prescriptions',
      'NHS prescription transfers'
    ],
    price: '£35',
    price_range: 'Standard refill £35 | New consultation £85 | Urgent 2-hour service £110'
  },
  {
    id: 'prescription-premium-subscription',
    category: 'Prescription Services',
    title: 'Premium Prescription Subscription',
    description: 'Monthly subscription for unlimited prescription refills and consultations. Perfect for multiple medications.',
    benefits: [
      'Up to 4 refills per month',
      'One consultation included',
      'Priority service',
      'Medication reviews',
      'Auto-refill setup',
      'Dedicated support'
    ],
    process: 'Monthly subscription with automatic renewal. Cancel anytime.',
    duration: 'Monthly service',
    recovery: 'Not applicable',
    results: 'Unlimited access to prescription services',
    suitableFor: [
      'Multiple medications',
      'Chronic conditions',
      'Regular prescriptions',
      'Convenience seekers'
    ],
    price: '£50',
    price_range: '£50 per month | Up to 4 refills included'
  },
  {
    id: 'iv-therapy-energy-boost',
    category: 'IV Therapy',
    title: 'Energy Boost IV Drip',
    description: 'High-dose B vitamins and amino acids for instant energy and mental clarity. Celebrity-endorsed treatment.',
    benefits: [
      'Instant energy boost',
      'Mental clarity',
      'Improved focus',
      'Reduced fatigue',
      'Enhanced metabolism',
      '100% absorption'
    ],
    process: 'IV drip administered by qualified nurses in our luxury clinic. Relax in comfort for 45 minutes.',
    duration: '45 minutes',
    recovery: 'No downtime',
    results: 'Immediate energy boost lasting days',
    suitableFor: [
      'Fatigue',
      'Jet lag',
      'Busy professionals',
      'Pre-event preparation'
    ],
    price: '£250',
    price_range: 'Single session £250'
  },
  {
    id: 'iv-therapy-immunity',
    category: 'IV Therapy',
    title: 'Immunity IV Drip',
    description: 'High-dose vitamin C, zinc, and antioxidants to supercharge your immune system.',
    benefits: [
      'Enhanced immunity',
      'Faster recovery',
      'Antioxidant protection',
      'Reduced inflammation',
      'Illness prevention'
    ],
    process: 'IV infusion in comfortable setting with medical supervision.',
    duration: '45 minutes',
    recovery: 'No downtime',
    results: 'Boosted immunity for weeks',
    suitableFor: [
      'Frequent travelers',
      'Cold/flu season',
      'Stress periods',
      'Pre/post surgery'
    ],
    price: '£195',
    price_range: 'Single session £195'
  },
  {
    id: 'iv-therapy-nad-plus',
    category: 'IV Therapy',
    title: 'NAD+ Anti-Aging IV',
    description: 'Advanced NAD+ therapy for cellular regeneration, anti-aging, and cognitive enhancement.',
    benefits: [
      'Cellular regeneration',
      'Anti-aging effects',
      'Enhanced cognition',
      'DNA repair',
      'Increased energy',
      'Addiction recovery support'
    ],
    process: 'Slow IV infusion over 2-4 hours for optimal absorption.',
    duration: '2-4 hours',
    recovery: 'No downtime',
    results: 'Long-lasting cellular benefits',
    suitableFor: [
      'Anti-aging',
      'Cognitive enhancement',
      'Chronic fatigue',
      'Post-addiction recovery'
    ],
    price: '£450',
    price_range: 'Single session £450 | Course of 4: £1,600'
  },
  {
    id: 'weight-loss-mounjaro',
    category: 'Weight Loss',
    title: 'Mounjaro Weight Loss Programme',
    description: 'Medical weight loss with Mounjaro (Tirzepatide). Average 15-20% body weight loss with doctor supervision.',
    benefits: [
      '15-20% average weight loss',
      'Appetite suppression',
      'Improved blood sugar',
      'Cardiovascular benefits',
      'Doctor monitoring',
      'Lifestyle coaching included'
    ],
    process: 'Initial consultation, weekly injections, monthly check-ups with doctor.',
    duration: '3-6 month programme',
    recovery: 'Not applicable',
    results: 'Visible results from week 4',
    suitableFor: [
      'BMI over 27',
      'Weight-related health issues',
      'Failed diet attempts',
      'Diabetes risk'
    ],
    price: '£195',
    price_range: 'From £195/month | Includes medication and monitoring'
  },
  {
    id: 'mens-health-testosterone',
    category: "Men's Health",
    title: 'Testosterone Replacement Therapy',
    description: 'Comprehensive testosterone optimization program for energy, muscle mass, and vitality.',
    benefits: [
      'Increased energy',
      'Improved muscle mass',
      'Enhanced libido',
      'Better mood',
      'Reduced body fat',
      'Improved cognition'
    ],
    process: 'Blood tests, consultation, personalized treatment plan with ongoing monitoring.',
    duration: 'Ongoing treatment',
    recovery: 'Not applicable',
    results: 'Improvements within 4-6 weeks',
    suitableFor: [
      'Low testosterone',
      'Fatigue',
      'Reduced libido',
      'Men over 40'
    ],
    price: '£425',
    price_range: 'From £425/month | Includes medication and monitoring'
  },
  {
    id: 'erectile-dysfunction-treatment',
    category: "Men's Health",
    title: 'Erectile Dysfunction Treatment',
    description: 'Discreet, effective ED treatment with latest medications and therapies.',
    benefits: [
      'Proven medications',
      'Discreet service',
      'Same-day prescriptions',
      'Multiple treatment options',
      'Lifestyle advice'
    ],
    process: 'Online or in-person consultation, prescription issued same day.',
    duration: '30 minute consultation',
    recovery: 'Not applicable',
    results: 'Medication works within 30-60 minutes',
    suitableFor: [
      'Erectile dysfunction',
      'Performance anxiety',
      'Relationship issues'
    ],
    price: '£50',
    price_range: 'Consultation £50 | Medication from £5 per tablet'
  },
  {
    id: 'womens-health-hrt',
    category: "Women's Health",
    title: 'Hormone Replacement Therapy',
    description: 'Bioidentical hormone therapy for menopause symptoms and hormonal balance.',
    benefits: [
      'Hot flush relief',
      'Improved sleep',
      'Better mood',
      'Increased energy',
      'Bone protection',
      'Skin improvements'
    ],
    process: 'Hormone testing, consultation, personalized HRT plan with regular monitoring.',
    duration: 'Ongoing treatment',
    recovery: 'Not applicable',
    results: 'Symptom relief within 2-4 weeks',
    suitableFor: [
      'Menopause',
      'Perimenopause',
      'Hormonal imbalance',
      'Post-hysterectomy'
    ],
    price: '£395',
    price_range: 'Initial consultation £395 | Monthly treatment from £95'
  },
  {
    id: 'adhd-assessment',
    category: 'Mental Health',
    title: 'ADHD Assessment',
    description: 'Comprehensive ADHD assessment by specialist psychiatrists. Skip 5-year NHS waiting lists.',
    benefits: [
      'Expert psychiatrist assessment',
      '2-week results',
      'Detailed report',
      'Treatment recommendations',
      'Medication if appropriate',
      'Workplace support letters'
    ],
    process: '2-3 hour comprehensive assessment including clinical interview and diagnostic tools.',
    duration: '2-3 hours',
    recovery: 'Not applicable',
    results: 'Full report within 2 weeks',
    suitableFor: [
      'Suspected ADHD',
      'Concentration issues',
      'Hyperactivity',
      'Adults and children'
    ],
    price: '£1,800',
    price_range: 'Adult assessment £1,800 | Child assessment £2,200'
  },
  {
    id: 'autism-assessment',
    category: 'Mental Health',
    title: 'Autism Assessment',
    description: 'Gold-standard autism assessment by multidisciplinary team. Avoid NHS waiting lists.',
    benefits: [
      'Multidisciplinary team',
      'ADOS-2 assessment',
      'Comprehensive report',
      'Support recommendations',
      'Educational support',
      'Workplace adjustments'
    ],
    process: 'Multi-stage assessment including observation, interviews, and standardized tools.',
    duration: '4-6 hours over multiple sessions',
    recovery: 'Not applicable',
    results: 'Detailed report within 3 weeks',
    suitableFor: [
      'Suspected autism',
      'Social difficulties',
      'Sensory issues',
      'All ages'
    ],
    price: '£2,995',
    price_range: 'Full assessment £2,995'
  },
  {
    id: 'executive-health-screening',
    category: 'Executive Health',
    title: 'Executive Health Assessment',
    description: 'Comprehensive health screening for busy executives. Full-body MRI, cardiac assessment, 150+ biomarkers.',
    benefits: [
      'Full-body MRI scan',
      'Cardiac CT',
      '150+ blood biomarkers',
      'Cancer screening',
      'Lifestyle assessment',
      'Personalized health plan',
      'Follow-up consultation'
    ],
    process: 'Half-day comprehensive assessment with immediate results discussion.',
    duration: 'Half day',
    recovery: 'Not applicable',
    results: 'Same-day results with detailed report',
    suitableFor: [
      'Executives',
      'Health optimization',
      'Preventive screening',
      'Family history concerns'
    ],
    price: '£2,495',
    price_range: 'Standard £2,495 | Platinum £9,995 (includes genetics)'
  },
  {
    id: 'fertility-consultation',
    category: 'Fertility',
    title: 'Fertility Assessment',
    description: 'Comprehensive fertility testing and consultation for couples trying to conceive.',
    benefits: [
      'AMH and hormone testing',
      'Semen analysis',
      'Ultrasound scanning',
      'Expert consultation',
      'Treatment planning',
      'IVF preparation'
    ],
    process: 'Both partner assessment, testing, and consultation with fertility specialist.',
    duration: '2 hours',
    recovery: 'Not applicable',
    results: 'Results within 1 week',
    suitableFor: [
      'Trying to conceive',
      'Fertility concerns',
      'IVF preparation',
      'Recurrent miscarriage'
    ],
    price: '£1,500',
    price_range: 'Couple assessment £1,500 | IVF from £3,500'
  },
  {
    id: 'long-covid-clinic',
    category: 'Specialist Clinics',
    title: 'Long COVID Recovery Programme',
    description: 'Multidisciplinary approach to long COVID recovery with specialist doctors and therapists.',
    benefits: [
      'Specialist assessment',
      'Breathing rehabilitation',
      'Fatigue management',
      'Cognitive support',
      'Nutritional therapy',
      'Psychology support'
    ],
    process: 'Initial assessment followed by tailored recovery programme.',
    duration: '12-week programme',
    recovery: 'Gradual improvement',
    results: 'Progressive recovery over weeks',
    suitableFor: [
      'Post-COVID symptoms',
      'Chronic fatigue',
      'Brain fog',
      'Breathing difficulties'
    ],
    price: '£495',
    price_range: 'Initial assessment £495 | Full programme £2,495'
  },
  {
    id: 'skin-cancer-screening',
    category: 'Dermatology',
    title: 'Mole Mapping & Skin Cancer Screening',
    description: 'Advanced dermoscopy and AI-powered mole mapping for early skin cancer detection.',
    benefits: [
      'Full body mole mapping',
      'Dermoscopy examination',
      'AI analysis',
      'Dermatologist review',
      'Annual comparison',
      'Peace of mind'
    ],
    process: 'Photography of all moles, dermoscopy of suspicious lesions, expert review.',
    duration: '45 minutes',
    recovery: 'No downtime',
    results: 'Report within 48 hours',
    suitableFor: [
      'Multiple moles',
      'Family history',
      'Sun damage',
      'Changed moles'
    ],
    price: '£295',
    price_range: 'Single screening £295 | Annual monitoring £495'
  },
  {
    id: 'sleep-study',
    category: 'Sleep Medicine',
    title: 'Sleep Study & Insomnia Treatment',
    description: 'Home sleep study with specialist consultation for sleep disorders.',
    benefits: [
      'Home sleep study',
      'Sleep specialist consultation',
      'CPAP if needed',
      'CBT for insomnia',
      'Medication review',
      'Sleep hygiene plan'
    ],
    process: 'Take-home sleep monitoring device, data analysis, specialist consultation.',
    duration: 'Overnight study + consultation',
    recovery: 'Not applicable',
    results: 'Results within 3 days',
    suitableFor: [
      'Insomnia',
      'Sleep apnea',
      'Snoring',
      'Daytime fatigue'
    ],
    price: '£395',
    price_range: 'Basic study £395 | Advanced study £650'
  },
  {
    id: 'medical-reports-insurance',
    category: 'Medical Reports',
    title: 'Medical Reports & Certificates',
    description: 'Professional medical reports for insurance, employment, travel, and legal purposes.',
    benefits: [
      'Insurance reports',
      'Fit to fly certificates',
      'Employment medicals',
      'Visa medicals',
      'Legal reports',
      'Same-day service available'
    ],
    process: 'Doctor assessment and report preparation.',
    duration: '30-60 minutes',
    recovery: 'Not applicable', 
    results: '24-48 hour turnaround',
    suitableFor: [
      'Insurance claims',
      'Pre-employment',
      'Travel requirements',
      'Legal cases'
    ],
    price: '£75',
    price_range: 'Simple certificate £45 | Detailed report £350'
  }
];

// FAQ data for common questions
export const serviceFAQs = [
  {
    question: 'How do I know which treatment is right for me?',
    answer: 'We recommend booking a consultation with our medical professionals who will assess your individual needs and recommend the most suitable treatment options for your specific concerns and goals.'
  },
  {
    question: 'Are your treatments safe?',
    answer: 'Yes, all our treatments are performed by qualified healthcare professionals using approved methods and high-quality products. We prioritize patient safety and follow strict medical protocols.'
  },
  {
    question: 'How much do treatments cost?',
    answer: 'Treatment costs vary depending on the specific service and individual requirements. We offer personalized quotes during consultations to ensure transparent pricing tailored to your treatment plan.'
  },
  {
    question: 'Do you offer payment plans?',
    answer: 'Please discuss payment options during your consultation. We strive to make our treatments accessible and can discuss various payment arrangements.'
  },
  {
    question: 'How do I book an appointment?',
    answer: 'You can book an appointment by contacting us through WhatsApp, where our team will assist you in scheduling a convenient time for your visit.'
  }
];