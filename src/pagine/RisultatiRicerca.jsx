import { useEffect, useState } from 'react'
import { Alert } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import { useSearchParams } from 'react-router'
import Caricamento from '../componenti/Caricamento'
import ListaBrani from '../componenti/ListaBrani'
import Ordinamento from '../componenti/Ordinamento'
import { cercaBrani } from '../redux/ricercaSlice'
import { ordinaBrani } from '../utili'

const RisultatiRicerca = () => {
  // il testo cercato sta nell'indirizzo
  const [parametri] = useSearchParams()
  const cercato = parametri.get('q') ?? ''

  // come ordinare i risultati: rilevanza, titolo o durata
  const [ordine, setOrdine] = useState('rilevanza')

  const dispatch = useDispatch()
  const { brani, testo, caricamento, errore } = useSelector((state) => state.ricerca)

  useEffect(() => {
    if (cercato.length < 3) return
    const richiesta = dispatch(cercaBrani(cercato))
    // se cambio ricerca o pagina annullo quella di prima
    return () => richiesta.abort()
  }, [cercato, dispatch])

  // finché nello store c'è un'altra ricerca non mostro i suoi brani
  const inCorso = caricamento || testo !== cercato

  return (
    <>
      <h1 className="titolo-pagina">Risultati per “{cercato}”</h1>

      {cercato.length < 3 && <p>Scrivi almeno 3 caratteri per cercare.</p>}
      {cercato.length >= 3 && inCorso && !errore && <Caricamento />}
      {errore && <Alert variant="danger">Qualcosa è andato storto: {errore}</Alert>}

      {cercato.length >= 3 && !inCorso && !errore && brani.length === 0 && (
        <p>Nessun brano trovato.</p>
      )}
      {cercato.length >= 3 && !inCorso && brani.length > 0 && (
        <>
          <Ordinamento valore={ordine} cambia={setOrdine} />
          <ListaBrani brani={ordinaBrani(brani, ordine)} />
        </>
      )}
    </>
  )
}

export default RisultatiRicerca
