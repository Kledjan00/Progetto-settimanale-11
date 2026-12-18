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
