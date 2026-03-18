import type { FitPreference } from '@/types/sizewise'

interface Props {
  value: FitPreference | null
  onChange: (v: FitPreference) => void
}

const OPTIONS: { value: FitPreference; label: string; desc: string }[] = [
  { value: 'relaxed', label: 'Relaxed / loose', desc: 'I like room to move' },
  { value: 'regular', label: 'Regular / standard', desc: 'Not too tight, not too loose' },
  { value: 'fitted', label: 'Fitted / slim', desc: 'I like clothes close to the body' },
  { value: 'varies', label: 'It depends on the garment', desc: '' },
]

export default function Q5FitPreference({ value, onChange }: Props) {
  return (
    <div data-el="quiz-q5">
      <h2 style={{ fontFamily: 'var(--sw-font-serif)', fontSize: 'clamp(1.5rem, 6vw, 2rem)', color: 'var(--sw-ink)', fontWeight: 400, marginBottom: '8px', lineHeight: 1.2 }}>
        How do you prefer your clothes to fit?
      </h2>
      <p style={{ fontSize: '15px', color: 'var(--sw-ink-2)', marginBottom: '24px' }}>
        Affects our size recommendations.
      </p>
      <div data-el="quiz-q5-options" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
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
                gap: '14px',
                padding: '16px 18px',
                borderRadius: 'var(--sw-radius)',
                border: selected ? '2px solid var(--sw-accent)' : '1.5px solid var(--sw-sand-3)',
                background: selected ? 'var(--sw-accent-2)' : 'var(--sw-white)',
                cursor: 'pointer',
                textAlign: 'left',
                minHeight: '56px',
                transition: 'var(--sw-transition)',
                boxShadow: selected ? 'none' : 'var(--sw-shadow)',
              }}
            >
              <span
                style={{
                  width: '20px',
                  height: '20px',
                  borderRadius: '50%',
                  border: selected ? '6px solid var(--sw-accent)' : '2px solid var(--sw-sand-3)',
                  flexShrink: 0,
                  transition: 'var(--sw-transition)',
                }}
              />
              <span>
                <span style={{ display: 'block', fontSize: '15px', fontWeight: 600, color: 'var(--sw-ink)', fontFamily: 'var(--sw-font-sans)' }}>
                  {opt.label}
                </span>
                {opt.desc && (
                  <span style={{ display: 'block', fontSize: '13px', color: 'var(--sw-ink-2)', fontFamily: 'var(--sw-font-sans)', marginTop: '2px' }}>
                    {opt.desc}
                  </span>
                )}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
