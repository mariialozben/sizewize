import type { FitProfile, BrandData, Category, Gender, RecommendationResult, FitNote, TopRow, BottomRow } from '@/types/sizewise'
import { calculateConfidence, ALPHA_STEPS } from '@/lib/confidence'
import { womensTops, mensTops } from '@/data/tops'
import { womensBottoms, mensBottoms } from '@/data/bottoms'

function getBaselineAlpha(profile: FitProfile, category: Category, gender: Gender): string {
  const g = gender === 'both' ? 'women' : gender
  if (category === 'shoes') {
    return profile.baseline.topsAlpha?.split('–')[0] ?? 'M'
  }
  if (category === 'bottoms') {
    return profile.baseline.bottomsAlpha?.split('–')[0] ?? 'M'
  }
  // tops
  if (g === 'men') {
    return profile.baseline.topsAlpha?.split('–')[0] ?? 'M'
  }
  return profile.baseline.topsAlpha?.split('–')[0] ?? 'M'
}

function getSizeRow(alpha: string, category: Category, gender: Gender): TopRow | BottomRow | null {
  const g = gender === 'both' ? 'women' : gender
  if (category === 'tops') {
    const data = g === 'men' ? mensTops : womensTops
    return data.find((r) => r.alpha === alpha) ?? data[2]
  }
  if (category === 'bottoms') {
    const data = g === 'men' ? mensBottoms : womensBottoms
    return data.find((r) => r.alpha === alpha) ?? data[2]
  }
  return null
}

function generateFitNotes(profile: FitProfile, sizeRow: TopRow | BottomRow | null, category: Category): FitNote[] {
  const notes: FitNote[] = []

  if (category === 'tops' && sizeRow) {
    const row = sizeRow as TopRow
    if (profile.measurements.bustCm) {
      const bust = profile.measurements.bustCm
      const [rowMin, rowMax] = row.bustCm
      if (bust >= rowMin && bust <= rowMax) {
        notes.push({ type: 'good', text: 'Chest fits well' })
      } else if (bust < rowMin) {
        notes.push({ type: 'info', text: 'Chest may be slightly loose' })
      } else {
        notes.push({ type: 'warning', text: 'Chest may feel snug — consider sizing up' })
      }
    }

    if (profile.measurements.shoulderCm) {
      const shoulder = profile.measurements.shoulderCm
      const [rowMin, rowMax] = row.shoulderCm
      if (shoulder > rowMax + 2) {
        notes.push({ type: 'warning', text: 'Shoulders may feel narrow' })
      } else if (shoulder >= rowMin && shoulder <= rowMax) {
        notes.push({ type: 'good', text: 'Shoulder fit looks good' })
      }
    }

    if (profile.heightCm && profile.heightCm > 178) {
      notes.push({ type: 'warning', text: 'May run short in torso for your height' })
    }
  }

  if (category === 'bottoms' && sizeRow) {
    const row = sizeRow as BottomRow
    if (profile.measurements.waistCm) {
      const waist = profile.measurements.waistCm
      const [rowMin, rowMax] = row.waistCm
      if (waist >= rowMin && waist <= rowMax) {
        notes.push({ type: 'good', text: 'Waist fits well' })
      } else if (waist < rowMin) {
        notes.push({ type: 'info', text: 'Waist may be slightly loose' })
      } else {
        notes.push({ type: 'warning', text: 'Waist may feel tight — consider sizing up' })
      }
    }

    if (profile.measurements.hipsCm) {
      const hips = profile.measurements.hipsCm
      const [rowMin, rowMax] = row.hipsCm
      if (hips > rowMax + 3) {
        notes.push({ type: 'warning', text: 'Hips may feel tight — consider sizing up' })
      } else if (hips >= rowMin && hips <= rowMax) {
        notes.push({ type: 'good', text: 'Hip fit looks good' })
      }
    }
  }

  if (notes.length === 0) {
    notes.push({ type: 'info', text: 'Add your measurements for personalised fit notes' })
  }

  if (profile.fitPreference === 'relaxed') {
    notes.push({ type: 'info', text: 'Consider sizing up for your preferred relaxed fit' })
  }

  return notes
}

function getAlternativeSize(
  profile: FitProfile,
  recommendedAlpha: string,
  alphaSteps: readonly string[]
): { alpha: string; reason: string } | null {
  const idx = alphaSteps.indexOf(recommendedAlpha)
  if (profile.fitPreference === 'relaxed' && idx < alphaSteps.length - 1) {
    return { alpha: alphaSteps[idx + 1], reason: 'for a more relaxed fit' }
  }
  if (profile.fitPreference === 'fitted' && idx > 0) {
    return { alpha: alphaSteps[idx - 1], reason: 'for a closer fit' }
  }
  return null
}

function getCategoryOffset(brand: BrandData, category: Category): number {
  if (category === 'tops') return brand.topsOffset
  if (category === 'bottoms') return brand.bottomsOffset
  return brand.shoesOffset
}

export function getRecommendation(
  profile: FitProfile,
  brand: BrandData,
  category: Category,
  gender: Gender
): RecommendationResult {
  const baselineAlpha = getBaselineAlpha(profile, category, gender)
  const baselineIdx = ALPHA_STEPS.indexOf(baselineAlpha as typeof ALPHA_STEPS[number])
  const offset = getCategoryOffset(brand, category)
  const adjustedIdx = Math.max(0, Math.min(5, baselineIdx + offset))
  const recommendedAlpha = ALPHA_STEPS[adjustedIdx]

  const sizeRow = getSizeRow(recommendedAlpha, category, gender)
  const fitNotes = generateFitNotes(profile, sizeRow, category)
  const alternative = getAlternativeSize(profile, recommendedAlpha, ALPHA_STEPS)
  const confidence = calculateConfidence(profile)

  let primaryEu = ''
  let primaryUs = ''

  if (sizeRow && category !== 'shoes') {
    const row = sizeRow as TopRow | BottomRow
    primaryEu = row.euNumeric
    primaryUs = row.usNumeric
  }

  return {
    primaryAlpha: recommendedAlpha,
    primaryEu,
    primaryUs,
    fitNotes,
    alternativeAlpha: alternative?.alpha,
    alternativeReason: alternative?.reason,
    brandNote: brand.notes,
    confidence,
  }
}
