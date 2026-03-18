import { useState, useEffect, useRef } from 'react'
import { useAppDispatch } from '@/store/hooks'
import { addFitRecord } from '@/store/profileSlice'
import type { BrandData, Category, Gender, FitProfile, RecommendationResult, FitOutcome } from '@/types/sizewise'
import { calculateConfidence } from '@/lib/confidence'

interface Props {
  open: boolean
  onClose: () => void
  triggerRef: React.RefObject<HTMLButtonElement | null>
  brand: BrandData
  category: Category
  gender: Gender
  profile: FitProfile
  result: RecommendationResult
}

const OUTCOME_OPTIONS: { value: FitOutcome; label: string; icon: string }[] = [
  { value: 'fits', label: 'Fits great', icon: '✓' },
  { value: 'too_big', label: 'Too big', icon: '←' },
  { value: 'too_small', label: 'Too small', icon: '→' },
  { value: 'wrong', label: 'Completely wrong', icon: '✗' },
]

const BODY_AREA_CHIPS = [
  'Shoulders: great', 'Shoulders: too wide', 'Shoulders: narrow',
  'Length: perfect', 'Length: too short', 'Length: too long',
  'Chest: great', 'Chest: too tight', 'Chest: too loose',
  'Waist: great', 'Waist: too tight', 'Waist: too loose',
]

