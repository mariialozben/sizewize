import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { setActiveTab, setLookupSubTab, selectBrand, setLookupQuery, addRecentBrand } from '@/store/sizewiseSlice'
import LookupSearch from '../LookupSearch/LookupSearch'
import { brands } from '@/data/brands'
import { getTipOfTheDay } from '@/data/tips'
import type { LookupSubTab, BrandData } from '@/types/sizewise'

const QUICK_CARDS = [
  { id: 'tops' as LookupSubTab, label: 'Tops & Outerwear', desc: "Women's & men's tops, shirts, jackets", emoji: '👕' },
  { id: 'bottoms' as LookupSubTab, label: 'Bottoms & Jeans', desc: "Women's & men's trousers, jeans, skirts", emoji: '👖' },
  { id: 'shoes' as LookupSubTab, label: 'Shoes', desc: 'US, EU, UK & JP conversions', emoji: '👟' },
  { id: 'measure' as LookupSubTab, label: 'How to Measure', desc: 'Guides + unit converter', emoji: '📏' },
]

interface Props {
  onStartQuiz?: () => void
}

export default function HomeTab({ onStartQuiz }: Props) {
  const dispatch = useAppDispatch()
  const profile = useAppSelector((s) => s.profile.profile)
  const recentBrandIds = useAppSelector((s) => s.sizewise.lookupRecentBrands)

  const recentBrands = recentBrandIds
    .map((id) => brands.find((b) => b.id === id))
    .filter((b): b is BrandData => !!b)

  const tip = getTipOfTheDay()

  function goToLookup(subTab: LookupSubTab) {
    dispatch(setLookupSubTab(subTab))
    dispatch(setActiveTab('lookup'))
  }

  function goToBrandLookup(brand: BrandData) {
    dispatch(selectBrand(brand.id))
    dispatch(setLookupQuery(brand.name))
    dispatch(addRecentBrand(brand.id))
    dispatch(setActiveTab('lookup'))
  }

  // Phase 3 personalized view
  if (profile) {
    return (
      <div data-el="sw-home-tab" style={{ fontFamily: 'var(--sw-font-sans)' }}>
        {/* Profile accuracy strip */}
        <div data-el="sw-home-profile-strip" style={{ marginBottom: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <span style={{ fontSize: '13px', fontWeight: 500, color: 'var(--sw-ink)' }}>
              Your fit profile
            </span>
            <span style={{ fontSize: '13px', color: 'var(--sw-ink-3)' }}>
              {profile.confidence}% accurate
            </span>
          </div>
          <div style={{ height: '4px', background: 'var(--sw-sand-3)', borderRadius: 'var(--sw-radius-pill)', overflow: 'hidden' }}>
            <div
              style={{
                height: '100%',
                width: `${profile.confidence}%`,
                background: 'var(--sw-accent)',
                borderRadius: 'var(--sw-radius-pill)',
              }}
            />
          </div>
        </div>

        {/* Recent brands */}
        {recentBrands.length > 0 && (
          <div data-el="sw-home-recent-brands" style={{ marginBottom: '24px' }}>
            <h2 style={{ fontSize: '13px', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--sw-ink-3)', marginBottom: '12px' }}>
              Recent brands
            </h2>
            <div style={{ display: 'flex', gap: '10px', overflowX: 'auto', scrollbarWidth: 'none', paddingBottom: '4px' }}>
              {recentBrands.map((brand) => (
                <button
                  key={brand.id}
                  onClick={() => goToBrandLookup(brand)}
                  style={{
                    flexShrink: 0,
                    background: 'var(--sw-white)',
                    border: '1px solid var(--sw-sand-3)',
                    borderRadius: 'var(--sw-radius)',
                    padding: '12px 16px',
                    cursor: 'pointer',
                    boxShadow: 'var(--sw-shadow)',
                    transition: 'var(--sw-transition)',
                    minHeight: '44px',
                  }}
                >
                  <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--sw-ink)', fontFamily: 'var(--sw-font-sans)' }}>
                    {brand.name}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Quick lookup */}
        <div data-el="sw-home-quick-lookup" style={{ marginBottom: '24px' }}>
          <h2 style={{ fontSize: '13px', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--sw-ink-3)', marginBottom: '12px' }}>
            Quick lookup
          </h2>
          <LookupSearch />
        </div>

        {/* Tip of the day */}
        <div
          data-el="sw-home-tip"
          role="note"
          style={{
            borderLeft: '3px solid var(--sw-accent)',
            background: 'var(--sw-sand-2)',
            borderRadius: '0 var(--sw-radius-sm) var(--sw-radius-sm) 0',
            padding: '14px 16px',
          }}
        >
          <strong style={{ color: 'var(--sw-ink)', fontSize: '13px' }}>Tip:</strong>
          <span style={{ color: 'var(--sw-ink-2)', fontSize: '13px', marginLeft: '6px' }}>
            {tip.text}
          </span>
        </div>
      </div>
    )
  }

  // Phase 1 / no profile view
  return (
    <div data-el="sw-home-tab" style={{ fontFamily: 'var(--sw-font-sans)' }}>
      <div data-el="sw-home-hero" style={{ marginBottom: '32px' }}>
        <h1
          data-el="sw-home-hero-title"
          style={{
            fontFamily: 'var(--sw-font-serif)',
            fontSize: 'clamp(1.8rem, 7vw, 2.4rem)',
            color: 'var(--sw-ink)',
            lineHeight: 1.2,
            marginBottom: '12px',
            fontWeight: 400,
          }}
        >
          Find your size,<br />anywhere you shop.
        </h1>
        <p
          data-el="sw-home-hero-subtitle"
          style={{ fontSize: '16px', color: 'var(--sw-ink-2)', lineHeight: 1.6, maxWidth: '400px' }}
        >
          Alpha, numeric, and body measurement conversions for US, EU, UK, and JP sizing — all in one place.
        </p>
      </div>

      <h2
        data-el="sw-home-cards-heading"
        style={{ fontSize: '13px', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--sw-ink-3)', marginBottom: '14px' }}
      >
        Browse by category
      </h2>
      <div
        data-el="sw-home-cards"
        style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}
      >
        {QUICK_CARDS.map((card) => (
          <button
            key={card.id}
            data-el={`sw-home-card-${card.id}`}
            onClick={() => goToLookup(card.id)}
            style={{
              background: 'var(--sw-white)',
              border: '1px solid var(--sw-sand-3)',
              borderRadius: 'var(--sw-radius)',
              padding: '18px 16px',
              boxShadow: 'var(--sw-shadow)',
              textAlign: 'left',
              cursor: 'pointer',
              transition: 'var(--sw-transition)',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
              minHeight: '100px',
            }}
          >
            <span style={{ fontSize: '24px' }} aria-hidden="true">{card.emoji}</span>
            <span style={{ fontFamily: 'var(--sw-font-sans)', fontWeight: 600, fontSize: '14px', color: 'var(--sw-ink)' }}>
              {card.label}
            </span>
            <span style={{ fontFamily: 'var(--sw-font-sans)', fontSize: '12px', color: 'var(--sw-ink-3)', lineHeight: 1.4 }}>
              {card.desc}
            </span>
          </button>
        ))}
      </div>

      {/* Build profile CTA */}
      <div
        data-el="sw-home-profile-cta"
        style={{
          marginTop: '24px',
          background: 'var(--sw-ink)',
          borderRadius: 'var(--sw-radius)',
          padding: '20px',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
        }}
      >
        <p style={{ fontFamily: 'var(--sw-font-serif)', fontSize: '1.1rem', color: 'var(--sw-white)', fontWeight: 400 }}>
          Know your size in any brand.
        </p>
        <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.6)', lineHeight: 1.5 }}>
          Answer 5 quick questions to get personalised size recommendations.
        </p>
        <button
          data-el="sw-home-quiz-btn"
          onClick={() => onStartQuiz?.()}
          style={{
            background: 'var(--sw-accent)',
            color: 'var(--sw-white)',
            border: 'none',
            borderRadius: 'var(--sw-radius-sm)',
            padding: '12px 20px',
            fontFamily: 'var(--sw-font-sans)',
            fontSize: '15px',
            fontWeight: 500,
            cursor: 'pointer',
            minHeight: '48px',
            transition: 'var(--sw-transition)',
            alignSelf: 'flex-start',
          }}
        >
          Build my profile →
        </button>
      </div>

      <div
        data-el="sw-home-callout"
        role="note"
        style={{ marginTop: '24px', borderLeft: '3px solid var(--sw-accent)', background: 'var(--sw-sand-2)', borderRadius: '0 var(--sw-radius-sm) var(--sw-radius-sm) 0', padding: '14px 16px' }}
      >
        <strong style={{ color: 'var(--sw-ink)', fontSize: '14px' }}>Tip:</strong>
        <span style={{ color: 'var(--sw-ink-2)', fontSize: '14px', marginLeft: '6px' }}>
          Alpha sizes (XS–XXL) are standardised internationally, but cut and fit varies by brand. Always cross-check with body measurements.
        </span>
      </div>
    </div>
  )
}
