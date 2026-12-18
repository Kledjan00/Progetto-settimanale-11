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

// il tema ha una chiave tutta sua, così non si mescola con preferiti e recenti
const CHIAVE_TEMA = 'spotify-tema'

// torna 'chiaro' solo se è stato scelto, altrimenti 'scuro'
export const caricaTema = () => {
  try {
    return localStorage.getItem(CHIAVE_TEMA) === 'chiaro' ? 'chiaro' : 'scuro'
  } catch {
    return 'scuro'
  }
}

export const salvaTema = (tema) => {
  try {
    localStorage.setItem(CHIAVE_TEMA, tema)
  } catch {
    // senza salvataggio il tema torna quello scuro alla prossima visita
  }
}
