import type { BrandData } from '@/types/sizewise'

interface Props {
  brands: BrandData[]
  selectedId: string | null
  query: string
  onSelect: (brand: BrandData) => void
  recentBrands: BrandData[]
  visible: boolean
  activeIndex: number
}

const REGION_STYLES: Record<string, { bg: string; color: string; label: string }> = {
  eu: { bg: 'var(--sw-teal-2)', color: 'var(--sw-teal)', label: 'EU' },
  us: { bg: 'var(--sw-blue-2)', color: 'var(--sw-blue)', label: 'US' },
  global: { bg: 'var(--sw-sand-2)', color: 'var(--sw-ink-2)', label: 'Global' },
}

function RegionBadge({ region }: { region: string }) {
  const style = REGION_STYLES[region] ?? REGION_STYLES.global
  return (
    <span
      style={{
        fontSize: '11px',
        fontWeight: 500,
        padding: '2px 8px',
        borderRadius: 'var(--sw-radius-pill)',
        background: style.bg,
        color: style.color,
        flexShrink: 0,
      }}
    >
      {style.label}
    </span>
  )
}

export default function BrandSuggestions({ brands, query, onSelect, recentBrands, visible, activeIndex }: Props) {
  if (!visible) return null

  const isEmpty = query.trim().length === 0
  const displayBrands = isEmpty ? recentBrands : brands

  return (
    <div
      id="brand-suggestions"
      role="listbox"
      aria-label="Brand suggestions"
      style={{
        position: 'absolute',
        top: '100%',
        left: 0,
        right: 0,
        background: 'var(--sw-white)',
        border: '1px solid var(--sw-sand-3)',
        borderTop: 'none',
        borderRadius: '0 0 var(--sw-radius) var(--sw-radius)',
        boxShadow: 'var(--sw-shadow-md)',
        zIndex: 50,
        maxHeight: '280px',
        overflowY: 'auto',
      }}
    >
      {isEmpty && recentBrands.length > 0 && (
        <p style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--sw-ink-3)', padding: '10px 16px 4px', fontFamily: 'var(--sw-font-sans)' }}>
          Recently looked up
        </p>
      )}
      {displayBrands.length === 0 && query.trim() && (
        <div style={{ padding: '16px', fontSize: '14px', color: 'var(--sw-ink-2)', fontFamily: 'var(--sw-font-sans)' }}>
          We don't have "{query}" yet
        </div>
      )}
      {displayBrands.map((brand, i) => (
        <button
          key={brand.id}
          role="option"
          aria-selected={i === activeIndex}
          onClick={() => onSelect(brand)}
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '12px 16px',
            background: i === activeIndex ? 'var(--sw-sand)' : 'transparent',
            border: 'none',
            borderBottom: i < displayBrands.length - 1 ? '1px solid var(--sw-sand-2)' : 'none',
            cursor: 'pointer',
            textAlign: 'left',
            minHeight: '48px',
            transition: 'background 0.1s',
          }}
        >
          <span style={{ fontSize: '15px', color: 'var(--sw-ink)', fontWeight: 500, fontFamily: 'var(--sw-font-sans)' }}>
            {brand.name}
          </span>
          <RegionBadge region={brand.region} />
        </button>
      ))}
    </div>
  )
}
