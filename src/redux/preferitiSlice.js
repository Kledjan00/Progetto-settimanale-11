import { createSlice } from '@reduxjs/toolkit'

// salviamo il brano intero, la pagina Preferiti
// può mostrarlo senza rifare nessuna fetch
const preferitiSlice = createSlice({
  name: 'preferiti',
  initialState: { contenuto: [] },
  reducers: {
    aggiungiPreferito: (state, action) => {
      // niente doppioni
      if (!state.contenuto.some((brano) => brano.id === action.payload.id)) {
        state.contenuto.push(action.payload)
      }
    },
    // payload: l'id del brano da togliere
    rimuoviPreferito: (state, action) => {
      state.contenuto = state.contenuto.filter((brano) => brano.id !== action.payload)
    },
    svuotaPreferiti: (state) => {
      state.contenuto = []
    },
  },
})

export const { aggiungiPreferito, rimuoviPreferito, svuotaPreferiti } = preferitiSlice.actions
export default preferitiSlice.reducer
