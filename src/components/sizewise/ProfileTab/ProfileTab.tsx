import { useRef } from 'react'
import { useAppSelector } from '@/store/hooks'
import ProfileSummaryCard from './ProfileSummaryCard'
import MeasurementEditor from './MeasurementEditor'
import PreferencesEditor from './PreferencesEditor'
import ImproveAccuracyBanner from './ImproveAccuracyBanner'

interface Props {
  onStartQuiz?: (initialStep?: number) => void
}

export default function ProfileTab({ onStartQuiz }: Props) {
  const profile = useAppSelector((s) => s.profile.profile)
  const measurementRef = useRef<HTMLDivElement>(null)

  function scrollToMeasurements() {
    measurementRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  if (!profile) {
    return (
      <div data-el="sw-profile-tab" style={{ fontFamily: 'var(--sw-font-sans)' }}>
        <div
          data-el="sw-profile-empty-card"
          style={{
            background: 'var(--sw-ink)',
            borderRadius: 'var(--sw-radius)',
            padding: '24px',
            marginBottom: '24px',
            color: 'var(--sw-white)',
          }}
        >
          <p style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', marginBottom: '16px' }}>
            Your Fit Profile
          </p>
          <p style={{ fontFamily: 'var(--sw-font-serif)', fontSize: '1.3rem', fontWeight: 400, marginBottom: '8px' }}>
            No profile yet
          </p>
          <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.6)', marginBottom: '20px' }}>
            Complete the fit quiz to get personalised recommendations
          </p>
          <button
            data-el="sw-profile-quiz-cta"
            onClick={() => onStartQuiz?.()}
            style={{
              background: 'var(--sw-accent)',
              color: 'var(--sw-white)',
              border: 'none',
              borderRadius: 'var(--sw-radius-sm)',
              padding: '12px 20px',
              fontFamily: 'var(--sw-font-sans)',
              fontSize: '15px',
              fontWeight: 500,
              cursor: 'pointer',
              width: '100%',
              minHeight: '48px',
              transition: 'var(--sw-transition)',
            }}
          >
            Take the fit quiz →
          </button>
        </div>
      </div>
    )
  }

  return (
    <div data-el="sw-profile-tab" style={{ fontFamily: 'var(--sw-font-sans)' }}>
      <ProfileSummaryCard profile={profile} />

      {profile.confidence < 80 && (
        <ImproveAccuracyBanner onAddMeasurements={scrollToMeasurements} />
      )}

      <div ref={measurementRef}>
        <MeasurementEditor />
      </div>

      <PreferencesEditor
        profile={profile}
        onEditQuiz={(step) => onStartQuiz?.(step)}
      />
    </div>
  )
}
