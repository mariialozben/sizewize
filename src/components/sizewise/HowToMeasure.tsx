import { useState } from 'react'

const MEASUREMENTS = [
  {
    label: 'Bust / Chest',
    name: 'Fullest chest circumference',
    desc: 'Measure around the fullest part of your chest, keeping the tape parallel to the floor.',
  },
  {
    label: 'Waist',
    name: 'Narrowest waist point',
    desc: 'Measure around the narrowest part of your torso, approximately 2 cm above the navel.',
  },
  {
    label: 'Hips',
    name: 'Fullest hip/seat circumference',
    desc: 'Measure around the fullest part of your hips and seat, roughly 20 cm below your waist.',
  },
  {
    label: 'Shoulder width',
    name: 'Shoulder point to point',
    desc: 'Measure across the back from one shoulder point to the other.',
  },
  {
    label: 'Inseam',
    name: 'Inner leg length',
    desc: 'Measure from the crotch seam to the floor along the inside of your leg.',
  },
  {
    label: 'Foot length',
    name: 'Heel to longest toe',
    desc: 'Stand on a flat surface and measure from your heel to the tip of your longest toe.',
  },
  {
    label: 'Foot width',
    name: 'Widest foot circumference',
    desc: 'Measure around the widest part of your foot at the ball.',
  },
]

function MeasurementConverter() {
  const [value, setValue] = useState('')
  const [fromUnit, setFromUnit] = useState<'cm' | 'in'>('cm')

  const numVal = parseFloat(value)
  const converted = isNaN(numVal) ? null : fromUnit === 'cm' ? (numVal / 2.54).toFixed(1) : (numVal * 2.54).toFixed(1)
  const toUnit = fromUnit === 'cm' ? 'in' : 'cm'

  const inputStyle: React.CSSProperties = {
    fontFamily: 'var(--sw-font-sans)',
    fontSize: '16px',
    padding: '10px 14px',
    borderRadius: 'var(--sw-radius-sm)',
    border: '1px solid var(--sw-sand-3)',
    background: 'var(--sw-white)',
    color: 'var(--sw-ink)',
    width: '100%',
    boxSizing: 'border-box',
  }

  const selectStyle: React.CSSProperties = {
    fontFamily: 'var(--sw-font-sans)',
    fontSize: '16px',
    padding: '10px 14px',
    borderRadius: 'var(--sw-radius-sm)',
    border: '1px solid var(--sw-sand-3)',
    background: 'var(--sw-white)',
    color: 'var(--sw-ink)',
    cursor: 'pointer',
  }

  return (
    <div data-el="sw-measure-converter" style={{ marginTop: '32px', padding: '20px', background: 'var(--sw-sand-2)', borderRadius: 'var(--sw-radius)' }}>
      <h3 style={{ fontFamily: 'var(--sw-font-sans)', fontSize: '14px', fontWeight: 600, color: 'var(--sw-ink)', marginBottom: '14px' }}>
        Unit Converter
      </h3>
      <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '16px' }}>
        <input
          type="number"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Enter value"
          aria-label={`Value in ${fromUnit}`}
          style={inputStyle}
        />
        <select
          value={fromUnit}
          onChange={(e) => setFromUnit(e.target.value as 'cm' | 'in')}
          aria-label="From unit"
          style={selectStyle}
        >
          <option value="cm">cm</option>
          <option value="in">in</option>
        </select>
      </div>

      <div aria-live="polite" data-el="sw-measure-converter-result">
        {converted !== null ? (
          <div style={{ textAlign: 'center' }}>
            <span style={{ fontFamily: 'var(--sw-font-serif)', fontSize: '2.4rem', color: 'var(--sw-accent)', lineHeight: 1 }}>
              {converted}
            </span>
            <span style={{ fontFamily: 'var(--sw-font-sans)', fontSize: '18px', color: 'var(--sw-ink-2)', marginLeft: '6px' }}>{toUnit}</span>
          </div>
        ) : (
          <p style={{ textAlign: 'center', color: 'var(--sw-ink-3)', fontSize: '14px' }}>Enter a value above to convert</p>
        )}
      </div>
    </div>
  )
}

export default function HowToMeasure() {
  return (
    <div data-el="sw-how-to-measure">
      <div
        role="note"
        style={{ borderLeft: '3px solid var(--sw-accent)', background: 'var(--sw-sand-2)', borderRadius: '0 var(--sw-radius-sm) var(--sw-radius-sm) 0', padding: '14px 16px', marginBottom: '24px' }}
      >
        <strong style={{ fontFamily: 'var(--sw-font-sans)', color: 'var(--sw-ink)' }}>Tip:</strong>
        <span style={{ fontFamily: 'var(--sw-font-sans)', color: 'var(--sw-ink-2)', marginLeft: '6px', fontSize: '14px' }}>
          Use a soft fabric tape measure for best accuracy. Measure directly on skin or over thin underlayer.
        </span>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
          gap: '12px',
          marginBottom: '24px',
        }}
      >
        {MEASUREMENTS.map((m) => (
          <div
            key={m.label}
            style={{
              background: 'var(--sw-white)',
              border: '1px solid var(--sw-sand-3)',
              borderRadius: 'var(--sw-radius)',
              padding: '16px',
              boxShadow: 'var(--sw-shadow)',
            }}
          >
            <p style={{ fontFamily: 'var(--sw-font-serif)', fontSize: '1rem', color: 'var(--sw-accent)', marginBottom: '4px', fontWeight: 400 }}>{m.label}</p>
            <p style={{ fontFamily: 'var(--sw-font-sans)', fontSize: '12px', fontWeight: 600, color: 'var(--sw-ink)', marginBottom: '6px' }}>{m.name}</p>
            <p style={{ fontFamily: 'var(--sw-font-sans)', fontSize: '12px', color: 'var(--sw-ink-2)', lineHeight: 1.5 }}>{m.desc}</p>
          </div>
        ))}
      </div>

      <MeasurementConverter />
    </div>
  )
}
