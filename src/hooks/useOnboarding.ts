import { useState } from 'react'
import { useAppSelector, useAppDispatch } from '@/store/hooks'
import { saveProfile } from '@/store/profileSlice'
import { inferBaseline, calculateConfidence } from '@/lib/confidence'
import type { FitProfile, BodyShape, FitPreference, Gender } from '@/types/sizewise'
import type { QuizAnswers } from '@/components/sizewise/FitQuiz/types'

type OnboardingStep = 'idle' | 'welcome' | 'quiz' | 'ready'

export function useOnboarding() {
  const dispatch = useAppDispatch()
  const profile = useAppSelector((s) => s.profile.profile)
  const onboardingSkipped = useAppSelector((s) => s.profile.onboardingSkipped)

  const shouldShowOnboarding = !profile && !onboardingSkipped

  const [step, setStep] = useState<OnboardingStep>(shouldShowOnboarding ? 'welcome' : 'idle')
  const [quizInitialStep, setQuizInitialStep] = useState(1)
  const [completedProfile, setCompletedProfile] = useState<FitProfile | null>(null)

  function startQuiz(initialStep = 1) {
    setQuizInitialStep(initialStep)
    setStep('quiz')
  }

  function handleQuizComplete(answers: QuizAnswers) {
    const newProfile: FitProfile = {
      version: 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      quizCompleted: true,
      gender: (answers.gender as Gender) ?? 'women',
      heightCm: answers.heightCm,
      weightKg: answers.weightKg,
      bodyShape: (answers.bodyShape as BodyShape) ?? 'unsure',
      fitPreference: (answers.fitPreference as FitPreference) ?? 'regular',
      measurements: {
        bustCm: null, waistCm: null, hipsCm: null, shoulderCm: null,
        inseamCm: null, footLengthCm: null, footWidthCm: null,
      },
      baseline: { topsAlpha: null, bottomsAlpha: null, usTopSize: null, euTopSize: null, shoeUs: null, shoeEu: null },
      confidence: 0,
      fitHistory: [],
      shareToken: null,
    }
    const baseline = inferBaseline(newProfile)
    const confidence = calculateConfidence({ ...newProfile, baseline })
    const finalProfile = { ...newProfile, baseline, confidence }
    dispatch(saveProfile(finalProfile))
    setCompletedProfile(finalProfile)
    setStep('ready')
  }

  function closeOnboarding() {
    setStep('idle')
    setCompletedProfile(null)
  }

  return {
    step,
    quizInitialStep,
    completedProfile,
    startQuiz,
    handleQuizComplete,
    closeOnboarding,
    setStep,
  }
}
