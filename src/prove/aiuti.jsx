import { configureStore } from '@reduxjs/toolkit'
import { render } from '@testing-library/react'
import { Provider } from 'react-redux'
import { MemoryRouter } from 'react-router'
import App from '../App'
import { TemaProvider } from '../contesto/TemaContext'
import { apiDeezer } from '../redux/apiDeezer'
import homeReducer from '../redux/homeSlice'
import playerReducer from '../redux/playerSlice'
import preferitiReducer from '../redux/preferitiSlice'
import recentiReducer from '../redux/recentiSlice'
import ricercaReducer from '../redux/ricercaSlice'

// un brano finto, uguale a quelli che manda Deezer
export const creaBrano = (id, titolo, artista = 'Queen', preview = `http://prova/${id}.mp3`) => ({
  id,
  title: titolo,
  duration: 200,
  preview,
  artist: { id: 1, name: artista, picture_medium: 'foto.jpg' },
  album: { id: 1, title: 'Album', cover_medium: 'copertina.jpg' },
})

// uno store nuovo per ogni test, così un test non sporca l'altro
export const creaStore = (statoIniziale) =>
  configureStore({
    reducer: {
      home: homeReducer,
      ricerca: ricercaReducer,
      preferiti: preferitiReducer,
      recenti: recentiReducer,
      player: playerReducer,
      [apiDeezer.reducerPath]: apiDeezer.reducer,
    },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(apiDeezer.middleware),
    preloadedState: statoIniziale,
  })

// disegna tutta l'app a un certo indirizzo e ci dà lo store per controllarlo
export const disegnaApp = (indirizzo, statoIniziale) => {
  const store = creaStore(statoIniziale)
  render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[indirizzo]}>
        <TemaProvider>
          <App />
        </TemaProvider>
      </MemoryRouter>
    </Provider>,
  )
  return store
}

// finta risposta di Deezer
export const rispostaDeezer = (brani, stato = 200) =>
  new Response(JSON.stringify({ data: brani }), {
    status: stato,
    headers: { 'Content-Type': 'application/json' },
  })
