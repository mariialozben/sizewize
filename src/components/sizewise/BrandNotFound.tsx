interface Props {
  query: string
  onBrowseCharts: () => void
}

export default function BrandNotFound({ query, onBrowseCharts }: Props) {
  return (
    <div
      data-el="brand-not-found"
      style={{
        background: 'var(--sw-white)',
        border: '1px solid var(--sw-sand-3)',
        borderRadius: 'var(--sw-radius)',
        padding: '28px 24px',
        boxShadow: 'var(--sw-shadow)',
        textAlign: 'center',
        fontFamily: 'var(--sw-font-sans)',
      }}
    >
      <p style={{ fontSize: '24px', marginBottom: '12px' }} aria-hidden="true">🔍</p>
      <h3 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--sw-ink)', marginBottom: '8px' }}>
        We don't have {query || 'that brand'} yet.
      </h3>
      <p style={{ fontSize: '14px', color: 'var(--sw-ink-2)', marginBottom: '24px', lineHeight: 1.5 }}>
        We're adding new brands regularly. In the meantime, you can browse the standard size charts.
      </p>
      <button
        onClick={onBrowseCharts}
        style={{
          background: 'none',
          border: 'none',
          color: 'var(--sw-accent)',
          fontSize: '14px',
          fontWeight: 500,
          fontFamily: 'var(--sw-font-sans)',
          cursor: 'pointer',
          padding: '8px 0',
          minHeight: '44px',
        }}
      >
        Browse size charts instead →
      </button>
    </div>
  )
}
