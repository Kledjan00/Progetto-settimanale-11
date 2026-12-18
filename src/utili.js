import { opzioniFetch, urlRicerca } from './config'

// cerca su Deezer e torna l'elenco dei brani
export const cercaSuDeezer = async (testo, signal) => {
  const risposta = await fetch(urlRicerca(testo), opzioniFetch(signal))
  // fetch va in errore solo senza rete
  if (!risposta.ok) throw new Error(`Errore ${risposta.status}`)

  const dati = await risposta.json()
  // se manca "data" meglio un elenco vuoto che invece farci venire un errore nel sito
  return dati.data ?? []
}

// i secondi diventano minuti 
export const formattaDurata = (secondi) => {
  const minuti = Math.floor(secondi / 60)
  const resto = secondi % 60
  return `${minuti}:${resto < 10 ? '0' : ''}${resto}`
}

// somma le durate dei brani e la scrive in ore e minuti
export const durataTotale = (brani) => {
  const secondi = brani.reduce((totale, brano) => totale + brano.duration, 0)
  const ore = Math.floor(secondi / 3600)
  const minuti = Math.floor((secondi % 3600) / 60)
  return ore > 0 ? `${ore} h ${minuti} min` : `${minuti} min`
}

// ordina i brani per titolo o durata
export const ordinaBrani = (brani, criterio) => {
  // sort cambia l'array
  const copia = [...brani]
  if (criterio === 'titolo') {
    copia.sort((a, b) => a.title.localeCompare(b.title))
  }
  if (criterio === 'durata') {
    copia.sort((a, b) => a.duration - b.duration)
  }
  return copia
}
