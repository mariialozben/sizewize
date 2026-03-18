import { useParams, useNavigate } from 'react-router'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { setActiveTab, selectBrand, setLookupQuery, addRecentBrand } from '@/store/sizewiseSlice'
import { brands } from '@/data/brands'
import type { Category } from '@/types/sizewise'

const CATEGORY_LABELS: Record<Category, string> = {
  tops: 'Tops',
  bottoms: 'Bottoms',
  shoes: 'Shoes',
}

const REGION_STYLES: Record<string, { bg: string; color: string; label: string }> = {
  eu: { bg: 'var(--sw-teal-2)', color: 'var(--sw-teal)', label: 'EU' },
  us: { bg: 'var(--sw-blue-2)', color: 'var(--sw-blue)', label: 'US' },
  global: { bg: 'var(--sw-sand-2)', color: 'var(--sw-ink-2)', label: 'Global' },
}

function formatDate(timestamp: string): string {
  return new Date(timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

export default function BrandDetailPage() {
  const { brandId } = useParams<{ brandId: string }>()
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const profile = useAppSelector((s) => s.profile.profile)

  const brand = brands.find((b) => b.id === brandId)
  if (!brand) {
    return (
      <div style={{ padding: '40px 20px', textAlign: 'center', fontFamily: 'var(--sw-font-sans)', color: 'var(--sw-ink-2)' }}>
        <p>Brand not found.</p>
        <button onClick={() => navigate('/')} style={{ marginTop: '16px', background: 'none', border: 'none', color: 'var(--sw-accent)', cursor: 'pointer', fontSize: '14px', minHeight: '44px' }}>
          ← Back to app
        </button>
      </div>
    )
  }

  const b = brand
  const regionStyle = REGION_STYLES[b.region] ?? REGION_STYLES.global

  function goLookup() {
    dispatch(selectBrand(b.id))
    dispatch(setLookupQuery(b.name))
    dispatch(addRecentBrand(b.id))
    dispatch(setActiveTab('lookup'))
    navigate('/')
  }

  const fitHistory = profile?.fitHistory.filter((r) => r.brandId === b.id) ?? []

  return (
    <div
      data-el="brand-detail"
      style={{
        minHeight: '100dvh',
        background: 'var(--sw-sand)',
        fontFamily: 'var(--sw-font-sans)',
        padding: '0 0 40px',
      }}
    >
      {/* Back button */}
      <div style={{ padding: '16px 20px 0' }}>
        <button
          onClick={() => navigate('/')}
          style={{ background: 'none', border: 'none', color: 'var(--sw-accent)', cursor: 'pointer', fontSize: '14px', padding: '8px 0', minHeight: '44px' }}
        >
          ← Back
        </button>
      </div>

      <div style={{ maxWidth: '640px', margin: '0 auto', padding: '16px 20px 0' }}>
        {/* Brand header */}
        <div data-el="brand-detail-header" style={{ marginBottom: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: '8px' }}>
            <h1
              data-el="brand-detail-name"
              style={{ fontFamily: 'var(--sw-font-serif)', fontSize: 'clamp(1.8rem, 7vw, 2.4rem)', color: 'var(--sw-ink)', fontWeight: 400, lineHeight: 1.2 }}
            >
              {b.name}
            </h1>
            <span
              data-el="brand-detail-region"
              style={{
                marginTop: '8px',
                fontSize: '11px',
                fontWeight: 500,
                padding: '3px 10px',
                borderRadius: 'var(--sw-radius-pill)',
                background: regionStyle.bg,
                color: regionStyle.color,
                flexShrink: 0,
              }}
            >
              {regionStyle.label}
            </span>
          </div>
          {b.notes && (
            <p data-el="brand-detail-note" style={{ fontSize: '14px', color: 'var(--sw-ink-2)', lineHeight: 1.5 }}>
              {b.notes}
            </p>
          )}
        </div>

        {/* Categories */}
        <div
          data-el="brand-detail-categories"
          style={{
            background: 'var(--sw-white)',
            border: '1px solid var(--sw-sand-3)',
            borderRadius: 'var(--sw-radius)',
            overflow: 'hidden',
            boxShadow: 'var(--sw-shadow)',
            marginBottom: '24px',
          }}
        >
          {b.categories.map((cat, i) => {
            const record = fitHistory.find((r) => r.category === cat)
            return (
              <div
                key={cat}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '16px',
                  borderTop: i > 0 ? '1px solid var(--sw-sand-2)' : 'none',
                  minHeight: '56px',
                }}
              >
                <span style={{ fontSize: '14px', color: 'var(--sw-ink-2)', minWidth: '80px' }}>
                  {CATEGORY_LABELS[cat]}
                </span>
                {record ? (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flex: 1 }}>
                    <span style={{ fontWeight: 600, color: 'var(--sw-ink)', fontSize: '15px', fontFamily: 'var(--sw-font-sans)' }}>
                      {record.recommendedSize}
                    </span>
                    {record.outcome === 'fits' && (
                      <span style={{ fontSize: '11px', background: 'var(--sw-green-2)', color: 'var(--sw-green)', padding: '2px 8px', borderRadius: 'var(--sw-radius-pill)', fontWeight: 500 }}>
                        confirmed ✓
                      </span>
                    )}
                    <span style={{ fontSize: '12px', color: 'var(--sw-ink-3)', marginLeft: 'auto' }}>
                      {formatDate(record.timestamp)}
                    </span>
                  </div>
                ) : (
                  <button
                    onClick={() => goLookup()}
                    style={{ background: 'none', border: 'none', color: 'var(--sw-accent)', fontSize: '13px', fontWeight: 500, fontFamily: 'var(--sw-font-sans)', cursor: 'pointer', padding: '8px 0', minHeight: '44px' }}
                  >
                    Look up →
                  </button>
                )}
              </div>
            )
          })}
        </div>

        <button
          onClick={() => { dispatch(selectBrand(b.id)); dispatch(setLookupQuery(b.name)); dispatch(addRecentBrand(b.id)); dispatch(setActiveTab('lookup')); navigate('/') }}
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
          }}
        >
          Look up another category →
        </button>
      </div>
    </div>
  )
}
