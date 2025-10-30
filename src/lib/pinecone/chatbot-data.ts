// Comprehensive data for The Wellness general chatbot
// This is separate from AI Doctor medical data

export interface ChatbotDocument {
  id: string;
  category: string;
  title: string;
  content: string;
  keywords: string[];
  metadata?: Record<string, any>;
}

export const chatbotDocuments: ChatbotDocument[] = [
  // Company Overview
  {
    id: 'company-overview',
    category: 'company',
    title: 'About The Wellness',
    content: `The Wellness is a premier health and wellness clinic in Chelsea, London. We offer a comprehensive range of medical services, treatments, and health optimization programs. Our clinic combines cutting-edge medical technology with personalized care to help our clients achieve optimal health and wellbeing. We specialize in preventive medicine, aesthetic treatments, hormone optimization, mental health support, and executive health assessments.`,
    keywords: ['about', 'wellness', 'clinic', 'chelsea', 'london', 'health', 'medical'],
  },
  {
    id: 'company-mission',
    category: 'company',
    title: 'Our Mission and Values',
    content: `Our mission at The Wellness is to empower individuals to take control of their health through personalized, evidence-based medicine. We believe in preventive care, early detection, and comprehensive health optimization. Our values include: excellence in medical care, patient-centered approach, confidentiality and privacy, cutting-edge technology, and holistic wellbeing.`,
    keywords: ['mission', 'values', 'philosophy', 'approach', 'care'],
  },
  {
    id: 'location-hours',
    category: 'company',
    title: 'Location and Opening Hours',
    content: `The Wellness is located in Chelsea, London. We are open Monday to Friday from 9:00 AM to 7:00 PM, and Saturday from 9:00 AM to 5:00 PM. We are closed on Sundays. Same-day appointments are often available. Our address is in the heart of Chelsea, easily accessible by public transport and with parking available nearby.`,
    keywords: ['location', 'address', 'hours', 'opening', 'times', 'schedule', 'chelsea'],
  },

  // Services Overview
  {
    id: 'services-overview',
    category: 'services',
    title: 'Our Services',
    content: `We offer a wide range of services including: Private GP consultations, Blood tests and health screenings, IV therapy and vitamin injections, Weight loss programs (Mounjaro, Wegovy, Ozempic), Hormone replacement therapy (HRT), Men's health services, Women's health services, Mental health support, ADHD and autism assessments, Executive health checks, Fertility and IVF services, Long COVID treatment, Skin cancer screening, Sleep studies, PRP treatments, and more.`,
    keywords: ['services', 'treatments', 'offer', 'available', 'provide'],
  },

  // Pricing Information
  {
    id: 'pricing-general',
    category: 'pricing',
    title: 'General Pricing Information',
    content: `Our pricing is transparent and competitive. We offer various payment options including pay-per-service and membership packages. First-time customers may be eligible for a 10% discount on selected treatments. We accept major credit cards and offer payment plans for certain services. Prices vary by service - from £35 for vitamin injections to comprehensive executive health packages. Contact us for detailed pricing or custom packages.`,
    keywords: ['price', 'cost', 'fee', 'payment', 'discount', 'offer'],
  },

  // Booking Process
  {
    id: 'booking-process',
    category: 'booking',
    title: 'How to Book',
    content: `Booking an appointment is easy. You can book online through our website, call us directly, or message us on WhatsApp. For urgent appointments, we offer same-day services. New patients will need to complete a brief medical history form. We recommend booking in advance for specialized services like ADHD assessments or executive health checks. Cancellations can be made up to 24 hours before your appointment.`,
    keywords: ['book', 'appointment', 'schedule', 'booking', 'reserve'],
  },

  // Blood Tests
  {
    id: 'blood-tests-detail',
    category: 'services',
    title: 'Blood Tests and Health Screenings',
    content: `We offer comprehensive blood testing services from basic health checks to advanced biomarker analysis. Essential Health Check (£400) includes 40+ biomarkers, Advanced Health Screen (£500) includes 60+ biomarkers, and Ultimate Health Screen (£650) includes 80+ biomarkers. Tests cover hormones, vitamins, minerals, cholesterol, liver function, kidney function, thyroid, inflammation markers, and more. Results typically available within 48 hours with detailed interpretation by our doctors.`,
    keywords: ['blood', 'test', 'screening', 'biomarker', 'health check', 'analysis'],
  },

  // IV Therapy
  {
    id: 'iv-therapy-detail',
    category: 'services',
    title: 'IV Therapy and Vitamin Drips',
    content: `Our IV therapy services deliver vitamins, minerals, and nutrients directly into your bloodstream for maximum absorption. Popular drips include: Myers' Cocktail (£195), Energy Boost (£175), Immunity Shield (£225), Beauty Glow (£275), Hangover Recovery (£175), Athletic Performance (£255), NAD+ Anti-Aging (£450), Weight Loss Support (£195), Custom Blend (£350). Each session takes 30-60 minutes in our comfortable treatment rooms. Our medical team will recommend the best drip based on your needs.`,
    keywords: ['iv', 'drip', 'vitamin', 'therapy', 'infusion', 'nad+', 'energy', 'immunity'],
  },

  // Weight Loss
  {
    id: 'weight-loss-programs',
    category: 'services',
    title: 'Medical Weight Loss Programs',
    content: `We offer medically supervised weight loss programs using the latest GLP-1 medications. Mounjaro programme starts from £195/month, Wegovy from £350/month, and Ozempic from £500/month. All programs include initial consultation, regular monitoring, nutritional guidance, and ongoing support. These medications have shown significant results in clinical trials. Our doctors will assess your suitability and create a personalized plan.`,
    keywords: ['weight', 'loss', 'mounjaro', 'wegovy', 'ozempic', 'glp-1', 'diet'],
  },

  // Men's Health
  {
    id: 'mens-health-services',
    category: 'services',
    title: "Men's Health and Testosterone",
    content: `Our men's health services address common concerns including low testosterone, erectile dysfunction, and general wellness. Testosterone Replacement Therapy starts from £425/month with regular monitoring. ED consultation £50 with various treatment options available. Men's Health Check £495 includes comprehensive hormone panel, PSA, cardiovascular markers, and more. We provide discrete, professional care in a comfortable environment.`,
    keywords: ['mens', 'health', 'testosterone', 'trt', 'erectile', 'dysfunction', 'ed', 'male'],
  },

  // Women's Health
  {
    id: 'womens-health-services',
    category: 'services',
    title: "Women's Health and HRT",
    content: `Comprehensive women's health services including hormone replacement therapy, menopause management, and wellness checks. HRT consultation £395 with monthly treatment from £95. Women's Health Check £425 includes hormone panel, thyroid, vitamins, and specific female health markers. We specialize in bio-identical hormones and personalized treatment plans for perimenopause and menopause symptoms.`,
    keywords: ['womens', 'health', 'hrt', 'hormone', 'menopause', 'female', 'perimenopause'],
  },

  // Mental Health
  {
    id: 'mental-health-services',
    category: 'services',
    title: 'Mental Health and ADHD/Autism',
    content: `Professional mental health support including therapy, psychiatry, and specialized assessments. Therapy sessions £80, Psychiatrist consultation £150. ADHD assessment £1,800 includes comprehensive evaluation, QB test, and detailed report. Autism assessment £2,995 with full diagnostic evaluation. We also treat anxiety, depression, and other mental health conditions with both therapy and medication options.`,
    keywords: ['mental', 'health', 'adhd', 'autism', 'therapy', 'psychiatrist', 'anxiety', 'depression'],
  },

  // PRP Treatments
  {
    id: 'prp-treatments',
    category: 'services',
    title: 'PRP (Platelet-Rich Plasma) Treatments',
    content: `PRP therapy uses your own blood platelets to stimulate healing and regeneration. Hair restoration from £395 (3-4 sessions recommended for best results). Vampire Facial £415 for skin rejuvenation. Joint treatment £650 for arthritis and injuries. PRP is natural, safe, and effective with minimal downtime. Results typically visible after 3-6 months.`,
    keywords: ['prp', 'platelet', 'plasma', 'hair', 'vampire', 'facial', 'joint'],
  },

  // Private GP
  {
    id: 'private-gp-services',
    category: 'services',
    title: 'Private GP Services',
    content: `Fast access to experienced GPs without NHS waiting times. Telephone consultation £49 (15 minutes), Classic appointment £150 (30 minutes), Same day urgent £220. Services include prescriptions, referrals, sick notes, travel vaccinations, and general medical care. Medical reports and letters from £250. All consultations are confidential with same-day availability.`,
    keywords: ['gp', 'doctor', 'consultation', 'private', 'appointment', 'prescription'],
  },

  // Executive Health
  {
    id: 'executive-health',
    category: 'services',
    title: 'Executive Health Assessments',
    content: `Comprehensive health assessments for executives and high-performers. Standard assessment £2,495 includes full medical examination, extensive blood work, ECG, body composition, and lifestyle review. Platinum package £9,995 includes genetic testing, advanced imaging, and yearly follow-ups. Perfect for busy professionals wanting proactive health management.`,
    keywords: ['executive', 'health', 'assessment', 'check', 'comprehensive', 'screening'],
  },

  // First Time Customer
  {
    id: 'first-time-discount',
    category: 'offers',
    title: 'First Time Customer Discount',
    content: `New to The Wellness? We offer a 10% discount for first-time customers on selected treatments. This applies to many of our services including IV therapy, blood tests, and consultations. Simply mention you're a new customer when booking. Some exclusions apply to specialized services. Our team will be happy to explain which services are eligible for the discount.`,
    keywords: ['first', 'time', 'new', 'customer', 'discount', '10%', 'offer'],
  },

  // Contact Information
  {
    id: 'contact-info',
    category: 'contact',
    title: 'Contact Information',
    content: `Multiple ways to reach us: Phone for appointments and inquiries, WhatsApp for quick questions and booking (+44 7961 280835), Email for general inquiries. Our reception team is available during opening hours to assist you. For urgent medical matters outside hours, we recommend contacting NHS 111 or attending A&E if necessary.`,
    keywords: ['contact', 'phone', 'whatsapp', 'email', 'reach', 'call'],
  },

  // FAQs
  {
    id: 'faq-insurance',
    category: 'faq',
    title: 'Do you accept insurance?',
    content: `We are a private clinic and most services are self-pay. However, we can provide detailed receipts that you may be able to submit to your insurance company for reimbursement, depending on your policy. Some corporate health insurance plans do cover our services. We recommend checking with your insurance provider before booking.`,
    keywords: ['insurance', 'coverage', 'payment', 'reimbursement'],
  },
  {
    id: 'faq-results',
    category: 'faq',
    title: 'How quickly can I get test results?',
    content: `Most blood test results are available within 48 hours. Some specialized tests may take 3-5 days. We provide results through our secure portal with detailed explanations. For urgent results, we offer express processing for an additional fee. Your doctor will contact you directly if any results require immediate attention.`,
    keywords: ['results', 'test', 'blood', 'time', 'how long'],
  },
  {
    id: 'faq-qualifications',
    category: 'faq',
    title: 'What are your doctors qualifications?',
    content: `All our doctors are GMC registered with extensive experience in their specialties. Our team includes GPs, consultants, and specialists in various fields. Many have additional qualifications in functional medicine, hormone optimization, and aesthetic medicine. You can request information about specific practitioners when booking.`,
    keywords: ['doctor', 'qualification', 'gmc', 'experience', 'specialist'],
  },
  {
    id: 'faq-confidentiality',
    category: 'faq',
    title: 'Is my information confidential?',
    content: `Absolutely. We maintain strict patient confidentiality in line with GMC guidelines and GDPR regulations. Your medical information is never shared without your explicit consent, except where legally required. We use secure systems for storing patient data and all staff sign confidentiality agreements.`,
    keywords: ['confidential', 'privacy', 'gdpr', 'data', 'information'],
  },
  {
    id: 'faq-parking',
    category: 'faq',
    title: 'Is parking available?',
    content: `There is metered street parking available near our Chelsea clinic. Several car parks are within walking distance. We're also easily accessible by public transport - the nearest tube stations are Sloane Square and South Kensington. We recommend allowing extra time for parking during peak hours.`,
    keywords: ['parking', 'car', 'transport', 'location', 'access'],
  },
];

