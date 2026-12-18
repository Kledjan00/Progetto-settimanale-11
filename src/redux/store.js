import { configureStore } from '@reduxjs/toolkit'
import { caricaStato, salvaStato } from '../memoria'
import { apiDeezer } from './apiDeezer'
import homeReducer from './homeSlice'
import playerReducer from './playerSlice'
import preferitiReducer from './preferitiSlice'
import recentiReducer from './recentiSlice'
import ricercaReducer from './ricercaSlice'

const salvato = caricaStato()

// configureStore combina da solo i reducer: ogni chiave diventa una fetta di stato
export const store = configureStore({
  reducer: {
    home: homeReducer,
    ricerca: ricercaReducer,
    preferiti: preferitiReducer,
    recenti: recentiReducer,
    player: playerReducer,
    // la fetta dove RTK Query tiene i suoi dati
    [apiDeezer.reducerPath]: apiDeezer.reducer,
  },
  // il middleware di RTK Query fa partire le richieste e gestisce la cache
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(apiDeezer.middleware),
  // si parte dai preferiti e dai recenti salvati, se ci sono
  preloadedState: {
    preferiti: {
      contenuto: Array.isArray(salvato.preferiti) ? salvato.preferiti : [],
    },
    recenti: {
      contenuto: Array.isArray(salvato.recenti) ? salvato.recenti : [],
    },
  },
})

// salviamo solo quando preferiti o recenti cambiano davvero
let ultimiPreferiti = store.getState().preferiti.contenuto
let ultimiRecenti = store.getState().recenti.contenuto
store.subscribe(() => {
  const preferiti = store.getState().preferiti.contenuto
  const recenti = store.getState().recenti.contenuto
  if (preferiti !== ultimiPreferiti || recenti !== ultimiRecenti) {
    ultimiPreferiti = preferiti
    ultimiRecenti = recenti
    salvaStato({ preferiti, recenti })
  }
})
