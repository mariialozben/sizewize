import { useEffect } from 'react'
import { useAppSelector } from '@/store/hooks'
import AppHeader from '@/components/sizewise/AppHeader'
import BottomNav from '@/components/sizewise/BottomNav'
import HomeTab from '@/components/sizewise/tabs/HomeTab'
import LookupTab from '@/components/sizewise/tabs/LookupTab'
import ProfileTab from '@/components/sizewise/ProfileTab/ProfileTab'
import SettingsTab from '@/components/sizewise/tabs/SettingsTab'
import WelcomeScreen from '@/components/sizewise/WelcomeScreen'
import FitQuiz from '@/components/sizewise/FitQuiz/FitQuiz'
import ProfileReadyScreen from '@/components/sizewise/ProfileReadyScreen'
import { useOnboarding } from '@/hooks/useOnboarding'

const TAB_TITLES: Record<string, string> = {
  home: 'Sizewise',
  lookup: 'Size Lookup — Sizewise',
  profile: 'My Profile — Sizewise',
  settings: 'Settings — Sizewise',
}

export default function SizewisePage() {
  const activeTab = useAppSelector((s) => s.sizewise.activeTab)
  const {
    step,
    quizInitialStep,
    completedProfile,
    startQuiz,
    handleQuizComplete,
    closeOnboarding,
    setStep,
  } = useOnboarding()

  useEffect(() => {
    document.title = TAB_TITLES[activeTab] ?? 'Sizewise'
  }, [activeTab])

  return (
    <>
      {/* Skip link */}
      <a
        href="#main-content"
        style={{
          position: 'absolute',
          left: '-9999px',
          top: '4px',
          zIndex: 300,
          background: 'var(--sw-accent)',
          color: 'var(--sw-white)',
          padding: '8px 16px',
          borderRadius: 'var(--sw-radius-sm)',
          fontFamily: 'var(--sw-font-sans)',
          fontSize: '14px',
          fontWeight: 500,
          textDecoration: 'none',
        }}
        onFocus={(e) => { e.currentTarget.style.left = '16px' }}
        onBlur={(e) => { e.currentTarget.style.left = '-9999px' }}
      >
        Skip to main content
      </a>

      {/* Onboarding overlays */}
      {step === 'welcome' && (
        <WelcomeScreen onGetStarted={() => startQuiz(1)} />
      )}
      {step === 'quiz' && (
        <FitQuiz
          onComplete={handleQuizComplete}
          onBack={() => setStep('welcome')}
          initialStep={quizInitialStep}
        />
      )}
      {step === 'ready' && completedProfile && (
        <ProfileReadyScreen
          profile={completedProfile}
          onClose={closeOnboarding}
        />
      )}

      <div
        data-el="sw-app"
        style={{
          minHeight: '100dvh',
          background: 'var(--sw-sand)',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <AppHeader />

        <main
          id="main-content"
          role="main"
          data-el="sw-main"
          style={{
            flex: 1,
            maxWidth: '640px',
            width: '100%',
            margin: '0 auto',
            padding: '24px 20px calc(56px + env(safe-area-inset-bottom) + 24px)',
            scrollMarginTop: '56px',
          }}
        >
          {activeTab === 'home' && <HomeTab onStartQuiz={() => startQuiz(1)} />}
          {activeTab === 'lookup' && <LookupTab />}
          {activeTab === 'profile' && <ProfileTab onStartQuiz={(s) => startQuiz(s)} />}
          {activeTab === 'settings' && <SettingsTab />}
        </main>

        <BottomNav />
      </div>
    </>
  )
}
