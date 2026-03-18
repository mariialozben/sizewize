import type { FitProfile } from '@/types/sizewise'

interface Props {
  profile: FitProfile
}

export default function ProfileSummaryCard({ profile }: Props) {
  const { baseline, confidence } = profile
  const circumference = 2 * Math.PI * 26
  const filled = (confidence / 100) * circumference

  return (
    <div
      data-el="profile-summary-card"
      style={{
        background: 'var(--sw-ink)',
        borderRadius: 'var(--sw-radius)',
        padding: '24px',
        marginBottom: '24px',
        color: 'var(--sw-white)',
      }}
    >
      <p style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', marginBottom: '16px' }}>
        Your fit profile
      </p>

      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', marginBottom: '20px' }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px' }}>
            <p style={{ fontSize: '15px' }}>
              <span style={{ color: 'rgba(255,255,255,0.55)', marginRight: '10px', width: '72px', display: 'inline-block' }}>Tops</span>
              <span style={{ fontWeight: 600, fontFamily: 'var(--sw-font-sans)' }}>{baseline.topsAlpha ?? '—'}</span>
              {baseline.euTopSize && (
                <span style={{ color: 'rgba(255,255,255,0.45)', fontSize: '12px', marginLeft: '8px' }}>EU {baseline.euTopSize}</span>
              )}
            </p>
            <p style={{ fontSize: '15px' }}>
              <span style={{ color: 'rgba(255,255,255,0.55)', marginRight: '10px', width: '72px', display: 'inline-block' }}>Bottoms</span>
              <span style={{ fontWeight: 600, fontFamily: 'var(--sw-font-sans)' }}>{baseline.bottomsAlpha ?? '—'}</span>
            </p>
            <p style={{ fontSize: '15px' }}>
              <span style={{ color: 'rgba(255,255,255,0.55)', marginRight: '10px', width: '72px', display: 'inline-block' }}>Shoes</span>
              <span style={{ fontWeight: 600, fontFamily: 'var(--sw-font-sans)' }}>
                {baseline.shoeUs ? `US ${baseline.shoeUs}` : '—'}
              </span>
              {baseline.shoeEu && (
                <span style={{ color: 'rgba(255,255,255,0.45)', fontSize: '12px', marginLeft: '8px' }}>EU {baseline.shoeEu}</span>
              )}
            </p>
          </div>

          <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)' }}>
            Profile accuracy
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '4px' }}>
            <div style={{ flex: 1, height: '4px', background: 'rgba(255,255,255,0.15)', borderRadius: 'var(--sw-radius-pill)', overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${confidence}%`, background: 'var(--sw-accent)', borderRadius: 'var(--sw-radius-pill)' }} />
            </div>
            <span style={{ fontSize: '13px', fontWeight: 600 }}>{confidence}%</span>
          </div>
          {confidence < 80 && (
            <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.45)', marginTop: '6px' }}>
              Add measurements to improve accuracy
            </p>
          )}
        </div>

        {/* Circular progress ring */}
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
          <span style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '13px', fontWeight: 600, color: 'var(--sw-white)' }}>
            {confidence}%
          </span>
        </div>
      </div>
    </div>
  )
}
