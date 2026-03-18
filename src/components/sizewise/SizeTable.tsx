import { useAppSelector } from '@/store/hooks'
import type { TopRow, BottomRow, ShoeRow, Gender, Category } from '@/types/sizewise'

interface SizeTableProps {
  data: TopRow[] | BottomRow[] | ShoeRow[]
  gender: Gender
  category: Category
}

function fmt(range: [number, number], decimals = 1) {
  return `${range[0].toFixed(decimals)}–${range[1].toFixed(decimals)}`
}

function TopTable({ rows, unit }: { rows: TopRow[]; unit: 'cm' | 'in' }) {
  return (
    <table role="table" aria-label="Tops and outerwear size chart" style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px', fontFamily: 'var(--sw-font-sans)' }}>
      <thead>
        <tr style={{ borderBottom: '2px solid var(--sw-sand-3)', textAlign: 'left' }}>
          <th scope="col" style={{ padding: '10px 8px', color: 'var(--sw-ink-2)', fontWeight: 600, minWidth: '40px' }}>Size</th>
          <th scope="col" style={{ padding: '10px 8px', color: 'var(--sw-ink-2)', fontWeight: 600 }}>US</th>
          <th scope="col" style={{ padding: '10px 8px', color: 'var(--sw-ink-2)', fontWeight: 600 }}>EU</th>
          <th scope="col" style={{ padding: '10px 8px', color: 'var(--sw-ink-2)', fontWeight: 600 }}>UK</th>
          <th scope="col" style={{ padding: '10px 8px', color: 'var(--sw-ink-2)', fontWeight: 600 }}>Bust/Chest ({unit})</th>
          <th scope="col" style={{ padding: '10px 8px', color: 'var(--sw-ink-2)', fontWeight: 600 }}>Waist ({unit})</th>
          <th scope="col" style={{ padding: '10px 8px', color: 'var(--sw-ink-2)', fontWeight: 600 }}>Shoulder ({unit})</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.alpha} style={{ borderBottom: '1px solid var(--sw-sand-2)', minHeight: '44px' }}>
            <th scope="row" style={{ padding: '12px 8px', fontFamily: 'var(--sw-font-serif)', fontSize: '1rem', color: 'var(--sw-accent)', fontWeight: 400 }}>{row.alpha}</th>
            <td style={{ padding: '12px 8px', fontWeight: 500 }}>{row.usNumeric}</td>
            <td style={{ padding: '12px 8px', fontWeight: 500 }}>{row.euNumeric}</td>
            <td style={{ padding: '12px 8px', fontWeight: 500 }}>{row.ukNumeric}</td>
            <td style={{ padding: '12px 8px', color: 'var(--sw-ink-2)', fontVariantNumeric: 'tabular-nums' }}>{unit === 'cm' ? fmt(row.bustCm) : fmt(row.bustIn)}</td>
            <td style={{ padding: '12px 8px', color: 'var(--sw-ink-2)', fontVariantNumeric: 'tabular-nums' }}>{unit === 'cm' ? fmt(row.waistCm) : fmt(row.waistIn)}</td>
            <td style={{ padding: '12px 8px', color: 'var(--sw-ink-2)', fontVariantNumeric: 'tabular-nums' }}>{unit === 'cm' ? fmt(row.shoulderCm) : fmt(row.shoulderIn)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function BottomTable({ rows, unit }: { rows: BottomRow[]; unit: 'cm' | 'in' }) {
  const hasInseam = rows.some((r) => r.inseamCm)
  return (
    <table role="table" aria-label="Bottoms size chart" style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px', fontFamily: 'var(--sw-font-sans)' }}>
      <thead>
        <tr style={{ borderBottom: '2px solid var(--sw-sand-3)', textAlign: 'left' }}>
          <th scope="col" style={{ padding: '10px 8px', color: 'var(--sw-ink-2)', fontWeight: 600 }}>Size</th>
          <th scope="col" style={{ padding: '10px 8px', color: 'var(--sw-ink-2)', fontWeight: 600 }}>US</th>
          <th scope="col" style={{ padding: '10px 8px', color: 'var(--sw-ink-2)', fontWeight: 600 }}>EU</th>
          <th scope="col" style={{ padding: '10px 8px', color: 'var(--sw-ink-2)', fontWeight: 600 }}>UK</th>
          <th scope="col" style={{ padding: '10px 8px', color: 'var(--sw-ink-2)', fontWeight: 600 }}>Waist ({unit})</th>
          <th scope="col" style={{ padding: '10px 8px', color: 'var(--sw-ink-2)', fontWeight: 600 }}>Hips ({unit})</th>
          {hasInseam && <th scope="col" style={{ padding: '10px 8px', color: 'var(--sw-ink-2)', fontWeight: 600 }}>Inseam ({unit})</th>}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.alpha} style={{ borderBottom: '1px solid var(--sw-sand-2)', minHeight: '44px' }}>
            <th scope="row" style={{ padding: '12px 8px', fontFamily: 'var(--sw-font-serif)', fontSize: '1rem', color: 'var(--sw-accent)', fontWeight: 400 }}>{row.alpha}</th>
            <td style={{ padding: '12px 8px', fontWeight: 500 }}>{row.usNumeric}</td>
            <td style={{ padding: '12px 8px', fontWeight: 500 }}>{row.euNumeric}</td>
            <td style={{ padding: '12px 8px', fontWeight: 500 }}>{row.ukNumeric}</td>
            <td style={{ padding: '12px 8px', color: 'var(--sw-ink-2)', fontVariantNumeric: 'tabular-nums' }}>{unit === 'cm' ? fmt(row.waistCm) : fmt(row.waistIn)}</td>
            <td style={{ padding: '12px 8px', color: 'var(--sw-ink-2)', fontVariantNumeric: 'tabular-nums' }}>{unit === 'cm' ? fmt(row.hipsCm) : fmt(row.hipsIn)}</td>
            {hasInseam && <td style={{ padding: '12px 8px', color: 'var(--sw-ink-2)', fontVariantNumeric: 'tabular-nums' }}>{row.inseamCm && row.inseamIn ? (unit === 'cm' ? fmt(row.inseamCm) : fmt(row.inseamIn)) : '—'}</td>}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function ShoeTable({ rows, unit }: { rows: ShoeRow[]; unit: 'cm' | 'in' }) {
  return (
    <table role="table" aria-label="Shoe size chart" style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px', fontFamily: 'var(--sw-font-sans)' }}>
      <thead>
        <tr style={{ borderBottom: '2px solid var(--sw-sand-3)', textAlign: 'left' }}>
          <th scope="col" style={{ padding: '10px 8px', color: 'var(--sw-ink-2)', fontWeight: 600 }}>US</th>
          <th scope="col" style={{ padding: '10px 8px', color: 'var(--sw-ink-2)', fontWeight: 600 }}>EU</th>
          <th scope="col" style={{ padding: '10px 8px', color: 'var(--sw-ink-2)', fontWeight: 600 }}>UK</th>
          <th scope="col" style={{ padding: '10px 8px', color: 'var(--sw-ink-2)', fontWeight: 600 }}>JP (cm)</th>
          <th scope="col" style={{ padding: '10px 8px', color: 'var(--sw-ink-2)', fontWeight: 600 }}>Foot length ({unit})</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.us} style={{ borderBottom: '1px solid var(--sw-sand-2)' }}>
            <td style={{ padding: '12px 8px', fontFamily: 'var(--sw-font-serif)', fontSize: '1rem', color: 'var(--sw-accent)', fontWeight: 400 }}>{row.us}</td>
            <td style={{ padding: '12px 8px', fontWeight: 500 }}>{row.eu}</td>
            <td style={{ padding: '12px 8px', fontWeight: 500 }}>{row.uk}</td>
            <td style={{ padding: '12px 8px', fontWeight: 500 }}>{row.jpCm}</td>
            <td style={{ padding: '12px 8px', color: 'var(--sw-ink-2)', fontVariantNumeric: 'tabular-nums' }}>{unit === 'cm' ? row.footLengthCm.toFixed(1) : row.footLengthIn.toFixed(2)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default function SizeTable({ data, gender, category }: SizeTableProps) {
  const unit = useAppSelector((s) => s.sizewise.unit)

  return (
    <div
      data-el={`sw-table-${gender}-${category}`}
      style={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch' as React.CSSProperties['WebkitOverflowScrolling'] }}
      tabIndex={0}
      aria-label={`${gender}'s ${category} size chart — scroll horizontally for all columns`}
    >
      {category === 'tops' && <TopTable rows={data as TopRow[]} unit={unit} />}
      {category === 'bottoms' && <BottomTable rows={data as BottomRow[]} unit={unit} />}
      {category === 'shoes' && <ShoeTable rows={data as ShoeRow[]} unit={unit} />}
    </div>
  )
}
