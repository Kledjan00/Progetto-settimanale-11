import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { cercaSuDeezer } from '../utili'

// cerca i brani del testo scritto nel campo di ricerca
export const cercaBrani = createAsyncThunk('ricerca/cerca', (testo, { signal }) =>
  cercaSuDeezer(testo, signal),
)

const ricercaSlice = createSlice({
  name: 'ricerca',
  // testo è quello che stiamo mostrando, ultima è l'id dell'ultima richiesta partita
  initialState: { brani: [], testo: '', caricamento: false, errore: null, ultima: null },
  reducers: {},
  extraReducers: (builder) =>
    builder
      .addCase(cercaBrani.pending, (state, action) => {
        state.ultima = action.meta.requestId
        state.testo = action.meta.arg
        state.caricamento = true
        state.errore = null
        state.brani = []
      })
      .addCase(cercaBrani.fulfilled, (state, action) => {
        if (action.meta.requestId !== state.ultima) return
        state.caricamento = false
        state.brani = action.payload
      })
      .addCase(cercaBrani.rejected, (state, action) => {
        if (action.meta.requestId !== state.ultima) return
        state.caricamento = false
        // se l'ho annullata io non è un errore
        if (!action.meta.aborted) state.errore = action.error.message
      }),
})

export default ricercaSlice.reducer
