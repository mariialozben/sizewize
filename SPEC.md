# Sizewise — Product Specification
**Version:** 1.0  
**Phases covered:** 1 · 2 · 3  
**Stack:** React · TypeScript · Vite · CSS custom properties  
**Target:** Mobile-first web app (375px base), responsive to desktop

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Tech Stack & File Structure](#2-tech-stack--file-structure)
3. [Design System](#3-design-system)
4. [Phase 1 — Size Reference Tables](#4-phase-1--size-reference-tables)
5. [Phase 2 — Fit Quiz & Profile](#5-phase-2--fit-quiz--profile)
6. [Phase 3 — Size Lookup & Recommendations](#6-phase-3--size-lookup--recommendations)
7. [Data Schemas](#7-data-schemas)
8. [Accessibility Requirements](#8-accessibility-requirements)
9. [CLAUDE.md Template](#9-claudemd-template)

---

## 1. Project Overview

### What it is
A mobile-first web application that helps users find the correct clothing and shoe size across brands, countries, and sizing systems — covering Alpha (XS–XXL), Numeric (US/EU/UK), and Body Measurement systems (cm and inches).

### Core user promise
> "Know your size in any brand, in any country, without a tape measure."

### What makes it different from existing tools
- Nuanced fit language — not just "you're a Medium" but "M fits your chest well, may run short in torso"
- Cross-brand memory — looks up once, remembered forever
- Three input modes — quiz (no tools needed), manual measurements, AR scan (Phase 5)
- On-device first — no account required, all data in localStorage

### Non-goals (not in scope for Phases 1–3)
- Native mobile app
- Backend / cloud sync
- AR body scanning (Phase 5)
- Social sharing (Phase 5)

---

## 2. Tech Stack & File Structure

### Stack
- **Framework:** React 18 + TypeScript (strict mode)
- **Build tool:** Vite 5
- **Styling:** CSS custom properties (design tokens in `tokens.css`) + CSS Modules per component
- **State:** React Context for global state (unit toggle, active tab); Zustand for profile state
- **Routing:** React Router v6 — hash-based (`#/lookup`, `#/profile`, etc.)
- **Fonts:** DM Serif Display + DM Sans via Google Fonts
- **No UI component libraries** — all components hand-built
- **Testing:** Vitest + React Testing Library; axe-core for accessibility audits

### Recommended file structure
```
sizewise/
├── index.html
├── vite.config.ts
├── tsconfig.json
├── package.json
├── CLAUDE.md                          ← project rules for Claude Code
│
├── public/
│   └── favicon.svg
│
└── src/
    ├── main.tsx
    ├── App.tsx
    │
    ├── styles/
    │   └── tokens.css                 ← ALL design tokens (build this first)
    │
    ├── data/
    │   ├── tops.json                  ← women's + men's tops size rows
    │   ├── bottoms.json               ← women's + men's bottoms size rows
    │   ├── shoes.json                 ← women's + men's shoe size rows
    │   ├── brands.json                ← brand size offsets + notes
    │   └── tips.json                  ← rotating fit tips for home screen
    │
    ├── types/
    │   └── index.ts                   ← all TypeScript interfaces
    │
    ├── context/
    │   ├── UnitContext.tsx            ← cm / in global toggle
    │   └── ProfileContext.tsx         ← fit profile (Phase 2+)
    │
    ├── hooks/
    │   ├── useLocalStorage.ts
    │   └── useProfile.ts              ← Phase 2+
    │
    ├── lib/
    │   ├── recommend.ts               ← recommendation engine (Phase 3)
    │   ├── confidence.ts              ← confidence scoring (Phase 2+)
    │   └── convert.ts                 ← unit conversion helpers
    │
    ├── components/
    │   ├── layout/
    │   │   ├── Header.tsx
    │   │   ├── BottomNav.tsx
    │   │   └── SkipLink.tsx
    │   │
    │   ├── ui/
    │   │   ├── SizeTable.tsx
    │   │   ├── Callout.tsx
    │   │   ├── Badge.tsx
    │   │   ├── Sheet.tsx              ← bottom sheet modal
    │   │   ├── ProgressBar.tsx
    │   │   └── UnitToggle.tsx
    │   │
    │   └── features/
    │       ├── QuickConverter.tsx
    │       ├── MeasureGuide.tsx
    │       ├── FitQuiz.tsx            ← Phase 2
    │       ├── ProfileCard.tsx        ← Phase 2
    │       ├── LookupSearch.tsx       ← Phase 3
    │       └── RecommendationCard.tsx ← Phase 3
    │
    └── pages/
        ├── Home.tsx
        ├── Lookup.tsx
        ├── Profile.tsx
        └── Settings.tsx
```

---

## 3. Design System

**Build `src/styles/tokens.css` first — before writing any component.**  
Every colour, spacing value, and font reference in the entire app must come from these tokens.

### 3.1 Colour tokens

```css
:root {
  /* Core surfaces */
  --ink:         #1a1714;   /* primary text, dark bg */
  --ink-2:       #4a4540;   /* secondary text */
  --ink-3:       #8a8480;   /* placeholder, muted */
  --white:       #ffffff;   /* card surfaces */
  --sand:        #f5f2ed;   /* page background */
  --sand-2:      #ede8e1;   /* subtle fills, callout bg */
  --sand-3:      #ddd7ce;   /* borders, dividers */

  /* Accent — warm terracotta */
  --accent:      #c8502a;   /* primary CTA, alpha size labels, links */
  --accent-2:    #e8d4cc;   /* accent tints */
  --accent-dark: #9e3d1e;   /* hover on accent */

  /* Semantic badges */
  --teal:        #1a6b5a;   /* EU badge text */
  --teal-2:      #c8e8e0;   /* EU badge background */
  --blue:        #1a4a7a;   /* US badge text */
  --blue-2:      #ccdcf0;   /* US badge background */
  --amber:       #a06010;   /* warning text */
  --amber-2:     #f5e6cc;   /* warning background */
  --green:       #1a6b2a;   /* success / correct fit */
  --green-2:     #c8ecd0;   /* success background */
  --red:         #a02020;   /* error / wrong fit */
  --red-2:       #f5cccc;   /* error background */
}
```

### 3.2 Typography tokens

```css
:root {
  --font-serif: 'DM Serif Display', Georgia, serif;
  --font-sans:  'DM Sans', system-ui, sans-serif;

  --text-xs:   11px;
  --text-sm:   13px;
  --text-base: 16px;
  --text-lg:   18px;
  --text-xl:   clamp(1.4rem, 5vw, 1.8rem);
  --text-2xl:  clamp(1.8rem, 7vw, 2.4rem);
}
```

### 3.3 Spacing & layout tokens

```css
:root {
  --space-1:  4px;
  --space-2:  8px;
  --space-3:  12px;
  --space-4:  16px;
  --space-5:  20px;
  --space-6:  24px;
  --space-8:  32px;
  --space-10: 40px;

  --content-max: 640px;   /* all content centred within this */
  --page-pad:    20px;    /* horizontal padding on mobile */
  --radius:      12px;    /* cards */
  --radius-sm:   8px;     /* inputs, buttons, small elements */
  --radius-pill: 100px;   /* tabs, toggles */

  --shadow:    0 2px 16px rgba(0,0,0,0.08);
  --shadow-md: 0 4px 24px rgba(0,0,0,0.12);
  --transition: 0.18s ease;
}
```

### 3.4 Component rules

**Buttons**
- Primary: `background: var(--accent)`, white text, `border-radius: var(--radius-sm)`, height 48px, `font-weight: 500`
- Secondary: transparent bg, `border: 1.5px solid var(--sand-3)`, `color: var(--ink-2)`
- Ghost: no border, no bg, `color: var(--accent)`
- All buttons: minimum 44×44px touch target

**Inputs & selects**
- Height: 48px on mobile
- Font-size: **minimum 16px** (prevents iOS Safari auto-zoom on focus — never go below this)
- Border: `1px solid var(--sand-3)`, focus: `outline: 2px solid var(--accent); outline-offset: 0`
- Border-radius: `var(--radius-sm)`

**Cards**
- Background: `var(--white)`
- Border: `1px solid var(--sand-3)`
- Border-radius: `var(--radius)`
- Box-shadow: `var(--shadow)`
- `overflow: hidden`

**Badges**
- Height: 22px, padding: `3px 10px`
- Font-size: 11px, font-weight: 500, letter-spacing: 0.03em
- Border-radius: `var(--radius-pill)`

**Size tables**
- Font-size: 13px
- Row height: minimum 44px
- Horizontal scroll wrapper: `overflow-x: auto; -webkit-overflow-scrolling: touch; scrollbar-width: thin`
- Alpha size column: `font-family: var(--font-serif); color: var(--accent); font-size: 1rem`
- Numeric size column: `font-weight: 500`

**Dark mode**  
Wrap all tokens in `@media (prefers-color-scheme: dark)` with inverted surface colours. Every colour used in the app must work in both modes.

**Reduced motion**  
All animations and transitions wrapped in `@media (prefers-reduced-motion: no-preference)`.

---

## 4. Phase 1 — Size Reference Tables

**Goal:** A fully usable, accessible size reference tool. No account, no profile, no backend.  
**Ship criteria:** All items in the accessibility checklist (Section 8) pass before Phase 1 is considered done.

---

### 4.1 App shell

#### Header
```
height: 56px mobile / 64px desktop
position: sticky top 0, z-index: 100
background: var(--ink)
left:  logo — "sizewise" in DM Serif Display, --text-lg
       "wise" wrapped in <span style="color: var(--accent)">
right: UnitToggle component (cm / in)
```

Logo markup:
```tsx
<span className="logo">size<span>wise</span></span>
```

#### UnitToggle component
- Two-button pill: `cm` and `in`
- Stored in `UnitContext` and persisted to `localStorage` key `sizewise_unit`
- Active button: `background: var(--accent); color: white`
- Inactive button: `color: rgba(255,255,255,0.55)`
- Both buttons: `aria-pressed` attribute updated on toggle
- On toggle: all `.meas-col` cells across all tables update instantly (no animation)

#### Bottom navigation (mobile, ≤640px)
```
position: fixed bottom 0
height: 56px + env(safe-area-inset-bottom)
background: var(--white)
border-top: 1px solid var(--sand-3)
z-index: 100
```

4 tabs:
| Tab | Icon | Label | Route |
|-----|------|-------|-------|
| Home | house SVG | Home | `#/` |
| Lookup | search SVG | Lookup | `#/lookup` |
| Profile | person SVG | Profile | `#/profile` |
| Settings | gear SVG | Settings | `#/settings` |

- Active tab: icon and label colour `var(--accent)`
- Body content: `padding-bottom: calc(56px + env(safe-area-inset-bottom))`
- All SVG icons: `aria-hidden="true"`, adjacent `<span>` with visible label text

#### Skip link
```tsx
<a href="#main-content" className="skip-link">Skip to main content</a>
```
- Visually hidden until focused
- On focus: appears top-left, `background: var(--accent)`, white text
- `z-index: 9999`

#### Page structure (semantic HTML)
```html
<body>
  <a href="#main-content" class="skip-link">Skip to main content</a>
  <header role="banner">…</header>
  <nav class="tab-nav" role="tablist" aria-label="Size category">…</nav>
  <main id="main-content" role="main">…</main>
  <nav class="bottom-nav" role="navigation" aria-label="Main navigation">…</nav>
</body>
```

---

### 4.2 Category tabs (within Lookup and Home)

Horizontal scrolling pill tabs — these are the size category selectors:

```
Tops & outerwear  |  Bottoms & jeans  |  Shoes  |  How to measure
```

- `overflow-x: auto; scrollbar-width: none; -webkit-overflow-scrolling: touch`
- `role="tablist"`, each button has `role="tab"`, `aria-selected`, `aria-controls`
- Active: `background: var(--ink); color: var(--sand)`
- Inactive: `background: var(--sand-2); border: 1.5px solid var(--sand-3); color: var(--ink-2)`
- Panel switch: fade + 4px translateY, 0.2s ease (inside `prefers-reduced-motion` wrapper)

---

### 4.3 Size data files

Build all four JSON files in `src/data/` before building any table component.

#### `tops.json` — structure per row

```json
{
  "alpha": "M",
  "us_numeric": "8–10",
  "eu_numeric": "40–42",
  "uk_numeric": "12–14",
  "bust_cm": [91, 97],
  "bust_in": [36.0, 38.0],
  "waist_cm": [73, 78],
  "waist_in": [28.75, 30.75],
  "shoulder_cm": [45, 47],
  "shoulder_in": [17.75, 18.5]
}
```

Women's rows: XS, S, M, L, XL, XXL  
Men's rows: XS, S, M, L, XL, XXL  

#### Women's tops — complete data

| Alpha | US | EU | UK | Bust cm | Bust in | Waist cm | Waist in |
|---|---|---|---|---|---|---|---|
| XS | 0–2 | 32–34 | 4–6 | 79–84 | 31–33 | 61–66 | 24–26 |
| S | 4–6 | 36–38 | 8–10 | 85–90 | 33.5–35.5 | 67–72 | 26.5–28.5 |
| M | 8–10 | 40–42 | 12–14 | 91–97 | 36–38 | 73–78 | 29–31 |
| L | 12–14 | 44–46 | 16–18 | 98–105 | 38.5–41.5 | 79–86 | 31–34 |
| XL | 16–18 | 48–50 | 20–22 | 106–114 | 42–45 | 87–95 | 34–37.5 |
| XXL | 20–22 | 52–54 | 24–26 | 115–124 | 45.5–49 | 96–105 | 38–41 |

#### Men's tops — complete data

| Alpha | EU/US | Chest cm | Chest in | Waist cm | Waist in | Shoulder cm | Shoulder in |
|---|---|---|---|---|---|---|---|
| XS | 44–46 | 82–88 | 32–34.5 | 68–74 | 27–29 | 41–43 | 16–17 |
| S | 46–48 | 89–95 | 35–37.5 | 75–81 | 29.5–32 | 43–45 | 17–17.75 |
| M | 48–50 | 96–102 | 38–40 | 82–88 | 32.5–34.5 | 45–47 | 17.75–18.5 |
| L | 52–54 | 103–110 | 40.5–43 | 89–96 | 35–38 | 47–49 | 18.5–19.5 |
| XL | 56–58 | 111–119 | 44–47 | 97–105 | 38–41 | 49–51 | 19.25–20 |
| XXL | 60–62 | 120–129 | 47–51 | 106–115 | 42–45 | 51–54 | 20–21.25 |

#### `bottoms.json` — structure per row

```json
{
  "alpha": "M",
  "us_numeric": "8–10",
  "eu_numeric": "40–42",
  "uk_numeric": "12–14",
  "waist_cm": [70, 75],
  "waist_in": [27.5, 29.5],
  "hips_cm": [95, 100],
  "hips_in": [37.5, 39.5],
  "inseam_cm": [79, 81],
  "inseam_in": [31.0, 32.0]
}
```

Men's bottoms also include:
```json
{
  "us_waist_jeans": "32–33"
}
```

#### Women's bottoms — complete data

| Alpha | US | EU | UK | Waist cm | Waist in | Hips cm | Hips in |
|---|---|---|---|---|---|---|---|
| XS | 0–2 | 32–34 | 4–6 | 60–64 | 23.5–25 | 85–89 | 33.5–35 |
| S | 4–6 | 36–38 | 8–10 | 65–69 | 25.5–27 | 90–94 | 35.5–37 |
| M | 8–10 | 40–42 | 12–14 | 70–75 | 27.5–29.5 | 95–100 | 37.5–39.5 |
| L | 12–14 | 44–46 | 16–18 | 76–83 | 30–32.5 | 101–108 | 40–42.5 |
| XL | 16–18 | 48–50 | 20–22 | 84–92 | 33–36 | 109–117 | 43–46 |
| XXL | 20–22 | 52–54 | 24–26 | 93–102 | 36.5–40 | 118–127 | 46.5–50 |

#### Men's bottoms — complete data

| Alpha | US waist | EU | Waist cm | Waist in | Hips cm | Hips in | Inseam cm | Inseam in |
|---|---|---|---|---|---|---|---|---|
| XS | 28–29 | 44–46 | 71–74 | 28–29 | 87–91 | 34–36 | 76–81 | 30–32 |
| S | 30–31 | 46–48 | 75–79 | 29.5–31 | 92–96 | 36–38 | 79–84 | 31–33 |
| M | 32–33 | 50–52 | 80–84 | 31.5–33 | 97–101 | 38–40 | 81–86 | 32–34 |
| L | 34–36 | 54–56 | 85–92 | 33.5–36 | 102–108 | 40–42.5 | 83–88 | 33–35 |
| XL | 38–40 | 58–60 | 93–102 | 36.5–40 | 109–116 | 43–46 | 83–88 | 33–35 |
| XXL | 42–44 | 62–64 | 103–112 | 40.5–44 | 117–125 | 46–49 | 83–88 | 33–35 |

#### `shoes.json` — structure per row

```json
{
  "us": "8",
  "eu": "38–39",
  "uk": "5.5",
  "jp_cm": "25",
  "foot_length_cm": 24.6,
  "foot_length_in": 9.69
}
```

#### Women's shoes — complete data

| US | EU | UK | JP cm | Foot length cm | Foot length in |
|---|---|---|---|---|---|
| 5 | 35–36 | 2.5–3 | 22 | 21.6 | 8.5 |
| 5.5 | 36 | 3 | 22.5 | 22.2 | 8.75 |
| 6 | 36–37 | 3.5 | 23 | 22.5 | 8.875 |
| 6.5 | 37 | 4 | 23.5 | 23.2 | 9.125 |
| 7 | 37–38 | 4.5 | 24 | 23.5 | 9.25 |
| 7.5 | 38 | 5 | 24.5 | 24.1 | 9.5 |
| 8 | 38–39 | 5.5 | 25 | 24.6 | 9.6875 |
| 8.5 | 39 | 6 | 25.5 | 25.1 | 9.875 |
| 9 | 39–40 | 6.5 | 26 | 25.4 | 10.0 |
| 9.5 | 40 | 7 | 26 | 25.9 | 10.2 |
| 10 | 40–41 | 7.5 | 26.5 | 26.2 | 10.3125 |
| 11 | 42 | 8.5 | 27.5 | 27.3 | 10.75 |

#### Men's shoes — complete data

| US | EU | UK | JP cm | Foot length cm | Foot length in |
|---|---|---|---|---|---|
| 6 | 39 | 5.5 | 24 | 24.0 | 9.5 |
| 6.5 | 39–40 | 6 | 24.5 | 24.4 | 9.625 |
| 7 | 40 | 6.5 | 25 | 24.8 | 9.75 |
| 7.5 | 40–41 | 7 | 25.5 | 25.1 | 9.875 |
| 8 | 41 | 7.5 | 26 | 25.4 | 10.0 |
| 8.5 | 41–42 | 8 | 26.5 | 25.7 | 10.125 |
| 9 | 42 | 8.5 | 27 | 26.2 | 10.3125 |
| 9.5 | 42–43 | 9 | 27.5 | 26.5 | 10.4375 |
| 10 | 43 | 9.5 | 28 | 26.8 | 10.5625 |
| 10.5 | 43–44 | 10 | 28.5 | 27.1 | 10.6875 |
| 11 | 44 | 10.5 | 29 | 27.6 | 10.875 |
| 12 | 45 | 11.5 | 30 | 28.3 | 11.125 |
| 13 | 46 | 12.5 | 31 | 29.0 | 11.4375 |

#### `brands.json` — stub for Phase 3

```json
[
  {
    "id": "zara",
    "name": "Zara",
    "tops_offset": 0,
    "bottoms_offset": 0,
    "shoes_offset": 0,
    "notes": "Runs true to EU size",
    "region": "global",
    "categories": ["tops", "bottoms", "shoes"]
  },
  {
    "id": "hm",
    "name": "H&M",
    "tops_offset": 1,
    "bottoms_offset": 1,
    "shoes_offset": 0,
    "notes": "Runs small — size up one",
    "region": "global",
    "categories": ["tops", "bottoms", "shoes"]
  },
  {
    "id": "uniqlo",
    "name": "Uniqlo",
    "tops_offset": 1,
    "bottoms_offset": 0,
    "shoes_offset": 0,
    "notes": "Asian fit — size up for Western proportions",
    "region": "global",
    "categories": ["tops", "bottoms", "shoes"]
  },
  {
    "id": "levis",
    "name": "Levi's",
    "tops_offset": 0,
    "bottoms_offset": 0,
    "shoes_offset": 0,
    "notes": "Runs true to US denim sizing",
    "region": "us",
    "categories": ["bottoms"]
  },
  {
    "id": "nike",
    "name": "Nike",
    "tops_offset": 0,
    "bottoms_offset": 0,
    "shoes_offset": 0,
    "notes": "Runs true; athletic fit is slimmer than standard",
    "region": "global",
    "categories": ["tops", "bottoms", "shoes"]
  },
  {
    "id": "adidas",
    "name": "Adidas",
    "tops_offset": 0,
    "bottoms_offset": 0,
    "shoes_offset": 0,
    "notes": "Runs true to EU size",
    "region": "global",
    "categories": ["tops", "bottoms", "shoes"]
  },
  {
    "id": "mango",
    "name": "Mango",
    "tops_offset": 1,
    "bottoms_offset": 1,
    "shoes_offset": 0,
    "notes": "Runs small — size up one",
    "region": "eu",
    "categories": ["tops", "bottoms"]
  },
  {
    "id": "cos",
    "name": "COS",
    "tops_offset": 0,
    "bottoms_offset": 0,
    "shoes_offset": 0,
    "notes": "Relaxed Scandinavian fit — true to EU",
    "region": "eu",
    "categories": ["tops", "bottoms", "shoes"]
  }
]
```

The `offset` field represents size steps to shift from a user's baseline. Positive = brand runs small (size up). Negative = brand runs large (size down). Zero = true to standard.

---

### 4.4 SizeTable component

```tsx
interface SizeTableProps {
  data: SizeRow[];
  unit: 'cm' | 'in';
  gender: 'women' | 'men';
  category: 'tops' | 'bottoms' | 'shoes';
  caption: string;
}
```

**Rendering rules:**
- Wrap in `<div class="size-table-wrap">` (horizontal scroll container)
- `<table>` with `aria-label` equal to `caption` prop
- `<caption>` element with the same text (visually hidden for screen readers)
- All column headers: `<th scope="col">`
- Alpha size column: `<th scope="row">` (it's a row header)
- Measurement cells: `class="meas-col"`, `data-cm="79–84"`, `data-in='31–33"'`
- On unit change from context, all `.meas-col` cells read their `data-cm` or `data-in` attribute and update `textContent`
- Column header unit label: `<span class="unit-label">(cm)</span>` — updates on toggle
- Hover state on `<tr>`: `background: var(--sand)`

**Accessibility:**
- `role="table"` on `<table>` only if it's not a native `<table>` element (prefer native)
- `aria-label` on scroll wrapper describing the scroll affordance on mobile
- `tabindex="0"` on scroll wrapper so keyboard users can scroll it

---

### 4.5 How to Measure screen

Route: `#/measure` (also accessible as a tab within the category nav)

Display as a 2-column grid on mobile (≥375px), 3-column on tablet (≥600px).

#### Measurement cards — complete content

| Measurement | Location | How to measure |
|---|---|---|
| Bust / Chest | Fullest chest | Tape around the fullest part of your chest, parallel to the floor. Keep tape snug but not tight. |
| Waist | Narrowest torso | Measure around the narrowest part of your torso, roughly 2–3 cm above your navel. |
| Hips | Fullest seat | Stand with feet together. Measure around the fullest part of your hips and seat, about 20 cm below your waist. |
| Shoulder width | Back shoulder seam | Measure across the back from the edge of one shoulder to the other, along the natural shoulder seam line. |
| Inseam | Inner leg length | Measure from the crotch seam down the inner leg to the floor. Best done with help. |
| Foot length | Heel to longest toe | Stand on a flat surface. Measure from the back of your heel to the tip of your longest toe. |
| Foot width | Widest part of foot | Measure across the widest part of your foot (usually across the ball). |

Each card:
```html
<div class="measure-item" role="article">
  <p class="measure-label">Bust / Chest</p>
  <p class="measure-name">Fullest chest circumference</p>
  <p class="measure-desc">Tape around the fullest part of your chest…</p>
</div>
```

#### Measurement converter (within this screen)

A simple live converter, no submit button:

```
Input field (number, any unit)
From: [cm ▾] / [in ▾]  →  Result displayed large below

Formula: cm = in × 2.54 | in = cm ÷ 2.54
Round to 1 decimal place
aria-live="polite" on result
```

---

### 4.6 Quick Converter widget

Appears at the bottom of each size category panel (Tops, Bottoms, Shoes).  
Dark background card (`background: var(--ink)`).

```tsx
interface QuickConverterProps {
  category: 'tops' | 'bottoms' | 'shoes';
}
```

**Tops / Bottoms converter:**
- Gender selector (women / men)
- Alpha size selector (XS → XXL)
- On change: instantly shows US numeric, EU numeric, UK, and measurement range
- `aria-live="polite"` on result region

**Shoes converter:**
- Gender selector
- US size input (number, step 0.5)
- On change: shows EU, UK, JP, foot length in selected unit

**Result display:**
```
Size L in women's tops
─────────────────────
US 12–14  ·  EU 44–46  ·  UK 16–18
Bust: 98–105 cm  ·  Waist: 79–86 cm
```

---

### 4.7 Home tab (Phase 1 version)

Route: `#/`

- Hero heading: "Find your size, anywhere you shop." (DM Serif Display)
- Subtext: "Alpha, numeric, and body measurement conversions for US and EU sizing."
- 4 quick-access cards linking to each category tab (Tops, Bottoms, Shoes, Measure)
- Each card: category name, one-line description, arrow icon

---

## 5. Phase 2 — Fit Quiz & Profile

**Goal:** A personal baseline size profile built from a 5-question quiz. Stored entirely in `localStorage`. No backend required.  
**Depends on:** Phase 1 complete and passing accessibility checklist.

---

### 5.1 Onboarding trigger

- Check `localStorage` for key `sizewise_profile` on app load
- If absent: show onboarding overlay on first visit to Home or Profile tab
- Overlay can be dismissed with "Skip for now" at any point
- Once dismissed, never auto-show again (set `sizewise_onboarding_skipped: true`)
- Profile tab always shows "Complete your profile" banner until quiz is done

---

### 5.2 Welcome screen

Full-screen overlay or route `#/onboarding`:

```
[DM Serif Display, large]
"Your size, everywhere."

[Body text]
"Answer 5 quick questions and we'll remember your size
across every brand — no tape measure needed."

[Primary button]  Get started
[Ghost button]    Skip — browse size charts instead
```

---

### 5.3 Fit quiz — 5 screens

Each question occupies the full screen. Progress shown as `"2 of 5"` and a thin progress bar at the top.

"Skip this question" always visible as ghost text link (except Q1).  
"Back" button always visible (returns to previous question).

---

**Q1 — How do you shop?**

```
Single select, large tap targets (min 64px height each):

  ○  Women's sizing
  ○  Men's sizing
  ○  I shop both — I'll switch when looking up sizes
```

Stored as: `gender: 'women' | 'men' | 'both'`  
This field is required — no skip.

---

**Q2 — How tall are you?**

```
Segmented inputs showing based on unit toggle:

cm mode:  [   ] cm        (placeholder: 170)
in mode:  [  ] ft  [  ] in  (placeholder: 5 ft 7 in)

Validation:
  min: 120cm / 3ft 11in
  max: 230cm / 7ft 7in
  Show inline error if out of range
```

Stored as: `height_cm: number | null`  
Convert feet+inches to cm on save: `cm = (feet × 30.48) + (inches × 2.54)`

---

**Q3 — Approximately how much do you weigh?** *(optional)*

```
[  ] kg  or  [  ] lbs   (toggle between units)

Subtitle: "This helps us estimate proportions — never shared or stored externally."
Ghost link: "Skip this question"

Validation:
  min: 30kg / 66lbs
  max: 300kg / 660lbs
```

Stored as: `weight_kg: number | null`

---

**Q4 — Which best describes your proportions?**

```
5 options, each a card with a simple SVG silhouette illustration:

  ○  [silhouette] Shoulders and hips roughly equal
  ○  [silhouette] Shoulders wider than hips
  ○  [silhouette] Hips wider than shoulders
  ○  [silhouette] Waist clearly defined
  ○              I'm not sure — skip this
```

SVG silhouettes: simple abstract shapes (no gendered assumptions). Use basic geometric forms — ovals, rectangles — to illustrate shoulder-to-hip ratio differences.

Stored as: `body_shape: 'balanced' | 'broad_shoulders' | 'broad_hips' | 'defined_waist' | 'unsure'`

---

**Q5 — How do you prefer your clothes to fit?**

```
4 options (no illustrations needed):

  ○  Relaxed / loose — I like room to move
  ○  Regular / standard — not too tight, not too loose
  ○  Fitted / slim — I like clothes close to the body
  ○  It depends on the garment
```

Stored as: `fit_preference: 'relaxed' | 'regular' | 'fitted' | 'varies'`

---

### 5.4 Profile ready screen

Shown immediately after Q5 is answered:

```
[DM Serif Display]
"Your profile is ready."

[Profile summary card — dark background]
  Women's tops:     M – L
  Women's bottoms:  M
  Shoes:            EU 38–39

Profile accuracy: 42%
[thin progress bar]

[Body text]
"Add your measurements for better accuracy."

[Primary button]  Start looking up sizes →
[Ghost button]    Add my measurements
```

---

### 5.5 Baseline inference logic

Located in `src/lib/confidence.ts`:

```typescript
function inferBaseline(profile: FitProfile): Baseline {
  // 1. Use height + weight to estimate BMI range → alpha size range
  // 2. Adjust alpha by body shape:
  //    broad_shoulders → tops size up 0.5 step
  //    broad_hips → bottoms size up 0.5 step
  //    defined_waist → no adjustment (standard proportions)
  // 3. Adjust by fit preference:
  //    relaxed → size up 1 step
  //    fitted  → size down 1 step
  //    regular / varies → no adjustment
  // 4. Map resulting alpha to US, EU, UK numerics
  // 5. Return baseline + confidence score
}
```

**Alpha size from BMI (women's tops, starting point):**
```
BMI < 18.5               → XS
BMI 18.5–21              → S
BMI 21–24                → M
BMI 24–27                → L
BMI 27–30                → XL
BMI > 30                 → XXL
```

Note: These are heuristics only. Body shape and fit preference adjustments are applied after. Always show a range (e.g. "M–L") rather than a single size when the inference is uncertain.

---

### 5.6 Confidence scoring

```typescript
function calculateConfidence(profile: FitProfile): number {
  let score = 0;

  // Quiz completion
  if (profile.quiz_completed)           score += 30;
  if (profile.height_cm !== null)       score += 10;
  if (profile.weight_kg !== null)       score += 8;
  if (profile.body_shape !== 'unsure')  score += 7;

  // Measurements (Phase 2 manual entry)
  const meas = profile.measurements;
  if (meas.bust_cm)     score += 8;
  if (meas.waist_cm)    score += 8;
  if (meas.hips_cm)     score += 6;
  if (meas.shoulder_cm) score += 5;
  if (meas.inseam_cm)   score += 5;
  if (meas.foot_length_cm) score += 5;

  // Fit history confirmations (Phase 3+)
  const confirmed = profile.fit_history.filter(r => r.outcome === 'fits').length;
  score += Math.min(confirmed * 4, 16);  // max 16 from history

  return Math.min(Math.round(score), 98); // never claim 100%
}
```

---

### 5.7 Profile tab (Phase 2)

Route: `#/profile`

**Section 1 — Fit summary card**

Dark background (`var(--ink)`), full-width card at top of screen:

```
[DM Serif Display, large]
"Your fit profile"

Tops:    M – L    (women's) / M (men's)
Bottoms: M        
Shoes:   EU 38–39 / US 8

Profile accuracy
[circular progress indicator — CSS only, no canvas]  42%
"Add measurements to improve accuracy"
```

Circular progress: SVG circle with `stroke-dasharray` and `stroke-dashoffset` calculated from percentage. Animate on mount using CSS transition (inside `prefers-reduced-motion`).

**Section 2 — Body measurements**

Grid of editable measurement fields:

```
Bust / Chest   —  [tap to edit]
Waist          —  [tap to edit]
Hips           —  —
Shoulder       —  —
Inseam         —  —
Foot length    —  —
```

- Tapping a "—" or existing value opens an inline input
- Input saves on blur or Enter key press
- Value displays in current unit (respects global cm/in toggle)
- After saving a measurement, recalculate confidence and animate the progress indicator

**Section 3 — Fit preferences**

Shows quiz answers with edit button:

```
Shopping for:   Women's sizing  [Edit]
Height:         168 cm          [Edit]
Body shape:     Hips wider      [Edit]
Fit preference: Regular         [Edit]
```

Tapping "Edit" returns to that specific quiz question (not the whole quiz).

**Section 4 — Improve accuracy banner**

Shown when confidence < 80%:

```
[Callout, left border accent]
"Add your chest, waist, and hip measurements to get 
more accurate brand recommendations."
[Button] Add measurements →
```

---

### 5.8 Profile localStorage schema

Key: `sizewise_profile`  
Value: JSON string of `FitProfile` object.

```typescript
interface FitProfile {
  version: 1;                    // increment if schema changes
  created_at: string;            // ISO 8601
  updated_at: string;
  quiz_completed: boolean;

  // Quiz answers
  gender: 'women' | 'men' | 'both';
  height_cm: number | null;
  weight_kg: number | null;
  body_shape: 'balanced' | 'broad_shoulders' | 'broad_hips'
            | 'defined_waist' | 'unsure';
  fit_preference: 'relaxed' | 'regular' | 'fitted' | 'varies';

  // Manual measurements
  measurements: {
    bust_cm:       number | null;
    waist_cm:      number | null;
    hips_cm:       number | null;
    shoulder_cm:   number | null;
    inseam_cm:     number | null;
    foot_length_cm: number | null;
    foot_width_cm: number | null;
  };

  // Derived baseline (recalculated when quiz or measurements change)
  baseline: {
    tops_alpha:    string | null;    // e.g. "M–L"
    bottoms_alpha: string | null;
    us_top_size:   string | null;
    eu_top_size:   string | null;
    shoe_us:       string | null;
    shoe_eu:       string | null;
  };

  confidence: number;              // 0–98
  fit_history: FitRecord[];        // populated in Phase 3
  share_token: string | null;      // populated in Phase 5
}
```

**Schema migration:**  
On app load, read `version` from stored profile. If `version < current`, run migration function before use. Never silently overwrite — always migrate forward.

---

## 6. Phase 3 — Size Lookup & Recommendations

**Goal:** Users look up their size for any brand and receive a nuanced recommendation card with fit notes — not just a size label.  
**Depends on:** Phase 2 complete.

---

### 6.1 Lookup tab

Route: `#/lookup`

**Layout (top to bottom):**
1. Search bar (prominent, auto-focused on tab switch)
2. Category pill tabs (Tops / Bottoms / Shoes)
3. Gender toggle (Women / Men) — persists across searches
4. Result card (shown after brand selected)
5. Quick Converter widget (collapsed by default, expandable)

---

### 6.2 Search bar

```
[🔍] Search brand...                    [×]
```

- Height: 52px
- Font-size: 16px (required — no iOS zoom)
- Clear button (×): appears when field has value
- Auto-focused when Lookup tab becomes active
- `aria-label="Search for a brand"`
- `role="combobox"`, `aria-expanded`, `aria-controls="brand-suggestions"`

**Dropdown suggestions:**
- Filters `brands.json` by name as user types (case-insensitive, partial match)
- Shows max 6 results
- Each suggestion: brand name + region badge (EU / US / Global)
- `role="listbox"`, each item `role="option"`, `aria-selected`
- Keyboard: arrow keys navigate list, Enter selects, Escape closes
- Empty state: "We don't have [query] yet — try a similar brand"

**Recent brands:**
- When search field is empty and has focus: show last 4 looked-up brands from `fit_history`
- Label: "Recently looked up"

---

### 6.3 Brand not found flow

When a brand isn't in `brands.json`:

```
[Icon]
"We don't have [Brand] yet."

"Use a brand you know as a reference:"
[Dropdown: select a brand you know] → [Dropdown: your size in that brand]
[Button] Find my equivalent size →

Or:
[Ghost link] Browse size charts instead →
```

Logic: cross-reference the user's known size in Brand A against Brand B's offset to estimate Brand B's equivalent.

---

### 6.4 Recommendation result card

The centrepiece of the app. Shown after brand + category + gender are selected.

```
┌──────────────────────────────────────────┐
│  Zara  ·  Women's Tops                   │
│──────────────────────────────────────────│
│                                          │
│  Your size                               │
│  ┌─────┐                                 │
│  │  M  │   Size Medium                   │
│  └─────┘   EU 40–42  ·  US 8–10         │
│                                          │
│  ✓  Chest fits well                      │
│  ⚠  May run short in torso              │
│  →  Consider L if you prefer relaxed fit │
│                                          │
│  Zara runs true to EU sizing.            │
│                                          │
│  Profile accuracy: 74% ──────────────    │
│                                          │
│  [Save to history]    [I tried it on →]  │
└──────────────────────────────────────────┘
```

**Component interface:**
```typescript
interface RecommendationCardProps {
  brand: BrandData;
  category: 'tops' | 'bottoms' | 'shoes';
  gender: 'women' | 'men';
  profile: FitProfile;
  result: RecommendationResult;
}

interface RecommendationResult {
  primary_alpha: string;         // e.g. "M"
  primary_eu: string;            // e.g. "40–42"
  primary_us: string;            // e.g. "8–10"
  fit_notes: FitNote[];
  alternative_alpha?: string;    // e.g. "L"
  alternative_reason?: string;   // e.g. "for relaxed fit"
  brand_note?: string;           // from brands.json
  confidence: number;
}

interface FitNote {
  type: 'good' | 'warning' | 'info';
  text: string;
}
```

**Fit note icons:**
- `good` → ✓ in `var(--green)`, background `var(--green-2)`
- `warning` → ⚠ in `var(--amber)`, background `var(--amber-2)`
- `info` → → in `var(--ink-3)`, no background

**Confidence bar:**
- Thin horizontal progress bar below fit notes
- Shows the profile's current confidence score
- If confidence < 60%: show note "Add measurements for a more accurate result"
- Links to Profile tab measurement entry

**Actions:**
- "Save to history": saves a `FitRecord` to profile (without fit feedback)
- "I tried it on →": opens the Fit Feedback sheet (see 6.6)

---

### 6.5 Recommendation engine

Located in `src/lib/recommend.ts`:

```typescript
function getRecommendation(
  profile: FitProfile,
  brand: BrandData,
  category: 'tops' | 'bottoms' | 'shoes',
  gender: 'women' | 'men'
): RecommendationResult {

  // Step 1: Get user's baseline alpha for this category
  const baseline_alpha = getBaselineAlpha(profile, category, gender);
  // e.g. "M"

  // Step 2: Apply brand offset
  // offset > 0 means brand runs small → move up that many steps
  const alpha_steps = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
  const baseline_idx = alpha_steps.indexOf(baseline_alpha);
  const adjusted_idx = Math.max(0, Math.min(5, baseline_idx + brand[`${category}_offset`]));
  const recommended_alpha = alpha_steps[adjusted_idx];

  // Step 3: Get size row for recommended alpha
  const size_row = getSizeRow(recommended_alpha, category, gender);

  // Step 4: Generate fit notes
  const fit_notes = generateFitNotes(profile, size_row, category);

  // Step 5: Determine alternative size
  const alternative = getAlternativeSize(profile, recommended_alpha, alpha_steps);

  // Step 6: Calculate confidence for this recommendation
  const confidence = calculateConfidence(profile);

  return {
    primary_alpha: recommended_alpha,
    primary_eu: size_row.eu_numeric,
    primary_us: size_row.us_numeric,
    fit_notes,
    alternative_alpha: alternative?.alpha,
    alternative_reason: alternative?.reason,
    brand_note: brand.notes,
    confidence
  };
}
```

**Fit note generation rules:**

```typescript
function generateFitNotes(
  profile: FitProfile,
  size_row: SizeRow,
  category: string
): FitNote[] {
  const notes: FitNote[] = [];

  // Only generate measurement-based notes if measurements exist
  if (category === 'tops') {
    if (profile.measurements.bust_cm) {
      const bust = profile.measurements.bust_cm;
      const [row_min, row_max] = size_row.bust_cm;
      if (bust >= row_min && bust <= row_max) {
        notes.push({ type: 'good', text: 'Chest fits well' });
      } else if (bust < row_min) {
        notes.push({ type: 'info', text: 'Chest may be slightly loose' });
      } else {
        notes.push({ type: 'warning', text: 'Chest may feel snug — consider sizing up' });
      }
    }

    if (profile.measurements.shoulder_cm) {
      const shoulder = profile.measurements.shoulder_cm;
      const [row_min, row_max] = size_row.shoulder_cm;
      if (shoulder > row_max + 2) {
        notes.push({ type: 'warning', text: 'Shoulders may feel narrow' });
      } else if (shoulder >= row_min && shoulder <= row_max) {
        notes.push({ type: 'good', text: 'Shoulder fit looks good' });
      }
    }

    // Height-based torso length heuristic
    if (profile.height_cm) {
      if (profile.height_cm > 178) {
        notes.push({ type: 'warning', text: 'May run short in torso for your height' });
      }
    }
  }

  if (category === 'bottoms') {
    if (profile.measurements.waist_cm) {
      const waist = profile.measurements.waist_cm;
      const [row_min, row_max] = size_row.waist_cm;
      if (waist >= row_min && waist <= row_max) {
        notes.push({ type: 'good', text: 'Waist fits well' });
      } else if (waist < row_min) {
        notes.push({ type: 'info', text: 'Waist may be slightly loose' });
      } else {
        notes.push({ type: 'warning', text: 'Waist may feel tight — consider sizing up' });
      }
    }

    if (profile.measurements.hips_cm) {
      const hips = profile.measurements.hips_cm;
      const [row_min, row_max] = size_row.hips_cm;
      if (hips > row_max + 3) {
        notes.push({ type: 'warning', text: 'Hips may feel tight — consider sizing up' });
      }
    }
  }

  // Fallback when no measurements
  if (notes.length === 0) {
    notes.push({
      type: 'info',
      text: 'Add your measurements for personalised fit notes'
    });
  }

  // Fit preference note
  if (profile.fit_preference === 'relaxed' && notes.length > 0) {
    notes.push({ type: 'info', text: 'Consider sizing up for your preferred relaxed fit' });
  }

  return notes;
}
```

---

### 6.6 Fit feedback sheet

A bottom sheet modal triggered by "I tried it on" button.

```
role="dialog"
aria-modal="true"
aria-labelledby="feedback-title"
Focus trapped within sheet while open
Return focus to trigger button on close
Dismiss: swipe down, tap backdrop, close button (×)
```

**Step 1 — Overall fit:**
```
[h2 id="feedback-title"] "How did it fit?"

[Large tap target buttons, full width, min 56px height]

  ✓  Fits great        [green border on select]
  ←  Too big           [neutral]
  →  Too small         [neutral]
  ✗  Completely wrong  [red border on select]

[Ghost link] Skip — I haven't tried it yet
```

**Step 2 — Body area notes (optional, multi-select chips):**

Shown after Step 1 selection:

```
"Any specific notes?" (optional)

[Chip grid — 2 columns]
Shoulders: great  |  Shoulders: too wide
Shoulders: narrow |  Length: perfect
Length: too short |  Length: too long
Chest: great      |  Chest: too tight
Chest: too loose  |  Waist: great
Waist: too tight  |  Waist: too loose

[Primary button] Save feedback →
```

Chips: `border: 1.5px solid var(--sand-3)`, selected: `background: var(--sand-2); border-color: var(--accent)`

**Step 3 — Confirmation:**
```
"Saved to your fit memory ✓"

[Animated confidence score update]
Profile accuracy: 68% → 74%
[progress bar animates from old to new value]

[Ghost link] Want to update your measurements?
```

---

### 6.7 FitRecord schema

```typescript
interface FitRecord {
  id: string;                      // crypto.randomUUID()
  timestamp: string;               // ISO 8601
  brand_id: string;
  brand_name: string;
  category: 'tops' | 'bottoms' | 'shoes';
  gender: 'women' | 'men';
  recommended_size: string;        // what the app suggested, e.g. "M"
  tried_size: string;              // what they actually tried (same unless they overrode)
  outcome: 'fits' | 'too_big' | 'too_small' | 'wrong';
  body_area_notes: string[];       // selected chip labels
  confidence_before: number;
  confidence_after: number;
}
```

All `FitRecord` entries stored in `profile.fit_history` array in localStorage.

---

### 6.8 Brand detail screen

Route: `#/lookup/brand/:brand_id`  
Accessible from fit history and from the recommendation card (tap brand name).

```
[Brand name, DM Serif Display, large]
[Region badge: EU / US / Global]
[Brand note from brands.json]

─────────────────────

Women's Tops      →  M (confirmed ✓)  [3 days ago]
Women's Bottoms   →  S                [tap to look up]
Shoes             →  not looked up    [tap to look up]

[Button] Look up another category →
```

Each saved size row:
- Tapping a confirmed size: opens the recommendation card for that brand+category
- Tapping "tap to look up": navigates to Lookup tab with brand pre-selected

---

### 6.9 Home tab (Phase 3 version)

Replaces the Phase 1 version when profile exists:

```
[Greeting]
"Your fit profile  ·  74% accurate"
[thin progress bar]

[Recent brands — horizontal scroll row]
Zara · M     H&M · S     Nike · 42     COS · M–L

[Quick lookup search bar]
[🔍] Search brand...

[Tip of the day]
"H&M runs small across tops — size up one from your usual."
```

Tips rotate from `src/data/tips.json` — one per day, seeded by date.

---

### 6.10 Settings tab

Route: `#/settings`

```
Units & display
  cm / in toggle                [mirrors header toggle]

Privacy & data
  "Your fit profile is stored only on this device."
  [Button] View stored data →   [shows profile JSON in readable format]
  [Button] Delete my profile →  [confirmation modal → clears localStorage]

About
  Version: 1.0.0
  [Link] Data sources
  [Link] Suggest a brand →      [mailto: or simple form]
```

---

## 7. Data Schemas

### TypeScript types — `src/types/index.ts`

```typescript
// ── PRIMITIVES ──

export type Gender = 'women' | 'men' | 'both';
export type Category = 'tops' | 'bottoms' | 'shoes';
export type Unit = 'cm' | 'in';
export type AlphaSize = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL';
export type FitOutcome = 'fits' | 'too_big' | 'too_small' | 'wrong';
export type BodyShape = 'balanced' | 'broad_shoulders' | 'broad_hips'
                      | 'defined_waist' | 'unsure';
export type FitPreference = 'relaxed' | 'regular' | 'fitted' | 'varies';
export type FitNoteType = 'good' | 'warning' | 'info';

// ── SIZE DATA ──

export interface TopsRow {
  alpha: AlphaSize;
  us_numeric: string;
  eu_numeric: string;
  uk_numeric: string;
  bust_cm: [number, number];
  bust_in: [number, number];
  waist_cm: [number, number];
  waist_in: [number, number];
  shoulder_cm: [number, number];
  shoulder_in: [number, number];
}

export interface BottomsRow {
  alpha: AlphaSize;
  us_numeric: string;
  eu_numeric: string;
  uk_numeric: string;
  us_waist_jeans?: string;
  waist_cm: [number, number];
  waist_in: [number, number];
  hips_cm: [number, number];
  hips_in: [number, number];
  inseam_cm: [number, number];
  inseam_in: [number, number];
}

export interface ShoeRow {
  us: string;
  eu: string;
  uk: string;
  jp_cm: string;
  foot_length_cm: number;
  foot_length_in: number;
}

export interface BrandData {
  id: string;
  name: string;
  tops_offset: number;
  bottoms_offset: number;
  shoes_offset: number;
  notes: string;
  region: 'global' | 'us' | 'eu';
  categories: Category[];
}

// ── PROFILE ──

export interface BodyMeasurements {
  bust_cm: number | null;
  waist_cm: number | null;
  hips_cm: number | null;
  shoulder_cm: number | null;
  inseam_cm: number | null;
  foot_length_cm: number | null;
  foot_width_cm: number | null;
}

export interface Baseline {
  tops_alpha: string | null;
  bottoms_alpha: string | null;
  us_top_size: string | null;
  eu_top_size: string | null;
  shoe_us: string | null;
  shoe_eu: string | null;
}

export interface FitNote {
  type: FitNoteType;
  text: string;
}

export interface FitRecord {
  id: string;
  timestamp: string;
  brand_id: string;
  brand_name: string;
  category: Category;
  gender: Gender;
  recommended_size: string;
  tried_size: string;
  outcome: FitOutcome;
  body_area_notes: string[];
  confidence_before: number;
  confidence_after: number;
}

export interface FitProfile {
  version: 1;
  created_at: string;
  updated_at: string;
  quiz_completed: boolean;
  gender: Gender;
  height_cm: number | null;
  weight_kg: number | null;
  body_shape: BodyShape;
  fit_preference: FitPreference;
  measurements: BodyMeasurements;
  baseline: Baseline;
  confidence: number;
  fit_history: FitRecord[];
  share_token: string | null;
}

export interface RecommendationResult {
  primary_alpha: string;
  primary_eu: string;
  primary_us: string;
  fit_notes: FitNote[];
  alternative_alpha?: string;
  alternative_reason?: string;
  brand_note?: string;
  confidence: number;
}
```

---

## 8. Accessibility Requirements

These are non-negotiable. Every item below must pass before any phase ships.

### Colour contrast (WCAG 2.1 AA)
- Normal text (< 18px regular or < 14px bold): minimum **4.5:1** ratio
- Large text (≥ 18px or ≥ 14px bold): minimum **3:1** ratio
- UI components and graphical objects: minimum **3:1** against adjacent colours
- Pre-verified token combinations:
  - `--ink` (#1a1714) on `--sand` (#f5f2ed) = 13.2:1 ✓
  - `--ink` on `--white` = 17.1:1 ✓
  - white on `--accent` (#c8502a) = 4.6:1 ✓ (use only for large/bold text on white bg)
  - `--accent` on `--white` = 4.6:1 ✓

### Keyboard navigation
- All interactive elements reachable by Tab in logical visual order
- No keyboard traps except intentional modal dialogs
- Visible focus indicator: `outline: 2px solid var(--accent); outline-offset: 2px` on all interactive elements — never remove outline without replacing it
- Modal dialogs: focus trapped inside, returns to trigger element on close
- Tab panels: keyboard arrow keys navigate between tabs (standard ARIA tabs pattern)

### Screen reader support
- Semantic HTML throughout: `<header>`, `<main>`, `<nav>`, `<section>`, `<article>`, `<footer>`
- All SVG icons: `aria-hidden="true"` + adjacent visible text label
- All dynamically updated regions: `aria-live="polite"` (results, converter output, confidence score)
- Error messages only: `aria-live="assertive"`
- Tab panels: `role="tablist"`, `role="tab"`, `role="tabpanel"`, `aria-selected`, `aria-controls`, `aria-labelledby`
- Modal dialogs: `role="dialog"`, `aria-modal="true"`, `aria-labelledby`
- Progress indicators: `role="progressbar"`, `aria-valuenow`, `aria-valuemin="0"`, `aria-valuemax="100"`, `aria-label`
- Size tables: `aria-label` on `<table>`, `scope="col"` on column headers, `scope="row"` on alpha size cells
- Form controls: visible `<label>` for every input (not just `aria-label`)
- Required fields: `aria-required="true"` + visible asterisk with `<span aria-hidden="true">*</span>`

### Touch & motor
- All tap targets: minimum **44×44px** CSS pixels
- Preferred: **48px** for primary actions
- Gap between adjacent tap targets: minimum **8px**
- No interaction achievable by hover only — every hover state has an equivalent tap/keyboard state
- Swipe-dismissible sheets must also have a visible close button (×)

### Forms & inputs
- Font-size on all `<input>`, `<select>`, `<textarea>`: **minimum 16px** (prevents iOS Safari auto-zoom)
- Autocomplete attributes where relevant: `autocomplete="off"` for size inputs, no autocomplete on measurement fields
- Error messages linked via `aria-describedby` from input to error `<span>`

### Cognitive & motion
- Clear `<title>` updates on every route change (e.g. "Lookup — Sizewise")
- Consistent navigation and layout across all screens
- Error messages: describe what went wrong and how to fix it
- No time limits on any interaction
- No content that flashes > 3 times per second
- All animations: inside `@media (prefers-reduced-motion: no-preference)` — default is no motion

### Testing requirement
Run `axe-core` accessibility audit programmatically in Vitest before marking any phase complete:
```typescript
import { axe } from 'jest-axe';
// Each page component must produce zero axe violations
```

---

## 9. CLAUDE.md Template

Place this file at the project root. Claude Code reads it automatically on every session.

```markdown
# Sizewise — Claude Code project rules

## What this is
A mobile-first clothing size reference web app.
Phases 1–3 in scope. Full spec: see SPEC.md

## Hard rules — never violate these

1. Design tokens only — never hardcode colours, spacing, or font names.
   All values come from src/styles/tokens.css CSS custom properties.

2. Input font-size minimum 16px — prevents iOS Safari auto-zoom on focus.
   Never go below 16px on any <input>, <select>, or <textarea>.

3. Touch targets minimum 44×44px — every interactive element.

4. Measurement cells use data attributes for unit toggle:
   <td class="meas-col" data-cm="79–84" data-in='31–33"'>79–84</td>
   JavaScript reads data-cm or data-in on unit toggle, never hardcodes values.

5. No external UI component libraries — all components are hand-built.
   No MUI, Chakra, Radix, Shadcn, etc.

6. Accessibility with every component — not a cleanup pass.
   Every component ships with ARIA attributes and keyboard handling.

7. localStorage schema versioning — FitProfile has version: 1.
   If schema changes, write a migration function. Never wipe existing data.

## Stack
- React 18 + TypeScript (strict)
- Vite 5
- CSS custom properties (tokens.css) + CSS Modules
- Zustand for profile state
- React Router v6 (hash-based routing)
- Fonts: DM Serif Display + DM Sans (Google Fonts)
- Testing: Vitest + React Testing Library + axe-core

## Development viewport
Set Chrome DevTools to iPhone 14 (390×844) as primary.
Test every screen here before widening to tablet/desktop.

## Build order for Phase 1
1. src/styles/tokens.css — design tokens (do this first, nothing else until done)
2. src/types/index.ts — all TypeScript interfaces
3. src/data/*.json — all four data files with complete data
4. src/context/UnitContext.tsx — global cm/in toggle
5. App shell: Header, BottomNav, SkipLink, routing
6. SizeTable component
7. Category tab panels (Tops, Bottoms, Shoes)
8. How to Measure screen + measurement converter
9. QuickConverter widget
10. Accessibility audit (axe-core) — must pass before Phase 2

## Build order for Phase 2
1. src/types/index.ts — add FitProfile, FitRecord interfaces
2. src/lib/confidence.ts — baseline inference + confidence scoring
3. src/context/ProfileContext.tsx
4. src/hooks/useLocalStorage.ts, useProfile.ts
5. FitQuiz component (5 screens)
6. Welcome + ProfileReady screens
7. Profile tab — summary card, measurement editor, preference editor
8. Onboarding trigger logic

## Build order for Phase 3
1. src/data/brands.json — complete brand data
2. src/lib/recommend.ts — recommendation engine
3. LookupSearch component — search bar + brand dropdown
4. RecommendationCard component
5. Fit feedback Sheet component
6. Brand detail screen
7. Home tab — Phase 3 version (personalised)
8. Settings tab

## File size budget
Total bundle: < 150kb gzipped for Phases 1–3 combined.
Fonts: preloaded with font-display: swap.
Data files: loaded lazily per category, not all at once.
```

---

*End of specification — Phases 1, 2, and 3.*
