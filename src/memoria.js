// la chiave con cui salviamo tutto nel localStorage
const CHIAVE = 'spotify-redux'

// legge quello che c'è salvato, se non c'è niente torna un oggetto vuoto
export const caricaStato = () => {
  try {
    const salvato = localStorage.getItem(CHIAVE)
    return salvato ? JSON.parse(salvato) : {}
  } catch {
    return {}
  }
}

// salva l'oggetto come testo
export const salvaStato = (stato) => {
  try {
    localStorage.setItem(CHIAVE, JSON.stringify(stato))
  } catch {
    // se è pieno il sito funziona lo stesso, solo senza salvataggio
  }
}
