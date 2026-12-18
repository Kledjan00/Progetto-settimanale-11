import { createSlice } from '@reduxjs/toolkit'

// il player: la coda dei brani, quello in corso e se sta suonando
const playerSlice = createSlice({
  name: 'player',
  initialState: {
    coda: [],
    indice: -1,
    inRiproduzione: false,
    ripeti: false,
  },
  reducers: {
    // payload: parte il brano coda
    riproduci: (state, action) => {
      state.coda = action.payload.coda
      state.indice = action.payload.indice
      state.inRiproduzione = true
    },
    pausa: (state) => {
      state.inRiproduzione = false
    },
    riprendi: (state) => {
      state.inRiproduzione = true
    },
    cambiaRipeti: (state) => {
      state.ripeti = !state.ripeti
    },
  },
})

export const { riproduci, pausa, riprendi, cambiaRipeti } = playerSlice.actions
export default playerSlice.reducer
