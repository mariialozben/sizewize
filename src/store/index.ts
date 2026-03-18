import { configureStore, createSlice } from '@reduxjs/toolkit'
import sizewiseReducer from './sizewiseSlice'
import profileReducer from './profileSlice'

const appSlice = createSlice({
  name: 'app',
  initialState: {},
  reducers: {},
})

export const store = configureStore({
  reducer: {
    app: appSlice.reducer,
    sizewise: sizewiseReducer,
    profile: profileReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
