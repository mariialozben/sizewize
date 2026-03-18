import { useState } from 'react'
import { useAppSelector } from '@/store/hooks'
import { womensTops, mensTops } from '@/data/tops'
import { womensBottoms, mensBottoms } from '@/data/bottoms'
import { womensShoes, mensShoes } from '@/data/shoes'
import type { Category, Gender, AlphaSize } from '@/types/sizewise'

const ALPHA_SIZES: AlphaSize[] = ['XS', 'S', 'M', 'L', 'XL', 'XXL']

interface QuickConverterProps {
  category: Category
}

export default function QuickConverter({ category }: QuickConverterProps) {
  const unit = useAppSelector((s) => s.sizewise.unit)
  const [gender, setGender] = useState<Gender>('women')
  const [selectedAlpha, setSelectedAlpha] = useState<AlphaSize>('M')
  const [shoeUs, setShoeUs] = useState('8')

  const topsData = gender === 'women' ? womensTops : mensTops
  const bottomsData = gender === 'women' ? womensBottoms : mensBottoms
  const shoesData = gender === 'women' ? womensShoes : mensShoes

  const getTopResult = () => {
    const row = topsData.find((r) => r.alpha === selectedAlpha)
    if (!row) return null
    return {
      alpha: row.alpha,
      us: row.usNumeric,
      eu: row.euNumeric,
      uk: row.ukNumeric,
      bust: unit === 'cm' ? `${row.bustCm[0]}–${row.bustCm[1]} cm` : `${row.bustIn[0]}–${row.bustIn[1]} in`,
      waist: unit === 'cm' ? `${row.waistCm[0]}–${row.waistCm[1]} cm` : `${row.waistIn[0]}–${row.waistIn[1]} in`,
    }
  }

  const getBottomResult = () => {
    const row = bottomsData.find((r) => r.alpha === selectedAlpha)
    if (!row) return null
    return {
      alpha: row.alpha,
      us: row.usNumeric,
      eu: row.euNumeric,
      uk: row.ukNumeric,
      waist: unit === 'cm' ? `${row.waistCm[0]}–${row.waistCm[1]} cm` : `${row.waistIn[0]}–${row.waistIn[1]} in`,
      hips: unit === 'cm' ? `${row.hipsCm[0]}–${row.hipsCm[1]} cm` : `${row.hipsIn[0]}–${row.hipsIn[1]} in`,
    }
  }

  const getShoeResult = () => {
    const row = shoesData.find((r) => r.us === shoeUs)
    if (!row) return null
    return {
      us: row.us,
      eu: row.eu,
      uk: row.uk,
      jp: row.jpCm,
      foot: unit === 'cm' ? `${row.footLengthCm.toFixed(1)} cm` : `${row.footLengthIn.toFixed(2)} in`,
    }
  }

  const topResult = category !== 'shoes' ? (category === 'tops' ? getTopResult() : getBottomResult()) : null
  const shoeResult = category === 'shoes' ? getShoeResult() : null

  const selectStyle: React.CSSProperties = {
    fontFamily: 'var(--sw-font-sans)',
    fontSize: '16px',
    padding: '10px 14px',
    borderRadius: 'var(--sw-radius-sm)',
    border: '1px solid rgba(255,255,255,0.2)',
    background: 'rgba(255,255,255,0.1)',
    color: 'var(--sw-white)',
    cursor: 'pointer',
    flex: 1,
  }

  return (
    <div
      data-el={`sw-quick-converter-${category}`}
      style={{
        background: 'var(--sw-ink)',
        borderRadius: 'var(--sw-radius)',
        padding: '20px',
        marginTop: '24px',
      }}
    >
      <p style={{ fontFamily: 'var(--sw-font-sans)', fontSize: '11px', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--sw-accent)', marginBottom: '12px' }}>
        Quick Convert
      </p>

      <div style={{ display: 'flex', gap: '10px', marginBottom: '16px' }}>
        {/* Gender selector */}
        <select
          value={gender}
          onChange={(e) => setGender(e.target.value as Gender)}
          aria-label="Gender"
          style={selectStyle}
        >
          <option value="women">Women's</option>
          <option value="men">Men's</option>
        </select>

        {/* Alpha or shoe size selector */}
        {category !== 'shoes' ? (
          <select
            value={selectedAlpha}
            onChange={(e) => setSelectedAlpha(e.target.value as AlphaSize)}
            aria-label="Alpha size"
            style={selectStyle}
          >
            {ALPHA_SIZES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        ) : (
          <select
            value={shoeUs}
            onChange={(e) => setShoeUs(e.target.value)}
            aria-label="US shoe size"
            style={selectStyle}
          >
            {shoesData.map((r) => <option key={r.us} value={r.us}>US {r.us}</option>)}
          </select>
        )}
      </div>

      {/* Result */}
      <div aria-live="polite" data-el={`sw-quick-converter-${category}-result`} style={{ background: 'rgba(255,255,255,0.07)', borderRadius: 'var(--sw-radius-sm)', padding: '16px' }}>
        {topResult && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
            {[['US', topResult.us], ['EU', topResult.eu], ['UK', topResult.uk]].map(([label, val]) => (
              <div key={label}>
                <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)', marginBottom: '2px' }}>{label}</div>
                <div style={{ fontFamily: 'var(--sw-font-serif)', fontSize: '1.1rem', color: 'var(--sw-white)' }}>{val}</div>
              </div>
            ))}
            {'bust' in topResult && (
              <div style={{ gridColumn: '1 / -1', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '10px', display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
                <div><div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)' }}>Bust/Chest</div><div style={{ color: 'var(--sw-accent-2)', fontVariantNumeric: 'tabular-nums' }}>{'bust' in topResult ? topResult.bust : ''}</div></div>
                <div><div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)' }}>Waist</div><div style={{ color: 'var(--sw-accent-2)', fontVariantNumeric: 'tabular-nums' }}>{'waist' in topResult ? topResult.waist : ''}</div></div>
              </div>
            )}
            {'hips' in topResult && (
              <div style={{ gridColumn: '1 / -1', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '10px', display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
                <div><div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)' }}>Waist</div><div style={{ color: 'var(--sw-accent-2)', fontVariantNumeric: 'tabular-nums' }}>{'waist' in topResult ? topResult.waist : ''}</div></div>
                <div><div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)' }}>Hips</div><div style={{ color: 'var(--sw-accent-2)', fontVariantNumeric: 'tabular-nums' }}>{'hips' in topResult ? (topResult as { hips: string }).hips : ''}</div></div>
              </div>
            )}
          </div>
        )}
        {shoeResult && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px' }}>
            {[['US', shoeResult.us], ['EU', shoeResult.eu], ['UK', shoeResult.uk], ['JP', shoeResult.jp]].map(([label, val]) => (
              <div key={label}>
                <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)', marginBottom: '2px' }}>{label}</div>
                <div style={{ fontFamily: 'var(--sw-font-serif)', fontSize: '1.1rem', color: 'var(--sw-white)' }}>{val}</div>
              </div>
            ))}
            <div style={{ gridColumn: '1 / -1', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '10px' }}>
              <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)' }}>Foot length</div>
              <div style={{ color: 'var(--sw-accent-2)', fontVariantNumeric: 'tabular-nums' }}>{shoeResult.foot}</div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
