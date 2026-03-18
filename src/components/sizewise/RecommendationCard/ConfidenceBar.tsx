import { useAppDispatch } from '@/store/hooks'
import { setActiveTab } from '@/store/sizewiseSlice'

interface Props {
  confidence: number
}

export default function ConfidenceBar({ confidence }: Props) {
  const dispatch = useAppDispatch()

  return (
    <div data-el="recommendation-confidence" style={{ marginTop: '16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
        <span style={{ fontSize: '12px', color: 'var(--sw-ink-3)', fontFamily: 'var(--sw-font-sans)' }}>
          Profile accuracy
        </span>
        <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--sw-ink)', fontFamily: 'var(--sw-font-sans)' }}>
          {confidence}%
        </span>
      </div>
      <div style={{ height: '4px', background: 'var(--sw-sand-2)', borderRadius: 'var(--sw-radius-pill)', overflow: 'hidden' }}>
        <div
          style={{
            height: '100%',
            width: `${confidence}%`,
            background: confidence >= 60 ? 'var(--sw-accent)' : 'var(--sw-amber)',
            borderRadius: 'var(--sw-radius-pill)',
          }}
        />
      </div>
      {confidence < 60 && (
        <button
          onClick={() => dispatch(setActiveTab('profile'))}
          style={{
            marginTop: '8px',
            background: 'none',
            border: 'none',
            color: 'var(--sw-accent)',
            fontSize: '12px',
            fontFamily: 'var(--sw-font-sans)',
            cursor: 'pointer',
            padding: '4px 0',
            textAlign: 'left',
          }}
        >
          Add measurements for more accuracy →
        </button>
      )}
    </div>
  )
}
