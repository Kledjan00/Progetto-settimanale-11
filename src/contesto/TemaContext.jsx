import { createContext, useContext, useLayoutEffect, useState } from 'react'
import { caricaTema, salvaTema } from '../memoria'

// il Context fa arrivare il tema a tutti i componenti senza passarlo di mano in mano
// il valore qui sotto serve solo se un componente viene usato fuori dal TemaProvider
const TemaContext = createContext({ tema: 'scuro', cambiaTema: () => {} })

export const TemaProvider = ({ children }) => {
  // la prima volta si parte dal tema salvato
  const [tema, setTema] = useState(() => caricaTema())

  // Bootstrap cambia i colori da solo con l'attributo data-bs-theme, e anche il nostro CSS lo usa
  useLayoutEffect(() => {
    document.documentElement.setAttribute('data-bs-theme', tema === 'chiaro' ? 'light' : 'dark')
    salvaTema(tema)
  }, [tema])

  const cambiaTema = () => setTema(tema === 'chiaro' ? 'scuro' : 'chiaro')

  return <TemaContext.Provider value={{ tema, cambiaTema }}>{children}</TemaContext.Provider>
}

// l'hook da usare nei componenti: const { tema, cambiaTema } = useTema()
export const useTema = () => useContext(TemaContext)
