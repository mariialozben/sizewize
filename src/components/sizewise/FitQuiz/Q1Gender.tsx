import type { Gender } from '@/types/sizewise'

interface Props {
  value: Gender | null
  onChange: (v: Gender) => void
}

const OPTIONS: { value: Gender; label: string; desc: string }[] = [
  { value: 'women', label: "Women's sizing", desc: 'Tops, bottoms, shoes in women\'s sizes' },
  { value: 'men', label: "Men's sizing", desc: 'Tops, bottoms, shoes in men\'s sizes' },
  { value: 'both', label: 'I shop both', desc: "I'll switch when looking up sizes" },
]

export default function Q1Gender({ value, onChange }: Props) {
  return (
    <div data-el="quiz-q1">
      <h2
        data-el="quiz-q1-title"
        style={{
          fontFamily: 'var(--sw-font-serif)',
          fontSize: 'clamp(1.5rem, 6vw, 2rem)',
          color: 'var(--sw-ink)',
          fontWeight: 400,
          marginBottom: '8px',
          lineHeight: 1.2,
        }}
      >
        How do you shop?
      </h2>
      <p style={{ fontSize: '15px', color: 'var(--sw-ink-2)', marginBottom: '28px' }}>
        This helps us look up the right size charts.
      </p>
      <div data-el="quiz-q1-options" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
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
                minHeight: '64px',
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
                <span style={{ display: 'block', fontSize: '13px', color: 'var(--sw-ink-2)', fontFamily: 'var(--sw-font-sans)', marginTop: '2px' }}>
                  {opt.desc}
                </span>
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
