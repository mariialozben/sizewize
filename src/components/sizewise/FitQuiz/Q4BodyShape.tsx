import type { BodyShape } from '@/types/sizewise'

interface Props {
  value: BodyShape | null
  onChange: (v: BodyShape) => void
  onSkip: () => void
}

function BalancedSVG() {
  return (
    <svg width="32" height="44" viewBox="0 0 32 44" aria-hidden="true" fill="none">
      <ellipse cx="16" cy="8" rx="8" ry="8" fill="var(--sw-sand-3)" />
      <rect x="8" y="18" width="16" height="18" rx="4" fill="var(--sw-sand-3)" />
      <rect x="6" y="38" width="8" height="6" rx="3" fill="var(--sw-sand-3)" />
      <rect x="18" y="38" width="8" height="6" rx="3" fill="var(--sw-sand-3)" />
    </svg>
  )
}

function BroadShouldersSVG() {
  return (
    <svg width="36" height="44" viewBox="0 0 36 44" aria-hidden="true" fill="none">
      <ellipse cx="18" cy="8" rx="8" ry="8" fill="var(--sw-sand-3)" />
      <path d="M4 20 Q18 16 32 20 L28 36 H8 Z" fill="var(--sw-sand-3)" />
      <rect x="6" y="38" width="8" height="6" rx="3" fill="var(--sw-sand-3)" />
      <rect x="22" y="38" width="8" height="6" rx="3" fill="var(--sw-sand-3)" />
    </svg>
  )
}

function BroadHipsSVG() {
  return (
    <svg width="36" height="44" viewBox="0 0 36 44" aria-hidden="true" fill="none">
      <ellipse cx="18" cy="8" rx="8" ry="8" fill="var(--sw-sand-3)" />
      <path d="M10 18 Q18 16 26 18 L30 36 H6 Z" fill="var(--sw-sand-3)" />
      <rect x="6" y="38" width="8" height="6" rx="3" fill="var(--sw-sand-3)" />
      <rect x="22" y="38" width="8" height="6" rx="3" fill="var(--sw-sand-3)" />
    </svg>
  )
}

function DefinedWaistSVG() {
  return (
    <svg width="32" height="44" viewBox="0 0 32 44" aria-hidden="true" fill="none">
      <ellipse cx="16" cy="8" rx="8" ry="8" fill="var(--sw-sand-3)" />
      <path d="M6 18 Q16 14 26 18 Q20 26 20 28 Q20 30 16 30 Q12 30 12 28 Q12 26 6 18 Z" fill="var(--sw-sand-3)" />
      <path d="M10 30 Q16 28 22 30 L24 38 H8 Z" fill="var(--sw-sand-3)" />
      <rect x="6" y="38" width="8" height="6" rx="3" fill="var(--sw-sand-3)" />
      <rect x="18" y="38" width="8" height="6" rx="3" fill="var(--sw-sand-3)" />
    </svg>
  )
}

const OPTIONS: { value: BodyShape; label: string; icon: React.ReactNode }[] = [
  { value: 'balanced', label: 'Shoulders and hips roughly equal', icon: <BalancedSVG /> },
  { value: 'broad_shoulders', label: 'Shoulders wider than hips', icon: <BroadShouldersSVG /> },
  { value: 'broad_hips', label: 'Hips wider than shoulders', icon: <BroadHipsSVG /> },
  { value: 'defined_waist', label: 'Waist clearly defined', icon: <DefinedWaistSVG /> },
]

export default function Q4BodyShape({ value, onChange, onSkip }: Props) {
  return (
    <div data-el="quiz-q4">
      <h2 style={{ fontFamily: 'var(--sw-font-serif)', fontSize: 'clamp(1.5rem, 6vw, 2rem)', color: 'var(--sw-ink)', fontWeight: 400, marginBottom: '8px', lineHeight: 1.2 }}>
        Which best describes your proportions?
      </h2>
      <p style={{ fontSize: '15px', color: 'var(--sw-ink-2)', marginBottom: '24px' }}>
        Used to fine-tune fit notes for each garment.
      </p>
      <div data-el="quiz-q4-options" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {OPTIONS.map((opt) => {
          const selected = value === opt.value
          return (
            <button
              key={opt.value}
              onClick={() => onChange(opt.value)}
              aria-pressed={selected}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                padding: '14px 16px',
                borderRadius: 'var(--sw-radius)',
                border: selected ? '2px solid var(--sw-accent)' : '1.5px solid var(--sw-sand-3)',
                background: selected ? 'var(--sw-accent-2)' : 'var(--sw-white)',
                cursor: 'pointer',
                textAlign: 'left',
                minHeight: '60px',
                transition: 'var(--sw-transition)',
                boxShadow: selected ? 'none' : 'var(--sw-shadow)',
              }}
            >
              <span style={{ flexShrink: 0 }}>{opt.icon}</span>
              <span style={{ fontSize: '14px', fontWeight: 500, color: 'var(--sw-ink)', fontFamily: 'var(--sw-font-sans)' }}>
                {opt.label}
              </span>
            </button>
          )
        })}
      </div>
      <button
        onClick={onSkip}
        style={{ marginTop: '16px', background: 'none', border: 'none', color: 'var(--sw-accent)', fontSize: '14px', fontFamily: 'var(--sw-font-sans)', cursor: 'pointer', padding: '8px 0', minHeight: '44px' }}
      >
        I'm not sure — skip this →
      </button>
    </div>
  )
}
