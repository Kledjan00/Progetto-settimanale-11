import { configureStore } from '@reduxjs/toolkit'
import homeReducer from './homeSlice'
import preferitiReducer from './preferitiSlice'
import ricercaReducer from './ricercaSlice'

// configureStore combina da solo i reducer: ogni chiave diventa una fetta di stato
export const store = configureStore({
  reducer: {
    home: homeReducer,
    ricerca: ricercaReducer,
    preferiti: preferitiReducer,
  },
})
