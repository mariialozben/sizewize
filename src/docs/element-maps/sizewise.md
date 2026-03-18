# Sizewise App Element Map

sw-app                              — Root app wrapper
├── welcome-overlay                 — First-visit onboarding screen (conditional)
│   ├── welcome-eyebrow             — "Sizewise" label
│   ├── welcome-title               — "Your size, everywhere."
│   ├── welcome-body                — Description text
│   ├── welcome-cta-primary         — "Get started" button
│   └── welcome-cta-skip            — "Skip" ghost button
├── quiz-overlay                    — 5-question fit quiz (conditional)
│   ├── quiz-progress               — Progress bar + step counter
│   ├── quiz-q1                     — Q1: How do you shop?
│   │   └── quiz-q1-options         — Gender options
│   ├── quiz-q2                     — Q2: Height input
│   ├── quiz-q3                     — Q3: Weight input (optional)
│   ├── quiz-q4                     — Q4: Body shape
│   │   └── quiz-q4-options         — Body shape options with SVGs
│   └── quiz-q5                     — Q5: Fit preference
│       └── quiz-q5-options         — Fit preference options
├── profile-ready-overlay           — Post-quiz summary (conditional)
│   ├── profile-ready-title         — "Your profile is ready."
│   ├── profile-ready-baseline-card — Dark card with sizes + confidence ring
│   ├── profile-ready-lookup-btn    — "Start looking up sizes" CTA
│   └── profile-ready-measurements-btn — "Add my measurements" ghost button
├── sw-header                       — Sticky dark header
│   ├── sw-header-logo              — "sizewise" logo
│   └── sw-header-unit-toggle       — cm / in pill toggle
├── sw-main                         — Main content area (max 640px centered)
│   │
│   ├── [home tab — no profile]
│   │   └── sw-home-tab
│   │       ├── sw-home-hero
│   │       │   ├── sw-home-hero-title      — "Find your size, anywhere you shop."
│   │       │   └── sw-home-hero-subtitle   — Description text
│   │       ├── sw-home-cards-heading       — "Browse by category" label
│   │       ├── sw-home-cards               — 2×2 card grid
│   │       │   ├── sw-home-card-tops       — Tops & Outerwear card
│   │       │   ├── sw-home-card-bottoms    — Bottoms & Jeans card
│   │       │   ├── sw-home-card-shoes      — Shoes card
│   │       │   └── sw-home-card-measure    — How to Measure card
│   │       ├── sw-home-profile-cta         — Build profile dark card
│   │       │   └── sw-home-quiz-btn        — "Build my profile" button
│   │       └── sw-home-callout             — Sizing tip callout
│   │
│   ├── [home tab — with profile]
│   │   └── sw-home-tab
│   │       ├── sw-home-profile-strip       — Accuracy % + thin progress bar
│   │       ├── sw-home-recent-brands       — Horizontal brand scroll row
│   │       ├── sw-home-quick-lookup        — Lookup search bar section
│   │       └── sw-home-tip                 — Tip of the day callout
│   │
│   ├── [lookup tab — no profile]
│   │   └── sw-lookup-tab
│   │       ├── sw-lookup-subtabs           — Category pill tabs
│   │       ├── sw-lookup-gender            — Women's / Men's toggle
│   │       ├── sw-lookup-panel-tops        — Tops table + quick converter
│   │       ├── sw-lookup-panel-bottoms     — Bottoms table + quick converter
│   │       ├── sw-lookup-panel-shoes       — Shoes table + quick converter
│   │       └── sw-lookup-panel-measure     — How to measure guide
│   │
│   ├── [lookup tab — with profile]
│   │   └── sw-lookup-tab
│   │       ├── lookup-search               — Brand search combobox
│   │       ├── sw-lookup-subtabs           — Category tabs (shown after brand selected)
│   │       ├── sw-lookup-gender            — Gender toggle
│   │       ├── recommendation-card         — Recommendation result card
│   │       │   ├── recommendation-size-badge — Alpha size badge (dark square)
│   │       │   ├── recommendation-confidence — Confidence bar + score
│   │       │   └── fit-feedback-sheet      — "I tried it on" bottom sheet
│   │       └── brand-not-found             — Brand not found fallback
│   │
│   ├── [profile tab]
│   │   └── sw-profile-tab
│   │       ├── profile-summary-card        — Dark card: sizes + ring + accuracy bar
│   │       ├── profile-improve-banner      — "Add measurements" callout (< 80%)
│   │       ├── profile-measurements        — Editable measurement fields
│   │       └── profile-preferences         — Quiz answers with Edit buttons
│   │
│   └── [settings tab]
│       └── sw-settings-tab
│           ├── settings-view-data-btn      — "View stored data" button
│           ├── settings-delete-btn         — "Delete my profile" button
│           ├── settings-delete-dialog      — Delete confirmation dialog
│           └── settings-data-dialog        — Profile JSON viewer dialog
│
└── sw-bottom-nav                   — Fixed bottom navigation bar (4 tabs)
