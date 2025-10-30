export interface AssessmentForm {
  id: string
  package_code: string
  package_name: string
  package_features: string[]
  package_price: string
  created_at: string
  updated_at: string
}

export interface AssessmentResponse {
  id: string
  form_id: string
  booking_id?: string
  patient_name: string
  patient_email: string
  patient_phone?: string
  patient_address: string

  // MRI Safety Questions
  mri_previous: boolean | null
  mri_metal_work: boolean | null
  mri_pacemaker: boolean | null
  mri_metal_details?: string

  // MRI Scheduling
  mri_date?: string
  mri_time?: string

  // Microbiome Kit
  microbiome_kit_address: string
  microbiome_kit_notes?: string
  microbiome_kit_delivery_date?: string

  // Blood Test Scheduling
  blood_test_same_day: boolean | null
  blood_test_date?: string
  blood_test_time?: string

  // Follow-up
  follow_up_months: number | null

  // Progress Tracking
  completed: boolean
  current_step: number

  created_at: string
  updated_at: string
}

export interface AssessmentStep {
  id: number
  title: string
  component: string
  required: boolean
}

export const ASSESSMENT_STEPS: AssessmentStep[] = [
  { id: 0, title: 'Welcome', component: 'WelcomePage', required: true },
  { id: 1, title: 'Package Overview', component: 'PackageInfoPage', required: true },
  { id: 2, title: 'MRI Safety', component: 'MRISafetyPage', required: true },
  { id: 3, title: 'Microbiome Kit', component: 'MicrobiomeKitPage', required: true },
  { id: 4, title: 'Kit Delivery', component: 'MicrobiomeDeliveryPage', required: true },
  { id: 5, title: 'MRI Information', component: 'MRITimingPage', required: false },
  { id: 6, title: 'MRI Scheduling', component: 'MRISchedulingPage', required: true },
  { id: 7, title: 'Blood Test', component: 'BloodTestPage', required: true },
  { id: 8, title: 'Consultation', component: 'ConsultationInfoPage', required: false },
  { id: 9, title: 'Follow-up', component: 'FollowUpPage', required: true },
  { id: 10, title: 'Complete', component: 'CompletionPage', required: false }
]

export interface CreateAssessmentFormInput {
  package_code: string
  package_name: string
  package_features: string[]
  package_price: string
}

export interface UpdateAssessmentResponseInput extends Partial<Omit<AssessmentResponse, 'id' | 'form_id' | 'created_at' | 'updated_at'>> {
  current_step?: number
  completed?: boolean
}
