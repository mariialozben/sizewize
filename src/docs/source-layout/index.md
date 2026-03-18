# Source Layout

> **⚠️ Living document.** This tree must reflect the actual project structure at all times. When you create, rename, move, or delete files or directories, update this tree accordingly. Add a brief `# comment` for new entries to describe their purpose.

```
src/
├── pages/
│   ├── SizewisePage.tsx     # Main Sizewise app page — app shell with tab routing + onboarding overlays
│   ├── BrandDetailPage.tsx  # Brand detail page — /sizewise/brand/:brandId route
│   ├── Home.tsx             # (legacy starter) — replaced by SizewisePage at "/"
│   └── NotFound.tsx         # 404 catch-all page
├── components/
│   ├── sizewise/            # Sizewise-specific components
│   │   ├── AppHeader.tsx        # Sticky header: logo + unit toggle
│   │   ├── BottomNav.tsx        # Fixed bottom navigation (4 tabs)
│   │   ├── SizeTable.tsx        # Size reference table (tops/bottoms/shoes)
│   │   ├── QuickConverter.tsx   # Dark card quick-convert widget
│   │   ├── HowToMeasure.tsx     # Measurement guide + unit converter
│   │   ├── WelcomeScreen.tsx    # First-visit onboarding overlay — "Your size, everywhere."
│   │   ├── ProfileReadyScreen.tsx  # Post-quiz overlay — baseline card + confidence ring
│   │   ├── BrandNotFound.tsx    # Fallback when searched brand not in dataset
│   │   ├── FitQuiz/             # 5-question onboarding quiz
│   │   │   ├── FitQuiz.tsx      # Orchestrator — manages step state + progress bar
│   │   │   ├── Q1Gender.tsx     # Q1: Women's / Men's / Both
│   │   │   ├── Q2Height.tsx     # Q2: Height input (cm or ft+in)
│   │   │   ├── Q3Weight.tsx     # Q3: Weight input (kg/lbs, optional)
│   │   │   ├── Q4BodyShape.tsx  # Q4: Body shape (5 options with SVG silhouettes)
│   │   │   ├── Q5FitPreference.tsx  # Q5: Fit preference (relaxed/regular/fitted/varies)
│   │   │   └── types.ts         # QuizAnswers interface
│   │   ├── ProfileTab/          # Phase 2 profile tab (decomposed)
│   │   │   ├── ProfileTab.tsx        # Main composition — summary + measurements + preferences
│   │   │   ├── ProfileSummaryCard.tsx  # Dark card: sizes + SVG confidence ring + accuracy bar
│   │   │   ├── MeasurementEditor.tsx  # Inline-editable measurement fields grid
│   │   │   ├── PreferencesEditor.tsx  # Quiz answers display with Edit buttons
│   │   │   └── ImproveAccuracyBanner.tsx  # Callout shown when confidence < 80%
│   │   ├── LookupSearch/        # Brand search combobox
│   │   │   ├── LookupSearch.tsx     # Search bar with keyboard nav + brand suggestions
│   │   │   └── BrandSuggestions.tsx # Dropdown listbox with region badges + recent brands
│   │   ├── RecommendationCard/  # Size recommendation result display
│   │   │   ├── RecommendationCard.tsx  # Primary card: size badge + fit notes + confidence
│   │   │   ├── FitNoteItem.tsx         # Single fit note with icon and colored background
│   │   │   └── ConfidenceBar.tsx       # Horizontal progress bar with accuracy CTA
│   │   ├── FitFeedbackSheet/    # 3-step "I tried it on" bottom sheet
│   │   │   └── FitFeedbackSheet.tsx  # Steps: outcome → body-area chips → confirmation
│   │   └── tabs/
│   │       ├── HomeTab.tsx      # Home — hero+cards (no profile) / personalized (with profile)
│   │       ├── LookupTab.tsx    # Lookup — size tables (no profile) / brand search (with profile)
│   │       ├── ProfileTab.tsx   # Superseded stub — re-exports from ProfileTab/ folder
│   │       └── SettingsTab.tsx  # Settings — unit toggle + view data + delete profile
│   └── ui/          # shadcn/ui primitives (DO NOT manually edit — managed by npx shadcn)
├── data/
│   ├── tops.ts      # Women's & men's tops size data
│   ├── bottoms.ts   # Women's & men's bottoms size data
│   ├── shoes.ts     # Women's & men's shoe size data + width guide
│   ├── brands.ts    # Brand registry with size offsets and category support
│   └── tips.ts      # 15 rotating fit tips; getTipOfTheDay() seeded by day-of-year
├── types/
│   └── sizewise.ts  # Core types: Unit, Gender, Category, row interfaces, FitProfile, RecommendationResult, etc.
├── store/
│   ├── index.ts          # Redux store (configureStore), exports RootState & AppDispatch
│   ├── hooks.ts          # Typed hooks: useAppDispatch(), useAppSelector()
│   ├── sizewiseSlice.ts  # Unit toggle, active tab, lookup state (query/selectedBrandId/recentBrands)
│   └── profileSlice.ts   # FitProfile state + localStorage persistence; actions: saveProfile, updateMeasurements, addFitRecord, deleteProfile, etc.
├── hooks/
│   ├── use-debounce.ts    # useDebouncedValue<T>() — generic debounce hook
│   ├── use-mobile.ts      # useIsMobile() — detects <768px viewport
│   └── useOnboarding.ts   # Manages onboarding flow: idle → welcome → quiz → ready
├── lib/
│   ├── utils.ts        # cn() utility (clsx + tailwind-merge)
│   ├── convert.ts      # Unit conversion: cmToIn, inToCm, feetInchesToCm, kgToLbs, lbsToKg
│   ├── confidence.ts   # inferBaseline() + calculateConfidence() + ALPHA_STEPS constant
│   └── recommend.ts    # getRecommendation() — full brand/category recommendation engine
├── docs/
│   ├── source-layout/  # Project file structure docs
│   │   └── index.md    # Full annotated file tree (this file)
│   ├── components/  # Usage reference docs for each shadcn/ui component (.md files)
│   └── element-maps/  # Element map files — one per page (see Element Maps section)
│       ├── index.md           # Index of all element maps with routes
│       ├── sizewise.md        # Sizewise app element map (all Phase 1–3 elements)
│       ├── brand-detail.md    # Brand detail page element map
│       ├── home.md            # (legacy) Home page element map
│       └── not-found.md       # 404 page element map
├── assets/
│   └── fonts/
│       ├── InterVariable.woff2         # Inter variable font (weight 100–900, normal)
│       └── InterVariable-Italic.woff2  # Inter variable font (weight 100–900, italic)
├── styles/
│   ├── index.css    # Main stylesheet entry — imports Tailwind, shadcn, fonts, and theme
│   ├── theme.css    # CSS custom property theme tokens (light/dark + Sizewise sw-* tokens)
│   └── fonts.css    # @font-face declarations for Inter + base font settings
├── main.tsx         # Entry point — wraps <App /> in <StrictMode> + Redux <Provider>
└── App.tsx          # Root application component — routes "/" to SizewisePage + "/sizewise/brand/:brandId"
```
