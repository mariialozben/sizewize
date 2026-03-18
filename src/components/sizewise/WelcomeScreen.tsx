import { useAppDispatch } from '@/store/hooks'
import { skipOnboarding } from '@/store/profileSlice'

interface Props {
  onGetStarted: () => void
}

export default function WelcomeScreen({ onGetStarted }: Props) {
  const dispatch = useAppDispatch()

  return (
    <div
      data-el="welcome-overlay"
      style={{
        position: 'fixed',
        inset: 0,
        background: 'var(--sw-sand)',
        zIndex: 190,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '32px 24px',
        fontFamily: 'var(--sw-font-sans)',
      }}
    >
      <div style={{ maxWidth: '400px', width: '100%' }}>
        <p
          data-el="welcome-eyebrow"
          style={{ fontSize: '12px', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--sw-accent)', marginBottom: '16px' }}
        >
          Sizewise
        </p>
        <h1
          data-el="welcome-title"
          style={{
            fontFamily: 'var(--sw-font-serif)',
            fontSize: 'clamp(2rem, 8vw, 2.8rem)',
            color: 'var(--sw-ink)',
            fontWeight: 400,
            lineHeight: 1.15,
            marginBottom: '16px',
          }}
        >
          Your size,<br />everywhere.
        </h1>
        <p
          data-el="welcome-body"
          style={{ fontSize: '16px', color: 'var(--sw-ink-2)', lineHeight: 1.6, marginBottom: '40px' }}
        >
          Answer 5 quick questions and we'll remember your size across every brand — no tape measure needed.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <button
            data-el="welcome-cta-primary"
            onClick={onGetStarted}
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
            Get started
          </button>
          <button
            data-el="welcome-cta-skip"
            onClick={() => dispatch(skipOnboarding())}
            style={{
              width: '100%',
              height: '48px',
              background: 'none',
              border: 'none',
              color: 'var(--sw-ink-2)',
              fontSize: '14px',
              fontFamily: 'var(--sw-font-sans)',
              cursor: 'pointer',
              minHeight: '44px',
            }}
          >
            Skip — browse size charts instead
          </button>
        </div>
      </div>
    </div>
  )
}
