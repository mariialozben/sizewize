import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { setLookupGender, setLookupSubTab, clearBrand } from '@/store/sizewiseSlice'
import SizeTable from '../SizeTable'
import QuickConverter from '../QuickConverter'
import HowToMeasure from '../HowToMeasure'
import LookupSearch from '../LookupSearch/LookupSearch'
import RecommendationCard from '../RecommendationCard/RecommendationCard'
import BrandNotFound from '../BrandNotFound'
import { womensTops, mensTops } from '@/data/tops'
import { womensBottoms, mensBottoms } from '@/data/bottoms'
import { womensShoes, mensShoes } from '@/data/shoes'
import { brands } from '@/data/brands'
import { getRecommendation } from '@/lib/recommend'
import type { LookupSubTab, Gender, Category } from '@/types/sizewise'

const SUB_TABS: { id: LookupSubTab; label: string }[] = [
  { id: 'tops', label: 'Tops & Outerwear' },
  { id: 'bottoms', label: 'Bottoms & Jeans' },
  { id: 'shoes', label: 'Shoes' },
  { id: 'measure', label: 'How to Measure' },
]

const GENDER_OPTIONS: { id: Gender; label: string }[] = [
  { id: 'women', label: "Women's" },
  { id: 'men', label: "Men's" },
]

