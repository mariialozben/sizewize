import type { FitProfile, Baseline, BodyShape, FitPreference } from '@/types/sizewise'

export const ALPHA_STEPS = ['XS', 'S', 'M', 'L', 'XL', 'XXL'] as const

// BMI → alpha size heuristic (women's tops baseline)
function bmiToAlphaIndex(bmi: number): number {
  if (bmi < 18.5) return 0 // XS
  if (bmi < 21) return 1   // S
  if (bmi < 24) return 2   // M
  if (bmi < 27) return 3   // L
  if (bmi < 30) return 4   // XL
  return 5                  // XXL
}

function alphaIndexToUsTop(idx: number): string {
  const usMap = ['0–2', '4–6', '8–10', '12–14', '16–18', '20–22']
  return usMap[idx] ?? usMap[2]
}

function alphaIndexToEuTop(idx: number): string {
  const euMap = ['32–34', '36–38', '40–42', '44–46', '48–50', '52–54']
  return euMap[idx] ?? euMap[2]
}

function alphaIndexToShoeEu(idx: number): string {
  const shoeMap = ['36', '37–38', '38–39', '39–40', '40–41', '42']
  return shoeMap[idx] ?? shoeMap[2]
}

function alphaIndexToShoeUs(idx: number, gender: string): string {
  if (gender === 'men') {
    const shoeMap = ['7', '8', '9', '10', '11', '12']
    return shoeMap[idx] ?? shoeMap[2]
  }
  const shoeMap = ['6', '7', '7.5', '8.5', '9.5', '11']
  return shoeMap[idx] ?? shoeMap[2]
}

export function inferBaseline(profile: FitProfile): Baseline {
  const { heightCm, weightKg, bodyShape, fitPreference, gender } = profile

  let baseIdx = 2 // default M

  if (heightCm && weightKg) {
    const heightM = heightCm / 100
    const bmi = weightKg / (heightM * heightM)
    baseIdx = bmiToAlphaIndex(bmi)
  }

  // Body shape adjustments
  let topsIdx = baseIdx
  let bottomsIdx = baseIdx

  if (bodyShape === 'broad_shoulders') topsIdx = Math.min(5, topsIdx + 1)
  if (bodyShape === 'broad_hips') bottomsIdx = Math.min(5, bottomsIdx + 1)

  // Fit preference adjustments
  const fitAdjust: Record<FitPreference, number> = {
    relaxed: 1,
    fitted: -1,
    regular: 0,
    varies: 0,
  }
  const adj = fitAdjust[fitPreference]
  topsIdx = Math.max(0, Math.min(5, topsIdx + adj))
  bottomsIdx = Math.max(0, Math.min(5, bottomsIdx + adj))

  const topsAlpha = ALPHA_STEPS[topsIdx]
  const bottomsAlpha = ALPHA_STEPS[bottomsIdx]

  // Show a range if body shape caused a shift
  const topsDisplay: string =
    bodyShape === 'broad_shoulders' && topsIdx > 0
      ? `${ALPHA_STEPS[topsIdx - 1]}–${topsAlpha}`
      : topsAlpha

  const bottomsDisplay: string =
    bodyShape === 'broad_hips' && bottomsIdx > 0
      ? `${ALPHA_STEPS[bottomsIdx - 1]}–${bottomsAlpha}`
      : bottomsAlpha

  const g = gender === 'both' ? 'women' : gender

  return {
    topsAlpha: topsDisplay,
    bottomsAlpha: bottomsDisplay,
    usTopSize: alphaIndexToUsTop(topsIdx),
    euTopSize: alphaIndexToEuTop(topsIdx),
    shoeUs: alphaIndexToShoeUs(bottomsIdx, g),
    shoeEu: alphaIndexToShoeEu(bottomsIdx),
  }
}

export function calculateConfidence(profile: FitProfile): number {
  let score = 0

  if (profile.quizCompleted) score += 30
  if (profile.heightCm !== null) score += 10
  if (profile.weightKg !== null) score += 8
  if (profile.bodyShape !== 'unsure') score += 7

  const meas = profile.measurements
  if (meas.bustCm) score += 8
  if (meas.waistCm) score += 8
  if (meas.hipsCm) score += 6
  if (meas.shoulderCm) score += 5
  if (meas.inseamCm) score += 5
  if (meas.footLengthCm) score += 5

  const confirmed = profile.fitHistory.filter((r) => r.outcome === 'fits').length
  score += Math.min(confirmed * 4, 16)

  return Math.min(Math.round(score), 98)
}

export function getBodyShapeLabel(shape: BodyShape): string {
  const labels: Record<BodyShape, string> = {
    balanced: 'Shoulders and hips roughly equal',
    broad_shoulders: 'Shoulders wider than hips',
    broad_hips: 'Hips wider than shoulders',
    defined_waist: 'Waist clearly defined',
    unsure: "I'm not sure",
  }
  return labels[shape]
}
