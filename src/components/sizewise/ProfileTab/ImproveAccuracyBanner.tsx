interface Props {
  onAddMeasurements: () => void
}

export default function ImproveAccuracyBanner({ onAddMeasurements }: Props) {
  return (
    <div
      data-el="profile-improve-banner"
      role="note"
      style={{
        borderLeft: '3px solid var(--sw-accent)',
        background: 'var(--sw-sand-2)',
        borderRadius: '0 var(--sw-radius-sm) var(--sw-radius-sm) 0',
        padding: '14px 16px',
        marginBottom: '24px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '12px',
      }}
    >
      <p style={{ fontSize: '13px', color: 'var(--sw-ink-2)', fontFamily: 'var(--sw-font-sans)', lineHeight: 1.5 }}>
        Add your chest, waist, and hip measurements to get more accurate brand recommendations.
      </p>
      <button
        onClick={onAddMeasurements}
        style={{
          background: 'none',
          border: 'none',
          color: 'var(--sw-accent)',
          fontSize: '13px',
          fontWeight: 600,
          fontFamily: 'var(--sw-font-sans)',
          cursor: 'pointer',
          whiteSpace: 'nowrap',
          padding: '8px 0',
          minHeight: '44px',
        }}
      >
        Add →
      </button>
    </div>
  )
}
