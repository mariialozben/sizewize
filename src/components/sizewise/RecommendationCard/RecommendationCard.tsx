import { useRef, useState } from 'react'
import { useAppDispatch } from '@/store/hooks'
import { addFitRecord } from '@/store/profileSlice'
import type { BrandData, Category, Gender, FitProfile, RecommendationResult } from '@/types/sizewise'
import FitNoteItem from './FitNoteItem'
import ConfidenceBar from './ConfidenceBar'
import FitFeedbackSheet from '../FitFeedbackSheet/FitFeedbackSheet'

interface Props {
  brand: BrandData
  category: Category
  gender: Gender
  profile: FitProfile
  result: RecommendationResult
}

export default function RecommendationCard({ brand, category, gender, profile, result }: Props) {
  const dispatch = useAppDispatch()
  const [feedbackOpen, setFeedbackOpen] = useState(false)
  const [saved, setSaved] = useState(false)
  const feedbackTriggerRef = useRef<HTMLButtonElement>(null)

  const genderLabel = gender === 'both' ? "Women's" : gender === 'women' ? "Women's" : "Men's"
  const categoryLabel = category.charAt(0).toUpperCase() + category.slice(1)

  function saveToHistory() {
    dispatch(addFitRecord({
      id: crypto.randomUUID(),
      timestamp: new Date().toISOString(),
      brandId: brand.id,
      brandName: brand.name,
      category,
      gender,
      recommendedSize: result.primaryAlpha,
      triedSize: result.primaryAlpha,
      outcome: 'fits',
      bodyAreaNotes: [],
      confidenceBefore: result.confidence,
      confidenceAfter: result.confidence,
    }))
    setSaved(true)
  }

  return (
    <>
      <div
        data-el="recommendation-card"
        style={{
          background: 'var(--sw-white)',
          border: '1px solid var(--sw-sand-3)',
          borderRadius: 'var(--sw-radius)',
          overflow: 'hidden',
          boxShadow: 'var(--sw-shadow)',
          marginBottom: '20px',
        }}
      >
        {/* Header */}
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--sw-sand-2)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <span style={{ fontWeight: 600, fontSize: '16px', color: 'var(--sw-ink)', fontFamily: 'var(--sw-font-sans)' }}>
              {brand.name}
            </span>
            <span style={{ color: 'var(--sw-ink-3)', fontSize: '14px', marginLeft: '8px', fontFamily: 'var(--sw-font-sans)' }}>
              · {genderLabel} {categoryLabel}
            </span>
          </div>
        </div>

        {/* Primary size */}
        <div style={{ padding: '20px', display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
          <div
            data-el="recommendation-size-badge"
            style={{
              background: 'var(--sw-ink)',
              color: 'var(--sw-white)',
              borderRadius: 'var(--sw-radius-sm)',
              width: '60px',
              height: '60px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'var(--sw-font-serif)',
              fontSize: '1.4rem',
              flexShrink: 0,
            }}
          >
            {result.primaryAlpha}
          </div>
          <div>
            <p style={{ fontSize: '15px', fontWeight: 600, color: 'var(--sw-ink)', fontFamily: 'var(--sw-font-sans)', marginBottom: '4px' }}>
              Size {result.primaryAlpha}
            </p>
            {(result.primaryEu || result.primaryUs) && (
              <p style={{ fontSize: '13px', color: 'var(--sw-ink-2)', fontFamily: 'var(--sw-font-sans)' }}>
                {result.primaryEu && `EU ${result.primaryEu}`}
                {result.primaryEu && result.primaryUs && ' · '}
                {result.primaryUs && `US ${result.primaryUs}`}
              </p>
            )}
            {result.alternativeAlpha && (
              <p style={{ fontSize: '12px', color: 'var(--sw-accent)', fontFamily: 'var(--sw-font-sans)', marginTop: '4px' }}>
                Consider {result.alternativeAlpha} {result.alternativeReason}
              </p>
            )}
          </div>
        </div>

        {/* Fit notes */}
        <div style={{ padding: '0 20px 16px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {result.fitNotes.map((note, i) => (
            <FitNoteItem key={i} note={note} />
          ))}
        </div>

        {/* Brand note */}
        {result.brandNote && (
          <div style={{ padding: '12px 20px', borderTop: '1px solid var(--sw-sand-2)', fontSize: '13px', color: 'var(--sw-ink-2)', fontFamily: 'var(--sw-font-sans)', lineHeight: 1.5 }}>
            {result.brandNote}
          </div>
        )}

        {/* Confidence bar */}
        <div style={{ padding: '0 20px 16px' }}>
          <ConfidenceBar confidence={result.confidence} />
        </div>

        {/* Actions */}
        <div style={{ padding: '12px 20px 20px', borderTop: '1px solid var(--sw-sand-2)', display: 'flex', gap: '10px' }}>
          <button
            onClick={saveToHistory}
            disabled={saved}
            style={{
              flex: 1,
              height: '44px',
              borderRadius: 'var(--sw-radius-sm)',
              border: '1.5px solid var(--sw-sand-3)',
              background: 'transparent',
              color: saved ? 'var(--sw-green)' : 'var(--sw-ink-2)',
              fontSize: '14px',
              fontFamily: 'var(--sw-font-sans)',
              cursor: saved ? 'default' : 'pointer',
              fontWeight: 500,
              transition: 'var(--sw-transition)',
            }}
          >
            {saved ? '✓ Saved' : 'Save to history'}
          </button>
          <button
            ref={feedbackTriggerRef}
            onClick={() => setFeedbackOpen(true)}
            style={{
              flex: 1,
              height: '44px',
              borderRadius: 'var(--sw-radius-sm)',
              border: 'none',
              background: 'var(--sw-accent)',
              color: 'var(--sw-white)',
              fontSize: '14px',
              fontFamily: 'var(--sw-font-sans)',
              cursor: 'pointer',
              fontWeight: 500,
              transition: 'var(--sw-transition)',
            }}
          >
            I tried it on →
          </button>
        </div>
      </div>

      <FitFeedbackSheet
        open={feedbackOpen}
        onClose={() => setFeedbackOpen(false)}
        triggerRef={feedbackTriggerRef}
        brand={brand}
        category={category}
        gender={gender}
        profile={profile}
        result={result}
      />
    </>
  )
}
