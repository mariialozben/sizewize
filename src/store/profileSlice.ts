import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { FitProfile, BodyMeasurements, BodyShape, FitPreference, Gender, FitRecord } from '@/types/sizewise'
import { inferBaseline, calculateConfidence } from '@/lib/confidence'

interface ProfileState {
  profile: FitProfile | null
  onboardingSkipped: boolean
}

function loadProfile(): FitProfile | null {
  try {
    const raw = localStorage.getItem('sizewise_profile')
    if (!raw) return null
    return JSON.parse(raw) as FitProfile
  } catch {
    return null
  }
}

function saveToStorage(profile: FitProfile | null) {
  if (profile) {
    localStorage.setItem('sizewise_profile', JSON.stringify(profile))
  } else {
    localStorage.removeItem('sizewise_profile')
  }
}

const initialState: ProfileState = {
  profile: loadProfile(),
  onboardingSkipped: localStorage.getItem('sizewise_onboarding_skipped') === 'true',
}

function recompute(profile: FitProfile): FitProfile {
  const baseline = inferBaseline(profile)
  const confidence = calculateConfidence({ ...profile, baseline })
  return { ...profile, baseline, confidence, updatedAt: new Date().toISOString() }
}

const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {
    saveProfile(state, action: PayloadAction<FitProfile>) {
      state.profile = action.payload
      saveToStorage(action.payload)
    },

    updateMeasurements(state, action: PayloadAction<Partial<BodyMeasurements>>) {
      if (!state.profile) return
      const updated = recompute({
        ...state.profile,
        measurements: { ...state.profile.measurements, ...action.payload },
      })
      state.profile = updated
      saveToStorage(updated)
    },

    updateQuizAnswers(
      state,
      action: PayloadAction<{
        gender?: Gender
        heightCm?: number | null
        weightKg?: number | null
        bodyShape?: BodyShape
        fitPreference?: FitPreference
        quizCompleted?: boolean
      }>
    ) {
      if (!state.profile) return
      const updated = recompute({ ...state.profile, ...action.payload })
      state.profile = updated
      saveToStorage(updated)
    },

    addFitRecord(state, action: PayloadAction<FitRecord>) {
      if (!state.profile) return
      const fitHistory = [...state.profile.fitHistory, action.payload]
      const updated = recompute({ ...state.profile, fitHistory })
      state.profile = updated
      saveToStorage(updated)
    },

    skipOnboarding(state) {
      state.onboardingSkipped = true
      localStorage.setItem('sizewise_onboarding_skipped', 'true')
    },

    deleteProfile(state) {
      state.profile = null
      state.onboardingSkipped = false
      localStorage.removeItem('sizewise_profile')
      localStorage.removeItem('sizewise_onboarding_skipped')
    },
  },
})

export const {
  saveProfile,
  updateMeasurements,
  updateQuizAnswers,
  addFitRecord,
  skipOnboarding,
  deleteProfile,
} = profileSlice.actions
export default profileSlice.reducer
