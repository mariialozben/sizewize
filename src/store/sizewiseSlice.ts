import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { Unit, ActiveTab, Gender, Category, LookupSubTab } from '@/types/sizewise'

function loadRecentBrands(): string[] {
  try {
    const raw = localStorage.getItem('sizewise_recent_brands')
    if (!raw) return []
    return JSON.parse(raw) as string[]
  } catch {
    return []
  }
}

interface SizewiseState {
  unit: Unit
  activeTab: ActiveTab
  lookupGender: Gender
  lookupSubTab: LookupSubTab
  lookupCategory: Category
  lookupQuery: string
  selectedBrandId: string | null
  lookupRecentBrands: string[]
}

const storedUnit = localStorage.getItem('sizewise_unit') as Unit | null

const initialState: SizewiseState = {
  unit: storedUnit ?? 'cm',
  activeTab: 'home',
  lookupGender: 'women',
  lookupSubTab: 'tops',
  lookupCategory: 'tops',
  lookupQuery: '',
  selectedBrandId: null,
  lookupRecentBrands: loadRecentBrands(),
}

const sizewiseSlice = createSlice({
  name: 'sizewise',
  initialState,
  reducers: {
    setUnit(state, action: PayloadAction<Unit>) {
      state.unit = action.payload
      localStorage.setItem('sizewise_unit', action.payload)
    },
    setActiveTab(state, action: PayloadAction<ActiveTab>) {
      state.activeTab = action.payload
    },
    setLookupGender(state, action: PayloadAction<Gender>) {
      state.lookupGender = action.payload
    },
    setLookupSubTab(state, action: PayloadAction<LookupSubTab>) {
      state.lookupSubTab = action.payload
      if (action.payload !== 'measure') {
        state.lookupCategory = action.payload as Category
      }
    },
    setLookupQuery(state, action: PayloadAction<string>) {
      state.lookupQuery = action.payload
    },
    selectBrand(state, action: PayloadAction<string>) {
      state.selectedBrandId = action.payload
    },
    clearBrand(state) {
      state.selectedBrandId = null
      state.lookupQuery = ''
    },
    addRecentBrand(state, action: PayloadAction<string>) {
      const filtered = state.lookupRecentBrands.filter((id) => id !== action.payload)
      const updated = [action.payload, ...filtered].slice(0, 4)
      state.lookupRecentBrands = updated
      localStorage.setItem('sizewise_recent_brands', JSON.stringify(updated))
    },
  },
})

export const {
  setUnit,
  setActiveTab,
  setLookupGender,
  setLookupSubTab,
  setLookupQuery,
  selectBrand,
  clearBrand,
  addRecentBrand,
} = sizewiseSlice.actions
export default sizewiseSlice.reducer