// Additional FAQ data that can be ingested
export const additionalFAQs = [
  {
    question: "What should I bring to my first appointment?",
    answer: "Please bring photo ID, any relevant medical records or test results, a list of current medications, and your payment method. New patients should arrive 10 minutes early to complete paperwork."
  },
  {
    question: "Can I book same-day appointments?",
    answer: "Yes, we often have same-day availability for GP consultations and certain treatments. Call us or check online for availability. Urgent appointments incur an additional fee."
  },
  {
    question: "Do you offer virtual consultations?",
    answer: "Yes, we offer video and telephone consultations for suitable cases. These are ideal for follow-ups, prescription renewals, and initial assessments. Some services require in-person visits."
  },
  {
    question: "What's included in a health check?",
    answer: "Our health checks include comprehensive blood tests, physical examination, body composition analysis, cardiovascular assessment, and a detailed consultation to discuss results and recommendations."
  },
  {
    question: "How do weight loss medications work?",
    answer: "GLP-1 medications like Mounjaro and Wegovy work by regulating appetite and blood sugar. They slow gastric emptying and increase feelings of fullness, leading to reduced calorie intake and weight loss."
  },
  {
    question: "Is hormone therapy safe?",
    answer: "When prescribed and monitored by qualified doctors, hormone therapy is safe and effective. We use bio-identical hormones and regular monitoring to ensure optimal and safe treatment."
  },
  {
    question: "What age groups do you treat?",
    answer: "We primarily treat adults aged 18 and over. Some services like ADHD assessments are available from age 16 with parental consent. We can recommend pediatric specialists if needed."
  },
  {
    question: "Can I get prescriptions from The Wellness?",
    answer: "Yes, our doctors can prescribe medications following appropriate consultation. We offer both NHS and private prescriptions. Prescription refills are available for established patients."
  },
  {
    question: "What's the difference between your blood test packages?",
    answer: "Essential covers basic health markers, Advanced includes hormones and vitamins, Ultimate provides comprehensive analysis including specialized markers. Our team can help you choose the right package."
  },
  {
    question: "Do you offer corporate services?",
    answer: "Yes, we provide corporate wellness programs including executive health checks, on-site services, and employee wellness initiatives. Contact us for customized corporate packages."
  }
];