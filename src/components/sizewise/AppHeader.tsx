import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { setUnit } from '@/store/sizewiseSlice'
import type { Unit } from '@/types/sizewise'

export default function AppHeader() {
  const dispatch = useAppDispatch()
  const unit = useAppSelector((s) => s.sizewise.unit)

  const toggle = (u: Unit) => dispatch(setUnit(u))

  return (
    <header
      data-el="sw-header"
      role="banner"
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        backgroundColor: 'var(--sw-ink)',
        height: '56px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 20px',
      }}
    >
      {/* Logo */}
      <div
        data-el="sw-header-logo"
        style={{
          fontFamily: 'var(--sw-font-serif)',
          fontSize: '1.5rem',
          color: 'var(--sw-white)',
          letterSpacing: '-0.01em',
        }}
        aria-label="Sizewise"
      >
        size<span style={{ color: 'var(--sw-accent)' }}>wise</span>
      </div>

      {/* Unit toggle */}
      <div
        data-el="sw-header-unit-toggle"
        role="group"
        aria-label="Measurement unit"
        style={{
          display: 'flex',
          background: 'rgba(255,255,255,0.12)',
          borderRadius: 'var(--sw-radius-pill)',
          padding: '3px',
          gap: '2px',
        }}
      >
        {(['cm', 'in'] as Unit[]).map((u) => (
          <button
            key={u}
            onClick={() => toggle(u)}
            aria-pressed={unit === u}
            style={{
              fontFamily: 'var(--sw-font-sans)',
              fontSize: '13px',
              fontWeight: 500,
              padding: '4px 14px',
              borderRadius: 'var(--sw-radius-pill)',
              border: 'none',
              cursor: 'pointer',
              transition: 'var(--sw-transition)',
              backgroundColor: unit === u ? 'var(--sw-white)' : 'transparent',
              color: unit === u ? 'var(--sw-ink)' : 'rgba(255,255,255,0.7)',
              minHeight: '32px',
              minWidth: '44px',
            }}
          >
            {u}
          </button>
        ))}
      </div>
    </header>
  )
}
