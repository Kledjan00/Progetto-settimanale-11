import { createSlice } from '@reduxjs/toolkit'
import { riproduci } from './playerSlice'

// i brani ascoltati per ultimi, il più recente è il primo
const recentiSlice = createSlice({
  name: 'recenti',
  initialState: { contenuto: [] },
  reducers: {},
  // non ha azioni sue: si aggiorna da solo ogni volta che parte un brano
  extraReducers: (builder) => {
    builder.addCase(riproduci, (state, action) => {
      const brano = action.payload.coda[action.payload.indice]
      // se c'era già lo tolgo, poi lo metto in cima e tengo solo gli ultimi 8
      const altri = state.contenuto.filter((recente) => recente.id !== brano.id)
      state.contenuto = [brano, ...altri].slice(0, 8)
    })
  },
})

export default recentiSlice.reducer
