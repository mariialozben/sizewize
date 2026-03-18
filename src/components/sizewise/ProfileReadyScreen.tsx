import type { FitProfile } from '@/types/sizewise'
import { useAppDispatch } from '@/store/hooks'
import { setActiveTab } from '@/store/sizewiseSlice'

interface Props {
  profile: FitProfile
  onClose: () => void
}

export default function ProfileReadyScreen({ profile, onClose }: Props) {
  const dispatch = useAppDispatch()
  const { baseline, confidence } = profile
  const circumference = 2 * Math.PI * 26
  const filled = (confidence / 100) * circumference

  function goToProfile() {
    onClose()
    dispatch(setActiveTab('profile'))
  }

  function goToLookup() {
    onClose()
    dispatch(setActiveTab('lookup'))
  }

  return (
    <div
      data-el="profile-ready-overlay"
      style={{
        position: 'fixed',
        inset: 0,
        background: 'var(--sw-sand)',
        zIndex: 200,
        display: 'flex',
        flexDirection: 'column',
        padding: '32px 24px',
        fontFamily: 'var(--sw-font-sans)',
        overflowY: 'auto',
      }}
    >
      <div style={{ maxWidth: '400px', width: '100%', margin: '0 auto', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <h1
          data-el="profile-ready-title"
          style={{
            fontFamily: 'var(--sw-font-serif)',
            fontSize: 'clamp(1.8rem, 7vw, 2.4rem)',
            color: 'var(--sw-ink)',
            fontWeight: 400,
            marginBottom: '24px',
            lineHeight: 1.2,
          }}
        >
          Your profile is ready.
        </h1>

        {/* Baseline card */}
        <div
          data-el="profile-ready-baseline-card"
          style={{
            background: 'var(--sw-ink)',
            borderRadius: 'var(--sw-radius)',
            padding: '24px',
            marginBottom: '24px',
            color: 'var(--sw-white)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
            <div>
              <p style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', marginBottom: '12px' }}>
                Your baseline sizes
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <p style={{ fontSize: '15px' }}>
                  <span style={{ color: 'rgba(255,255,255,0.55)', marginRight: '10px', width: '70px', display: 'inline-block' }}>Tops</span>
                  <span style={{ fontWeight: 600 }}>{baseline.topsAlpha ?? '—'}</span>
                  {baseline.euTopSize && <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '13px', marginLeft: '8px' }}>EU {baseline.euTopSize}</span>}
                </p>
                <p style={{ fontSize: '15px' }}>
                  <span style={{ color: 'rgba(255,255,255,0.55)', marginRight: '10px', width: '70px', display: 'inline-block' }}>Bottoms</span>
                  <span style={{ fontWeight: 600 }}>{baseline.bottomsAlpha ?? '—'}</span>
                </p>
                <p style={{ fontSize: '15px' }}>
                  <span style={{ color: 'rgba(255,255,255,0.55)', marginRight: '10px', width: '70px', display: 'inline-block' }}>Shoes</span>
                  <span style={{ fontWeight: 600 }}>{baseline.shoeUs ? `US ${baseline.shoeUs}` : '—'}</span>
                  {baseline.shoeEu && <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '13px', marginLeft: '8px' }}>EU {baseline.shoeEu}</span>}
                </p>
              </div>
            </div>

            {/* Confidence ring */}
            <div style={{ position: 'relative', width: '64px', height: '64px', flexShrink: 0 }}>
              <svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true" style={{ transform: 'rotate(-90deg)' }}>
                <circle cx="32" cy="32" r="26" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="5" />
                <circle
                  cx="32" cy="32" r="26"
                  fill="none"
                  stroke="var(--sw-accent)"
                  strokeWidth="5"
                  strokeDasharray={`${filled} ${circumference}`}
                  strokeLinecap="round"
                />
              </svg>
              <span style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '13px', fontWeight: 600 }}>
                {confidence}%
              </span>
            </div>
          </div>

          <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.55)' }}>
            Add your measurements for better accuracy.
          </p>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <button
            data-el="profile-ready-lookup-btn"
            onClick={goToLookup}
            style={{
              width: '100%',
              height: '52px',
              borderRadius: 'var(--sw-radius-sm)',
              border: 'none',
              background: 'var(--sw-accent)',
              color: 'var(--sw-white)',
              fontSize: '16px',
              fontWeight: 500,
              fontFamily: 'var(--sw-font-sans)',
              cursor: 'pointer',
              transition: 'var(--sw-transition)',
            }}
          >
            Start looking up sizes →
          </button>
          <button
            data-el="profile-ready-measurements-btn"
            onClick={goToProfile}
            style={{
              width: '100%',
              height: '48px',
              background: 'none',
              border: '1.5px solid var(--sw-sand-3)',
              borderRadius: 'var(--sw-radius-sm)',
              color: 'var(--sw-ink-2)',
              fontSize: '14px',
              fontFamily: 'var(--sw-font-sans)',
              cursor: 'pointer',
              minHeight: '44px',
            }}
          >
            Add my measurements
          </button>
        </div>
      </div>
    </div>
  )
}
