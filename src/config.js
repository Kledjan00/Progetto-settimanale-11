// il proxy di Epicode che punta all'API di Deezer
export const URL_BASE = 'https://striveschool-api.herokuapp.com/api/deezer'
const URL_DEEZER = `${URL_BASE}/search`

// indirizzo per cercare brani o artisti
export const urlRicerca = (testo) => `${URL_DEEZER}?q=${encodeURIComponent(testo)}`

// signal serve ad annullare la richiesta
// la chiave RapidAPI serve solo se il proxy dà un errore di autorizzazione:
export const opzioniFetch = (signal) => {
  const chiave = import.meta.env.VITE_RAPIDAPI_KEY
  if (!chiave) return { signal }

  return {
    signal,
    headers: {
      'X-RapidAPI-Host': 'deezerdevs-deezer.p.rapidapi.com',
      'X-RapidAPI-Key': chiave,
    },
  }
}

// le sezioni della home: il titolo e cosa cercare
export const SEZIONI_HOME = [
  { titolo: 'Rock Classics', ricerca: 'queen' },
  { titolo: 'Pop Culture', ricerca: 'katy perry' },
  { titolo: 'Prog Rock', ricerca: 'pink floyd' },
]
