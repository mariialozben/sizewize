import { useState } from 'react'
import { useAppSelector } from '@/store/hooks'
import { feetInchesToCm, cmToIn } from '@/lib/convert'

interface Props {
  value: number | null
  onChange: (cm: number | null) => void
}

export default function Q2Height({ value, onChange }: Props) {
  const unit = useAppSelector((s) => s.sizewise.unit)
  const [error, setError] = useState('')
  const [ftVal, setFtVal] = useState(() => {
    if (value && unit === 'in') {
      const totalIn = cmToIn(value)
      return String(Math.floor(totalIn / 12))
    }
    return ''
  })
  const [inVal, setInVal] = useState(() => {
    if (value && unit === 'in') {
      const totalIn = cmToIn(value)
      return String(Math.round(totalIn % 12))
    }
    return ''
  })
  const [cmVal, setCmVal] = useState(() => (value ? String(value) : ''))

  function validateAndSet(cm: number | null) {
    if (cm === null) { onChange(null); setError(''); return }
    if (cm < 120) { setError('Minimum 120 cm (3 ft 11 in)'); return }
    if (cm > 230) { setError('Maximum 230 cm (7 ft 7 in)'); return }
    setError('')
    onChange(Math.round(cm))
  }

  if (unit === 'in') {
    return (
      <div data-el="quiz-q2">
        <h2 style={{ fontFamily: 'var(--sw-font-serif)', fontSize: 'clamp(1.5rem, 6vw, 2rem)', color: 'var(--sw-ink)', fontWeight: 400, marginBottom: '8px', lineHeight: 1.2 }}>
          How tall are you?
        </h2>
        <p style={{ fontSize: '15px', color: 'var(--sw-ink-2)', marginBottom: '28px' }}>
          Used to estimate torso length and proportions.
        </p>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-end' }}>
          <label style={{ flex: 1 }}>
            <span style={{ display: 'block', fontSize: '13px', color: 'var(--sw-ink-2)', marginBottom: '6px' }}>Feet</span>
            <input
              type="number"
              inputMode="numeric"
              placeholder="5"
              value={ftVal}
              onChange={(e) => {
                setFtVal(e.target.value)
                const ft = parseFloat(e.target.value)
                const inN = parseFloat(inVal) || 0
                if (!isNaN(ft)) validateAndSet(feetInchesToCm(ft, inN))
              }}
              style={{ width: '100%', height: '48px', borderRadius: 'var(--sw-radius-sm)', border: '1.5px solid var(--sw-sand-3)', padding: '0 14px', fontSize: '16px', fontFamily: 'var(--sw-font-sans)', outline: 'none' }}
            />
          </label>
          <label style={{ flex: 1 }}>
            <span style={{ display: 'block', fontSize: '13px', color: 'var(--sw-ink-2)', marginBottom: '6px' }}>Inches</span>
            <input
              type="number"
              inputMode="numeric"
              placeholder="7"
              value={inVal}
              onChange={(e) => {
                setInVal(e.target.value)
                const ft = parseFloat(ftVal) || 0
                const inN = parseFloat(e.target.value)
                if (!isNaN(inN)) validateAndSet(feetInchesToCm(ft, inN))
              }}
              style={{ width: '100%', height: '48px', borderRadius: 'var(--sw-radius-sm)', border: '1.5px solid var(--sw-sand-3)', padding: '0 14px', fontSize: '16px', fontFamily: 'var(--sw-font-sans)', outline: 'none' }}
            />
          </label>
        </div>
        {error && <p style={{ color: 'var(--sw-red)', fontSize: '13px', marginTop: '8px' }}>{error}</p>}
      </div>
    )
  }

  return (
    <div data-el="quiz-q2">
      <h2 style={{ fontFamily: 'var(--sw-font-serif)', fontSize: 'clamp(1.5rem, 6vw, 2rem)', color: 'var(--sw-ink)', fontWeight: 400, marginBottom: '8px', lineHeight: 1.2 }}>
        How tall are you?
      </h2>
      <p style={{ fontSize: '15px', color: 'var(--sw-ink-2)', marginBottom: '28px' }}>
        Used to estimate torso length and proportions.
      </p>
      <label>
        <span style={{ display: 'block', fontSize: '13px', color: 'var(--sw-ink-2)', marginBottom: '6px' }}>Height (cm)</span>
        <input
          type="number"
          inputMode="numeric"
          placeholder="170"
          value={cmVal}
          onChange={(e) => {
            setCmVal(e.target.value)
            const n = parseFloat(e.target.value)
            validateAndSet(isNaN(n) ? null : n)
          }}
          style={{ width: '100%', height: '48px', borderRadius: 'var(--sw-radius-sm)', border: '1.5px solid var(--sw-sand-3)', padding: '0 14px', fontSize: '16px', fontFamily: 'var(--sw-font-sans)', outline: 'none' }}
        />
      </label>
      {error && <p style={{ color: 'var(--sw-red)', fontSize: '13px', marginTop: '8px' }}>{error}</p>}
    </div>
  )
}
