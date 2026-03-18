export type Unit = 'cm' | 'in'
export type Gender = 'women' | 'men' | 'both'
export type Category = 'tops' | 'bottoms' | 'shoes'
export type AlphaSize = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL'
export type ActiveTab = 'home' | 'lookup' | 'profile' | 'settings'
export type LookupSubTab = 'tops' | 'bottoms' | 'shoes' | 'measure'
export type BodyShape = 'balanced' | 'broad_shoulders' | 'broad_hips' | 'defined_waist' | 'unsure'
export type FitPreference = 'relaxed' | 'regular' | 'fitted' | 'varies'
export type FitOutcome = 'fits' | 'too_big' | 'too_small' | 'wrong'
export type FitNoteType = 'good' | 'warning' | 'info'

export interface TopRow {
  alpha: AlphaSize
  usNumeric: string
  euNumeric: string
  ukNumeric: string
  bustCm: [number, number]
  bustIn: [number, number]
  waistCm: [number, number]
  waistIn: [number, number]
  shoulderCm: [number, number]
  shoulderIn: [number, number]
}

export interface BottomRow {
  alpha: AlphaSize
  usNumeric: string
  euNumeric: string
  ukNumeric: string
  waistCm: [number, number]
  waistIn: [number, number]
  hipsCm: [number, number]
  hipsIn: [number, number]
  inseamCm?: [number, number]
  inseamIn?: [number, number]
}

export interface ShoeRow {
  us: string
  eu: string
  uk: string
  jpCm: string
  footLengthCm: number
  footLengthIn: number
  widthOptions?: string[]
}

export interface BrandData {
  id: string
  name: string
  topsOffset: number
  bottomsOffset: number
  shoesOffset: number
  notes: string
  region: 'global' | 'us' | 'eu'
  categories: Category[]
}

export interface BodyMeasurements {
  bustCm: number | null
  waistCm: number | null
  hipsCm: number | null
  shoulderCm: number | null
  inseamCm: number | null
  footLengthCm: number | null
  footWidthCm: number | null
}

export interface Baseline {
  topsAlpha: string | null
  bottomsAlpha: string | null
  usTopSize: string | null
  euTopSize: string | null
  shoeUs: string | null
  shoeEu: string | null
}

export interface FitNote {
  type: FitNoteType
  text: string
}

export interface FitRecord {
  id: string
  timestamp: string
  brandId: string
  brandName: string
  category: Category
  gender: Gender
  recommendedSize: string
  triedSize: string
  outcome: FitOutcome
  bodyAreaNotes: string[]
  confidenceBefore: number
  confidenceAfter: number
}

export interface FitProfile {
  version: 1
  createdAt: string
  updatedAt: string
  quizCompleted: boolean
  gender: Gender
  heightCm: number | null
  weightKg: number | null
  bodyShape: BodyShape
  fitPreference: FitPreference
  measurements: BodyMeasurements
  baseline: Baseline
  confidence: number
  fitHistory: FitRecord[]
  shareToken: string | null
}

export interface RecommendationResult {
  primaryAlpha: string
  primaryEu: string
  primaryUs: string
  fitNotes: FitNote[]
  alternativeAlpha?: string
  alternativeReason?: string
  brandNote?: string
  confidence: number
}
