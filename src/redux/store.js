import { configureStore } from '@reduxjs/toolkit'
import { caricaStato, salvaStato } from '../memoria'
import homeReducer from './homeSlice'
import preferitiReducer from './preferitiSlice'
import ricercaReducer from './ricercaSlice'

const salvato = caricaStato()

// configureStore combina da solo i reducer: ogni chiave diventa una fetta di stato
export const store = configureStore({
  reducer: {
    home: homeReducer,
    ricerca: ricercaReducer,
    preferiti: preferitiReducer,
  },
  // si parte dai preferiti salvati, se ci sono
  preloadedState: {
    preferiti: {
      contenuto: Array.isArray(salvato.preferiti) ? salvato.preferiti : [],
    },
  },
})

// salviamo solo quando i preferiti cambiano davvero
let ultimiPreferiti = store.getState().preferiti.contenuto
store.subscribe(() => {
  const preferiti = store.getState().preferiti.contenuto
  if (preferiti !== ultimiPreferiti) {
    ultimiPreferiti = preferiti
    salvaStato({ preferiti })
  }
})
