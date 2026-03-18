import { useState } from 'react'
import type { Gender, BodyShape, FitPreference } from '@/types/sizewise'
import type { QuizAnswers } from './types'
import Q1Gender from './Q1Gender'
import Q2Height from './Q2Height'
import Q3Weight from './Q3Weight'
import Q4BodyShape from './Q4BodyShape'
import Q5FitPreference from './Q5FitPreference'

interface Props {
  onComplete: (answers: QuizAnswers) => void
  onBack: () => void
  initialStep?: number
}

const TOTAL = 5

export default function FitQuiz({ onComplete, onBack, initialStep = 1 }: Props) {
  const [step, setStep] = useState(initialStep)
  const [answers, setAnswers] = useState<QuizAnswers>({
    gender: null,
    heightCm: null,
    weightKg: null,
    bodyShape: null,
    fitPreference: null,
  })

  function next() {
    if (step < TOTAL) setStep(step + 1)
    else complete()
  }

  function back() {
    if (step > 1) setStep(step - 1)
    else onBack()
  }

  function complete() {
    onComplete(answers)
  }

  const canContinue = (): boolean => {
    if (step === 1) return answers.gender !== null
    if (step === 2) return answers.heightCm !== null
    if (step === 3) return true // optional
    if (step === 4) return answers.bodyShape !== null
    if (step === 5) return answers.fitPreference !== null
    return false
  }

  const circumference = 2 * Math.PI * 22
  const filled = (step / TOTAL) * circumference

  return (
    <div
      data-el="quiz-overlay"
      style={{
        position: 'fixed',
        inset: 0,
        background: 'var(--sw-sand)',
        zIndex: 200,
        display: 'flex',
        flexDirection: 'column',
        fontFamily: 'var(--sw-font-sans)',
      }}
    >
      {/* Progress bar */}
      <div
        data-el="quiz-progress"
        style={{ padding: '16px 20px 0', display: 'flex', alignItems: 'center', gap: '12px' }}
      >
        <button
          onClick={back}
          aria-label="Go back"
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--sw-ink-2)', fontSize: '20px', padding: '8px', minHeight: '44px', minWidth: '44px' }}
        >
          ←
        </button>
        <div style={{ flex: 1, height: '3px', background: 'var(--sw-sand-3)', borderRadius: 'var(--sw-radius-pill)', overflow: 'hidden' }}>
          <div
            style={{
              height: '100%',
              width: `${(step / TOTAL) * 100}%`,
              background: 'var(--sw-accent)',
              borderRadius: 'var(--sw-radius-pill)',
              transition: 'width 0.3s ease',
            }}
          />
        </div>
        <div style={{ position: 'relative', width: '48px', height: '48px', flexShrink: 0 }}>
          <svg viewBox="0 0 48 48" width="48" height="48" aria-hidden="true" style={{ transform: 'rotate(-90deg)' }}>
            <circle cx="24" cy="24" r="22" fill="none" stroke="var(--sw-sand-3)" strokeWidth="3" />
            <circle
              cx="24" cy="24" r="22"
              fill="none"
              stroke="var(--sw-accent)"
              strokeWidth="3"
              strokeDasharray={`${filled} ${circumference}`}
              strokeLinecap="round"
            />
          </svg>
          <span style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: 600, color: 'var(--sw-ink)' }}>
            {step}/{TOTAL}
          </span>
        </div>
      </div>

      {/* Question content */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '24px 20px 0' }}>
        {step === 1 && (
          <Q1Gender
            value={answers.gender as Gender | null}
            onChange={(v) => setAnswers({ ...answers, gender: v })}
          />
        )}
        {step === 2 && (
          <Q2Height
            value={answers.heightCm}
            onChange={(v) => setAnswers({ ...answers, heightCm: v })}
          />
        )}
        {step === 3 && (
          <Q3Weight
            value={answers.weightKg}
            onChange={(v) => setAnswers({ ...answers, weightKg: v })}
            onSkip={() => { setAnswers({ ...answers, weightKg: null }); next() }}
          />
        )}
        {step === 4 && (
          <Q4BodyShape
            value={answers.bodyShape as BodyShape | null}
            onChange={(v) => setAnswers({ ...answers, bodyShape: v })}
            onSkip={() => { setAnswers({ ...answers, bodyShape: 'unsure' }); next() }}
          />
        )}
        {step === 5 && (
          <Q5FitPreference
            value={answers.fitPreference as FitPreference | null}
            onChange={(v) => setAnswers({ ...answers, fitPreference: v })}
          />
        )}
      </div>

      {/* Bottom actions */}
      <div style={{ padding: '20px', paddingBottom: 'calc(20px + env(safe-area-inset-bottom))' }}>
        <button
          onClick={next}
          disabled={!canContinue()}
          style={{
            width: '100%',
            height: '52px',
            borderRadius: 'var(--sw-radius-sm)',
            border: 'none',
            background: canContinue() ? 'var(--sw-accent)' : 'var(--sw-sand-3)',
            color: canContinue() ? 'var(--sw-white)' : 'var(--sw-ink-3)',
            fontSize: '16px',
            fontWeight: 500,
            fontFamily: 'var(--sw-font-sans)',
            cursor: canContinue() ? 'pointer' : 'not-allowed',
            transition: 'var(--sw-transition)',
          }}
        >
          {step === TOTAL ? 'Build my profile →' : 'Continue →'}
        </button>
      </div>
    </div>
  )
}
