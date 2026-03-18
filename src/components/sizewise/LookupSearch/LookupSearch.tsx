import { useState, useRef, useCallback } from 'react'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { setLookupQuery, selectBrand, clearBrand, addRecentBrand } from '@/store/sizewiseSlice'
import { brands } from '@/data/brands'
import type { BrandData } from '@/types/sizewise'
import BrandSuggestions from './BrandSuggestions'

export default function LookupSearch() {
  const dispatch = useAppDispatch()
  const query = useAppSelector((s) => s.sizewise.lookupQuery)
  const recentBrandIds = useAppSelector((s) => s.sizewise.lookupRecentBrands)

  const [focused, setFocused] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)
  const inputRef = useRef<HTMLInputElement>(null)

  const filtered = query.trim()
    ? brands.filter((b) => b.name.toLowerCase().includes(query.toLowerCase())).slice(0, 6)
    : []

  const recentBrands = recentBrandIds
    .map((id) => brands.find((b) => b.id === id))
    .filter((b): b is BrandData => !!b)

  const showDropdown = focused && (query.trim() !== '' || recentBrands.length > 0)
  const displayList = query.trim() ? filtered : recentBrands

  const handleSelect = useCallback((brand: BrandData) => {
    dispatch(selectBrand(brand.id))
    dispatch(setLookupQuery(brand.name))
    dispatch(addRecentBrand(brand.id))
    setFocused(false)
    setActiveIndex(-1)
  }, [dispatch])

  function handleKeyDown(e: React.KeyboardEvent) {
    if (!showDropdown) return
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIndex((i) => Math.min(i + 1, displayList.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIndex((i) => Math.max(i - 1, -1))
    } else if (e.key === 'Enter' && activeIndex >= 0) {
      e.preventDefault()
      handleSelect(displayList[activeIndex])
    } else if (e.key === 'Escape') {
      setFocused(false)
      setActiveIndex(-1)
    }
  }

  return (
    <div data-el="lookup-search" style={{ position: 'relative', marginBottom: '20px' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          height: '52px',
          border: `1.5px solid ${focused ? 'var(--sw-accent)' : 'var(--sw-sand-3)'}`,
          borderRadius: showDropdown ? 'var(--sw-radius) var(--sw-radius) 0 0' : 'var(--sw-radius)',
          background: 'var(--sw-white)',
          padding: '0 14px',
          gap: '10px',
          transition: 'border-color 0.15s',
          boxShadow: 'var(--sw-shadow)',
        }}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ flexShrink: 0, color: 'var(--sw-ink-3)' }}>
          <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.8" />
          <path d="M16.5 16.5L21 21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
        <input
          ref={inputRef}
          type="text"
          role="combobox"
          aria-label="Search for a brand"
          aria-expanded={showDropdown}
          aria-controls="brand-suggestions"
          aria-autocomplete="list"
          placeholder="Search brand..."
          value={query}
          onChange={(e) => {
            dispatch(setLookupQuery(e.target.value))
            dispatch(clearBrand())
            setActiveIndex(-1)
          }}
          onFocus={() => setFocused(true)}
          onBlur={() => setTimeout(() => setFocused(false), 150)}
          onKeyDown={handleKeyDown}
          style={{
            flex: 1,
            border: 'none',
            outline: 'none',
            fontSize: '16px',
            fontFamily: 'var(--sw-font-sans)',
            background: 'transparent',
            color: 'var(--sw-ink)',
          }}
        />
        {query && (
          <button
            onClick={() => { dispatch(clearBrand()); inputRef.current?.focus() }}
            aria-label="Clear search"
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--sw-ink-3)', padding: '4px', minHeight: '44px', minWidth: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            ×
          </button>
        )}
      </div>
      <BrandSuggestions
        brands={filtered}
        selectedId={null}
        query={query}
        onSelect={handleSelect}
        recentBrands={recentBrands}
        visible={showDropdown}
        activeIndex={activeIndex}
      />
    </div>
  )
}