export default function LookupTab() {
  const dispatch = useAppDispatch()
  const subTab = useAppSelector((s) => s.sizewise.lookupSubTab)
  const gender = useAppSelector((s) => s.sizewise.lookupGender)
  const selectedBrandId = useAppSelector((s) => s.sizewise.selectedBrandId)
  const query = useAppSelector((s) => s.sizewise.lookupQuery)
  const profile = useAppSelector((s) => s.profile.profile)

  const topsData = gender === 'women' ? womensTops : mensTops
  const bottomsData = gender === 'women' ? womensBottoms : mensBottoms
  const shoesData = gender === 'women' ? womensShoes : mensShoes

  const selectedBrand = selectedBrandId ? brands.find((b) => b.id === selectedBrandId) : null
  const brandNotFound = query.trim().length > 0 && !selectedBrand && !brands.some(
    (b) => b.name.toLowerCase().includes(query.toLowerCase())
  )

  const activeCategory = subTab === 'measure' ? 'tops' : subTab as Category

  const recommendation = profile && selectedBrand
    ? getRecommendation(profile, selectedBrand, activeCategory, gender)
    : null

  const pillBase: React.CSSProperties = {
    fontFamily: 'var(--sw-font-sans)',
    fontSize: '13px',
    fontWeight: 500,
    padding: '7px 16px',
    borderRadius: 'var(--sw-radius-pill)',
    border: 'none',
    cursor: 'pointer',
    whiteSpace: 'nowrap',
    transition: 'var(--sw-transition)',
    minHeight: '44px',
    minWidth: '44px',
  }

  return (
    <div data-el="sw-lookup-tab" style={{ fontFamily: 'var(--sw-font-sans)' }}>
      {/* Profile-aware brand search */}
      {profile && (
        <>
          <LookupSearch />

          {selectedBrand && recommendation && (
            <>
              {/* Category sub-tabs */}
              <div
                data-el="sw-lookup-subtabs"
                role="tablist"
                aria-label="Size category"
                style={{ display: 'flex', gap: '8px', overflowX: 'auto', scrollbarWidth: 'none', marginBottom: '16px', paddingBottom: '4px' }}
              >
                {SUB_TABS.filter((t) => t.id !== 'measure').map((tab) => {
                  const isActive = subTab === tab.id
                  return (
                    <button
                      key={tab.id}
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => dispatch(setLookupSubTab(tab.id))}
                      style={{
                        ...pillBase,
                        backgroundColor: isActive ? 'var(--sw-ink)' : 'var(--sw-sand-2)',
                        color: isActive ? 'var(--sw-sand)' : 'var(--sw-ink-2)',
                      }}
                    >
                      {tab.label}
                    </button>
                  )
                })}
              </div>

              {/* Gender toggle */}
              <div
                data-el="sw-lookup-gender"
                role="group"
                aria-label="Gender"
                style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}
              >
                {GENDER_OPTIONS.map((g) => {
                  const isActive = gender === g.id
                  return (
                    <button
                      key={g.id}
                      onClick={() => dispatch(setLookupGender(g.id))}
                      aria-pressed={isActive}
                      style={{
                        ...pillBase,
                        backgroundColor: isActive ? 'var(--sw-accent)' : 'transparent',
                        color: isActive ? 'var(--sw-white)' : 'var(--sw-ink-2)',
                        border: isActive ? 'none' : '1.5px solid var(--sw-sand-3)',
                      }}
                    >
                      {g.label}
                    </button>
                  )
                })}
              </div>

              <RecommendationCard
                brand={selectedBrand}
                category={activeCategory}
                gender={gender}
                profile={profile}
                result={recommendation}
              />
            </>
          )}

          {brandNotFound && (
            <BrandNotFound
              query={query}
              onBrowseCharts={() => dispatch(clearBrand())}
            />
          )}
        </>
      )}

      {/* No profile: show full standard lookup */}
      {!profile && (
        <>
          <div
            data-el="sw-lookup-subtabs"
            role="tablist"
            aria-label="Size category"
            style={{ display: 'flex', gap: '8px', overflowX: 'auto', scrollbarWidth: 'none', marginBottom: '20px', paddingBottom: '4px' }}
          >
            {SUB_TABS.map((tab) => {
              const isActive = subTab === tab.id
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => dispatch(setLookupSubTab(tab.id))}
                  style={{
                    ...pillBase,
                    backgroundColor: isActive ? 'var(--sw-ink)' : 'var(--sw-sand-2)',
                    color: isActive ? 'var(--sw-sand)' : 'var(--sw-ink-2)',
                  }}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>

          {subTab !== 'measure' && (
            <div data-el="sw-lookup-gender" role="group" aria-label="Gender" style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
              {GENDER_OPTIONS.map((g) => {
                const isActive = gender === g.id
                return (
                  <button
                    key={g.id}
                    onClick={() => dispatch(setLookupGender(g.id))}
                    aria-pressed={isActive}
                    style={{
                      ...pillBase,
                      backgroundColor: isActive ? 'var(--sw-accent)' : 'transparent',
                      color: isActive ? 'var(--sw-white)' : 'var(--sw-ink-2)',
                      border: isActive ? 'none' : '1.5px solid var(--sw-sand-3)',
                    }}
                  >
                    {g.label}
                  </button>
                )
              })}
            </div>
          )}

          {subTab === 'tops' && (
            <div role="tabpanel" aria-label="Tops and outerwear" data-el="sw-lookup-panel-tops">
              <div role="note" style={{ borderLeft: '3px solid var(--sw-accent)', background: 'var(--sw-sand-2)', borderRadius: '0 var(--sw-radius-sm) var(--sw-radius-sm) 0', padding: '12px 16px', marginBottom: '16px', fontSize: '13px', color: 'var(--sw-ink-2)' }}>
                <strong style={{ color: 'var(--sw-ink)' }}>Note:</strong> Alpha sizes (XS–XXL) are standardised internationally, but fit varies by brand.
              </div>
              <SizeTable data={topsData} gender={gender} category="tops" />
              <QuickConverter category="tops" />
            </div>
          )}

          {subTab === 'bottoms' && (
            <div role="tabpanel" aria-label="Bottoms and jeans" data-el="sw-lookup-panel-bottoms">
              <div role="note" style={{ borderLeft: '3px solid var(--sw-accent)', background: 'var(--sw-sand-2)', borderRadius: '0 var(--sw-radius-sm) var(--sw-radius-sm) 0', padding: '12px 16px', marginBottom: '16px', fontSize: '13px', color: 'var(--sw-ink-2)' }}>
                <strong style={{ color: 'var(--sw-ink)' }}>Jeans:</strong> Men's jeans are sized by waist (inches) × inseam. Women's jeans use alpha or US numeric.
              </div>
              <SizeTable data={bottomsData} gender={gender} category="bottoms" />
              <QuickConverter category="bottoms" />
            </div>
          )}

          {subTab === 'shoes' && (
            <div role="tabpanel" aria-label="Shoes" data-el="sw-lookup-panel-shoes">
              <div role="note" style={{ borderLeft: '3px solid var(--sw-accent)', background: 'var(--sw-sand-2)', borderRadius: '0 var(--sw-radius-sm) var(--sw-radius-sm) 0', padding: '12px 16px', marginBottom: '16px', fontSize: '13px', color: 'var(--sw-ink-2)' }}>
                <strong style={{ color: 'var(--sw-ink)' }}>Tip:</strong> For best accuracy, measure your foot length and compare directly to the foot length column.
              </div>
              <SizeTable data={shoesData} gender={gender} category="shoes" />
              <QuickConverter category="shoes" />
            </div>
          )}

          {subTab === 'measure' && (
            <div role="tabpanel" aria-label="How to measure" data-el="sw-lookup-panel-measure">
              <HowToMeasure />
            </div>
          )}
        </>
      )}
    </div>
  )
}
