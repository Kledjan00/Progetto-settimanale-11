import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { SEZIONI_HOME } from '../config'
import { cercaSuDeezer } from '../utili'

// una fetch per ogni sezione, tutte insieme
export const caricaHome = createAsyncThunk('home/carica', async (_, { signal }) => {
  const elenchi = await Promise.all(
    SEZIONI_HOME.map((sezione) => cercaSuDeezer(sezione.ricerca, signal)),
  )

  return SEZIONI_HOME.map((sezione, i) => ({
    titolo: sezione.titolo,
    brani: elenchi[i].slice(0, 4), // 4 brani per sezione
  }))
})

const homeSlice = createSlice({
  name: 'home',
  // ultima è l'id dell'ultima richiesta partita, serve a ignorare quelle vecchie
  initialState: { sezioni: [], caricamento: false, errore: null, ultima: null },
  reducers: {},
  extraReducers: (builder) =>
    builder
      .addCase(caricaHome.pending, (state, action) => {
        state.ultima = action.meta.requestId
        state.caricamento = true
        state.errore = null
      })
      .addCase(caricaHome.fulfilled, (state, action) => {
        if (action.meta.requestId !== state.ultima) return
        state.caricamento = false
        state.sezioni = action.payload
      })
      .addCase(caricaHome.rejected, (state, action) => {
        if (action.meta.requestId !== state.ultima) return
        state.caricamento = false
        // se annullo annullo la richiesta va bene non lo considero errore
        if (!action.meta.aborted) state.errore = action.error.message
      }),
})

export default homeSlice.reducer
