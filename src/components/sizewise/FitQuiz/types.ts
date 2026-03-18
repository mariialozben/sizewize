import type { Gender, BodyShape, FitPreference } from '@/types/sizewise'

export interface QuizAnswers {
  gender: Gender | null
  heightCm: number | null
  weightKg: number | null
  bodyShape: BodyShape | null
  fitPreference: FitPreference | null
}

export interface FitQuizProps {
  onComplete: (answers: QuizAnswers) => void
  onBack: () => void
}