export default function FitFeedbackSheet({ open, onClose, triggerRef, brand, category, gender, profile, result }: Props) {
  const dispatch = useAppDispatch()
  const [step, setStep] = useState<1 | 2 | 3>(1)
  const [outcome, setOutcome] = useState<FitOutcome | null>(null)
  const [selectedChips, setSelectedChips] = useState<string[]>([])
  const [newConfidence, setNewConfidence] = useState(result.confidence)
  const sheetRef = useRef<HTMLDivElement>(null)

  function handleClose() {
    setStep(1)
    setOutcome(null)
    setSelectedChips([])
    onClose()
  }

  useEffect(() => {
    if (open && sheetRef.current) {
      const focusable = sheetRef.current.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      )
      focusable[0]?.focus()
    }
  }, [open, step])

  useEffect(() => {
    if (!open) {
      triggerRef.current?.focus()
    }
  }, [open, triggerRef])

  function handleOutcomeSelect(o: FitOutcome) {
    setOutcome(o)
    setStep(2)
  }

  function handleSave() {
    if (!outcome) return
    const confidenceBefore = result.confidence
    const newRecord = {
      id: crypto.randomUUID(),
      timestamp: new Date().toISOString(),
      brandId: brand.id,
      brandName: brand.name,
      category,
      gender,
      recommendedSize: result.primaryAlpha,
      triedSize: result.primaryAlpha,
      outcome,
      bodyAreaNotes: selectedChips,
      confidenceBefore,
      confidenceAfter: 0,
    }
    const updatedProfile = { ...profile, fitHistory: [...profile.fitHistory, { ...newRecord, confidenceAfter: 0 }] }
    const newConf = calculateConfidence(updatedProfile)
    newRecord.confidenceAfter = newConf
    dispatch(addFitRecord(newRecord))
    setNewConfidence(newConf)
    setStep(3)
  }

  function toggleChip(chip: string) {
    setSelectedChips((prev) =>
      prev.includes(chip) ? prev.filter((c) => c !== chip) : [...prev, chip]
    )
  }

  if (!open) return null

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={handleClose}
        style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', zIndex: 300 }}
      />

      {/* Sheet */}
      <div
        ref={sheetRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="feedback-title"
        data-el="fit-feedback-sheet"
        style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 301,
          background: 'var(--sw-white)',
          borderRadius: 'var(--sw-radius) var(--sw-radius) 0 0',
          padding: '24px 20px',
          paddingBottom: 'calc(24px + env(safe-area-inset-bottom))',
          maxHeight: '90dvh',
          overflowY: 'auto',
          fontFamily: 'var(--sw-font-sans)',
        }}
      >
        {/* Close button */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 id="feedback-title" style={{ fontSize: '18px', fontWeight: 600, color: 'var(--sw-ink)', fontFamily: 'var(--sw-font-sans)' }}>
            {step === 1 && 'How did it fit?'}
            {step === 2 && 'Any specific notes?'}
            {step === 3 && 'Saved to your fit memory ✓'}
          </h2>
          <button
            onClick={handleClose}
            aria-label="Close feedback"
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--sw-ink-2)', fontSize: '20px', padding: '8px', minHeight: '44px', minWidth: '44px' }}
          >
            ×
          </button>
        </div>

        {step === 1 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {OUTCOME_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() => handleOutcomeSelect(opt.value)}
                style={{
                  width: '100%',
                  minHeight: '56px',
                  borderRadius: 'var(--sw-radius-sm)',
                  border: '1.5px solid var(--sw-sand-3)',
                  background: 'transparent',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '0 16px',
                  cursor: 'pointer',
                  fontSize: '15px',
                  color: 'var(--sw-ink)',
                  fontFamily: 'var(--sw-font-sans)',
                  fontWeight: 500,
                  transition: 'var(--sw-transition)',
                }}
              >
                <span style={{ fontSize: '18px', color: opt.value === 'fits' ? 'var(--sw-green)' : opt.value === 'wrong' ? 'var(--sw-red)' : 'var(--sw-ink-2)' }}>
                  {opt.icon}
                </span>
                {opt.label}
              </button>
            ))}
            <button
              onClick={handleClose}
              style={{ marginTop: '8px', background: 'none', border: 'none', color: 'var(--sw-accent)', fontSize: '14px', fontFamily: 'var(--sw-font-sans)', cursor: 'pointer', padding: '8px 0', minHeight: '44px' }}
            >
              Skip — I haven't tried it yet
            </button>
          </div>
        )}

        {step === 2 && (
          <div>
            <p style={{ fontSize: '13px', color: 'var(--sw-ink-2)', marginBottom: '16px' }}>
              Optional — select any that apply:
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '20px' }}>
              {BODY_AREA_CHIPS.map((chip) => {
                const selected = selectedChips.includes(chip)
                return (
                  <button
                    key={chip}
                    onClick={() => toggleChip(chip)}
                    aria-pressed={selected}
                    style={{
                      padding: '10px 12px',
                      borderRadius: 'var(--sw-radius-sm)',
                      border: selected ? '1.5px solid var(--sw-accent)' : '1.5px solid var(--sw-sand-3)',
                      background: selected ? 'var(--sw-sand-2)' : 'transparent',
                      cursor: 'pointer',
                      fontSize: '13px',
                      color: 'var(--sw-ink)',
                      fontFamily: 'var(--sw-font-sans)',
                      textAlign: 'left',
                      transition: 'var(--sw-transition)',
                      minHeight: '44px',
                    }}
                  >
                    {chip}
                  </button>
                )
              })}
            </div>
            <button
              onClick={handleSave}
              style={{ width: '100%', height: '52px', borderRadius: 'var(--sw-radius-sm)', border: 'none', background: 'var(--sw-accent)', color: 'var(--sw-white)', fontSize: '16px', fontWeight: 500, fontFamily: 'var(--sw-font-sans)', cursor: 'pointer' }}
            >
              Save feedback →
            </button>
          </div>
        )}

        {step === 3 && (
          <div>
            <p style={{ fontSize: '15px', color: 'var(--sw-ink-2)', marginBottom: '20px' }}>
              Profile accuracy updated:
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
              <span style={{ fontSize: '14px', color: 'var(--sw-ink-3)', fontFamily: 'var(--sw-font-sans)' }}>
                {result.confidence}% → {newConfidence}%
              </span>
            </div>
            <div style={{ height: '6px', background: 'var(--sw-sand-2)', borderRadius: 'var(--sw-radius-pill)', overflow: 'hidden', marginBottom: '20px' }}>
              <div
                style={{
                  height: '100%',
                  width: `${newConfidence}%`,
                  background: 'var(--sw-accent)',
                  borderRadius: 'var(--sw-radius-pill)',
                  transition: 'width 0.6s ease',
                }}
              />
            </div>
            <button
              onClick={handleClose}
              style={{ width: '100%', height: '52px', borderRadius: 'var(--sw-radius-sm)', border: 'none', background: 'var(--sw-accent)', color: 'var(--sw-white)', fontSize: '16px', fontWeight: 500, fontFamily: 'var(--sw-font-sans)', cursor: 'pointer' }}
            >
              Done
            </button>
          </div>
        )}
      </div>
    </>
  )
}
