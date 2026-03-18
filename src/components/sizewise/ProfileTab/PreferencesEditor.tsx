import type { FitProfile } from '@/types/sizewise'
import { getBodyShapeLabel } from '@/lib/confidence'

interface Props {
  profile: FitProfile
  onEditQuiz: (step: number) => void
}

const FIT_PREF_LABELS: Record<string, string> = {
  relaxed: 'Relaxed / loose',
  regular: 'Regular / standard',
  fitted: 'Fitted / slim',
  varies: 'Depends on garment',
}

const GENDER_LABELS: Record<string, string> = {
  women: "Women's sizing",
  men: "Men's sizing",
  both: 'Both',
}

interface PrefRowProps {
  label: string
  value: string
  onEdit: () => void
  topBorder?: boolean
}

function PrefRow({ label, value, onEdit, topBorder = true }: PrefRowProps) {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '14px 16px',
        borderTop: topBorder ? '1px solid var(--sw-sand-2)' : 'none',
        gap: '8px',
        minHeight: '52px',
      }}
    >
      <span style={{ fontSize: '13px', color: 'var(--sw-ink-2)', fontFamily: 'var(--sw-font-sans)', minWidth: '110px' }}>
        {label}
      </span>
      <span style={{ fontSize: '14px', color: 'var(--sw-ink)', fontWeight: 500, fontFamily: 'var(--sw-font-sans)', flex: 1, textAlign: 'left' }}>
        {value}
      </span>
      <button
        onClick={onEdit}
        style={{
          background: 'none',
          border: 'none',
          color: 'var(--sw-accent)',
          fontSize: '13px',
          fontFamily: 'var(--sw-font-sans)',
          cursor: 'pointer',
          padding: '8px',
          minHeight: '44px',
          minWidth: '44px',
        }}
      >
        Edit
      </button>
    </div>
  )
}

export default function PreferencesEditor({ profile, onEditQuiz }: Props) {
  const heightDisplay = profile.heightCm ? `${profile.heightCm} cm` : 'Not set'
  const weightDisplay = profile.weightKg ? `${profile.weightKg} kg` : 'Not set'

  return (
    <div data-el="profile-preferences" style={{ marginBottom: '24px' }}>
      <h2 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--sw-ink)', marginBottom: '14px', fontFamily: 'var(--sw-font-sans)' }}>
        Fit Preferences
      </h2>
      <div style={{ background: 'var(--sw-white)', border: '1px solid var(--sw-sand-3)', borderRadius: 'var(--sw-radius)', overflow: 'hidden', boxShadow: 'var(--sw-shadow)' }}>
        <PrefRow label="Shopping for" value={GENDER_LABELS[profile.gender] ?? profile.gender} onEdit={() => onEditQuiz(1)} topBorder={false} />
        <PrefRow label="Height" value={heightDisplay} onEdit={() => onEditQuiz(2)} />
        <PrefRow label="Weight" value={weightDisplay} onEdit={() => onEditQuiz(3)} />
        <PrefRow label="Body shape" value={getBodyShapeLabel(profile.bodyShape)} onEdit={() => onEditQuiz(4)} />
        <PrefRow label="Fit style" value={FIT_PREF_LABELS[profile.fitPreference] ?? profile.fitPreference} onEdit={() => onEditQuiz(5)} />
      </div>
    </div>
  )
}
