import { MedicalHistoryState, ConversationPhase } from './types';

/**
 * Determines the consultation stage (1-3) based on the conversation state
 * 1 = Initial Assessment
 * 2 = Symptom Details  
 * 3 = Recommendations
 */
export function getConsultationStage(state: MedicalHistoryState | undefined): number {
  if (!state) {
    return 1; // Default to Initial Assessment
  }

  // If in greeting or just started
  if (state.phase === 'greeting' || !state.chiefComplaint) {
    return 1;
  }

  // If we're in history taking phase
  if (state.phase === 'history_taking') {
    // Check progress through sections
    const completedSections = state.completedSections || [];
    const answeredCount = Object.keys(state.answeredQuestions || {}).length;
    
    // Initial Assessment: Getting chief complaint and initial details
    if (answeredCount <= 3 && state.currentSection === 'PC') {
      return 1;
    }
    
    // Symptom Details: Gathering detailed history
    if (answeredCount > 3 || completedSections.length > 0 || 
        (state.currentSection && state.currentSection !== 'PC')) {
      return 2;
    }
    
    return 1; // Default to initial assessment
  }

  // If we're in analysis or advice phase (recommendations)
  if (state.phase === 'analysis' || state.phase === 'advice' || state.phase === 'booking') {
    return 3;
  }

  // Red flag detected - this is still part of assessment
  if (state.phase === 'red_flag_detected') {
    return 1;
  }

  // Default based on question progress
  const totalQuestions = state.answeredQuestions ? Object.keys(state.answeredQuestions).length : 0;
  const remainingQuestions = state.remainingQuestions ? state.remainingQuestions.length : 0;
  
  if (totalQuestions === 0) {
    return 1; // Just starting
  } else if (remainingQuestions > 0) {
    return 2; // Gathering details
  } else {
    return 3; // Ready for recommendations
  }
}

/**
 * Get a descriptive label for the current stage
 */
export function getStageLabel(stage: number): string {
  switch (stage) {
    case 1:
      return 'Initial Assessment';
    case 2:
      return 'Symptom Details';
    case 3:
      return 'Recommendations';
    default:
      return 'Initial Assessment';
  }
}

/**
 * Check if conversation should transition to next stage
 */
export function shouldTransitionStage(
  currentStage: number,
  state: MedicalHistoryState
): { shouldTransition: boolean; newStage: number } {
  const calculatedStage = getConsultationStage(state);
  
  if (calculatedStage > currentStage) {
    return { shouldTransition: true, newStage: calculatedStage };
  }
  
  return { shouldTransition: false, newStage: currentStage };
}