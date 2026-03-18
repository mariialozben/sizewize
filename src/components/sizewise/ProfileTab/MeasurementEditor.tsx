import { useState } from 'react'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { updateMeasurements } from '@/store/profileSlice'
import type { BodyMeasurements } from '@/types/sizewise'
import { cmToIn, inToCm } from '@/lib/convert'

interface Field {
  key: keyof BodyMeasurements
  label: string
}

const FIELDS: Field[] = [
  { key: 'bustCm', label: 'Bust / Chest' },
  { key: 'waistCm', label: 'Waist' },
  { key: 'hipsCm', label: 'Hips' },
  { key: 'shoulderCm', label: 'Shoulder width' },
  { key: 'inseamCm', label: 'Inseam' },
  { key: 'footLengthCm', label: 'Foot length' },
]

interface MeasurementRowProps {
  field: Field
  valueCm: number | null
  unit: 'cm' | 'in'
  index: number
}

function MeasurementRow({ field, valueCm, unit, index }: MeasurementRowProps) {
  const dispatch = useAppDispatch()
  const [editing, setEditing] = useState(false)
  const [input, setInput] = useState('')

  const displayValue = valueCm
    ? unit === 'in'
      ? `${cmToIn(valueCm)} in`
      : `${valueCm} cm`
    : null

  function startEdit() {
    setInput(valueCm ? (unit === 'in' ? String(cmToIn(valueCm)) : String(valueCm)) : '')
    setEditing(true)
  }

  function save() {
    const n = parseFloat(input)
    if (!isNaN(n) && n > 0) {
      const cm = unit === 'in' ? inToCm(n) : n
      dispatch(updateMeasurements({ [field.key]: Math.round(cm * 10) / 10 }))
    }
    setEditing(false)
  }

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '14px 16px',
        borderTop: index > 0 ? '1px solid var(--sw-sand-2)' : 'none',
        minHeight: '52px',
      }}
    >
      <span style={{ fontSize: '14px', color: 'var(--sw-ink-2)', fontFamily: 'var(--sw-font-sans)' }}>
        {field.label}
      </span>
      {editing ? (
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <input
            type="number"
            inputMode="decimal"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onBlur={save}
            onKeyDown={(e) => { if (e.key === 'Enter') save() }}
            autoFocus
            style={{
              width: '80px',
              height: '36px',
              borderRadius: 'var(--sw-radius-sm)',
              border: '1.5px solid var(--sw-accent)',
              padding: '0 8px',
              fontSize: '16px',
              fontFamily: 'var(--sw-font-sans)',
              outline: 'none',
              textAlign: 'right',
            }}
          />
          <span style={{ fontSize: '12px', color: 'var(--sw-ink-3)' }}>{unit}</span>
        </div>
      ) : (
        <button
          onClick={startEdit}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            fontSize: '13px',
            color: displayValue ? 'var(--sw-ink)' : 'var(--sw-ink-3)',
            fontStyle: displayValue ? 'normal' : 'italic',
            fontFamily: 'var(--sw-font-sans)',
            fontWeight: displayValue ? 500 : 400,
            padding: '8px 0',
            minHeight: '44px',
            minWidth: '44px',
          }}
        >
          {displayValue ?? 'Tap to add'}
        </button>
      )}
    </div>
  )
}

export default function MeasurementEditor() {
  const unit = useAppSelector((s) => s.sizewise.unit)
  const measurements = useAppSelector((s) => s.profile.profile?.measurements)

  return (
    <div data-el="profile-measurements" style={{ marginBottom: '24px' }}>
      <h2 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--sw-ink)', marginBottom: '14px', fontFamily: 'var(--sw-font-sans)' }}>
        Body Measurements
      </h2>
      <div style={{ background: 'var(--sw-white)', border: '1px solid var(--sw-sand-3)', borderRadius: 'var(--sw-radius)', overflow: 'hidden', boxShadow: 'var(--sw-shadow)' }}>
        {FIELDS.map((field, i) => (
          <MeasurementRow
            key={field.key}
            field={field}
            valueCm={measurements?.[field.key] as number | null ?? null}
            unit={unit}
            index={i}
          />
        ))}
      </div>
    </div>
  )
}
