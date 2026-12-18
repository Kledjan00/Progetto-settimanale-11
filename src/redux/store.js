import { configureStore } from '@reduxjs/toolkit'
import preferitiReducer from './preferitiSlice'

// configureStore combina da solo i reducer: ogni chiave diventa una fetta di stato
export const store = configureStore({
  reducer: {
    preferiti: preferitiReducer,
  },
})
