import { useState } from 'react'
import { kgToLbs, lbsToKg } from '@/lib/convert'

interface Props {
  value: number | null
  onChange: (kg: number | null) => void
  onSkip: () => void
}

export default function Q3Weight({ value, onChange, onSkip }: Props) {
  const [weightUnit, setWeightUnit] = useState<'kg' | 'lbs'>('kg')
  const [inputVal, setInputVal] = useState(() => {
    if (value === null) return ''
    return weightUnit === 'kg' ? String(value) : String(kgToLbs(value))
  })
  const [error, setError] = useState('')

  function handleChange(raw: string) {
    setInputVal(raw)
    const n = parseFloat(raw)
    if (isNaN(n)) { onChange(null); setError(''); return }
    const kg = weightUnit === 'lbs' ? lbsToKg(n) : n
    if (kg < 30) { setError('Minimum 30 kg'); return }
    if (kg > 300) { setError('Maximum 300 kg'); return }
    setError('')
    onChange(Math.round(kg * 10) / 10)
  }

  function switchUnit(u: 'kg' | 'lbs') {
    if (u === weightUnit) return
    setWeightUnit(u)
    const n = parseFloat(inputVal)
    if (!isNaN(n)) {
      setInputVal(u === 'lbs' ? String(kgToLbs(n)) : String(lbsToKg(n)))
    }
  }

  return (
    <div data-el="quiz-q3">
      <h2 style={{ fontFamily: 'var(--sw-font-serif)', fontSize: 'clamp(1.5rem, 6vw, 2rem)', color: 'var(--sw-ink)', fontWeight: 400, marginBottom: '8px', lineHeight: 1.2 }}>
        Approximately how much do you weigh?
      </h2>
      <p style={{ fontSize: '14px', color: 'var(--sw-ink-2)', marginBottom: '28px', lineHeight: 1.5 }}>
        This helps estimate proportions — never shared or stored externally.
      </p>

      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
        {(['kg', 'lbs'] as const).map((u) => (
          <button
            key={u}
            onClick={() => switchUnit(u)}
            aria-pressed={weightUnit === u}
            style={{
              padding: '7px 20px',
              borderRadius: 'var(--sw-radius-pill)',
              border: 'none',
              background: weightUnit === u ? 'var(--sw-ink)' : 'var(--sw-sand-2)',
              color: weightUnit === u ? 'var(--sw-white)' : 'var(--sw-ink-2)',
              fontFamily: 'var(--sw-font-sans)',
              fontSize: '13px',
              fontWeight: 500,
              cursor: 'pointer',
              minHeight: '36px',
              minWidth: '44px',
              transition: 'var(--sw-transition)',
            }}
          >
            {u}
          </button>
        ))}
      </div>

      <label>
        <span style={{ display: 'block', fontSize: '13px', color: 'var(--sw-ink-2)', marginBottom: '6px' }}>
          Weight ({weightUnit})
        </span>
        <input
          type="number"
          inputMode="decimal"
          placeholder={weightUnit === 'kg' ? '65' : '145'}
          value={inputVal}
          onChange={(e) => handleChange(e.target.value)}
          style={{ width: '100%', height: '48px', borderRadius: 'var(--sw-radius-sm)', border: '1.5px solid var(--sw-sand-3)', padding: '0 14px', fontSize: '16px', fontFamily: 'var(--sw-font-sans)', outline: 'none' }}
        />
      </label>

      {error && <p style={{ color: 'var(--sw-red)', fontSize: '13px', marginTop: '8px' }}>{error}</p>}

      <button
        onClick={onSkip}
        style={{ marginTop: '20px', background: 'none', border: 'none', color: 'var(--sw-accent)', fontSize: '14px', fontFamily: 'var(--sw-font-sans)', cursor: 'pointer', padding: '8px 0', minHeight: '44px' }}
      >
        Skip this question →
      </button>
    </div>
  )
}
