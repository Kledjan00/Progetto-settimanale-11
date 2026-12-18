import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { URL_BASE } from '../config'

// RTK Query: fa lui la fetch e mi dà già pronto i dati, il caricamento e l'errore
// e se chiediamo due volte lo stesso artista la seconda usa quello che ha già
export const apiDeezer = createApi({
  reducerPath: 'apiDeezer',
  baseQuery: fetchBaseQuery({
    baseUrl: URL_BASE,
    prepareHeaders: (intestazioni) => {
      // come in config.js: la chiave serve solo se il proxy dà un errore di autorizzazione
      const chiave = import.meta.env.VITE_RAPIDAPI_KEY
      if (chiave) {
        intestazioni.set('X-RapidAPI-Host', 'deezerdevs-deezer.p.rapidapi.com')
        intestazioni.set('X-RapidAPI-Key', chiave)
      }
      return intestazioni
    },
  }),
  endpoints: (builder) => ({
    // il nome dell'artista è l'argomento, torna l'elenco dei brani trovati
    cercaArtista: builder.query({
      query: (nome) => `/search?q=${encodeURIComponent(nome)}`,
      transformResponse: (risposta) => risposta.data ?? [],
    }),
  }),
})

export const { useCercaArtistaQuery } = apiDeezer
