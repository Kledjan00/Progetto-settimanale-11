import { useEffect } from 'react'
import { Alert } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import Caricamento from '../componenti/Caricamento'
import ListaBrani from '../componenti/ListaBrani'
import { caricaHome } from '../redux/homeSlice'

const Home = () => {
  const dispatch = useDispatch()
  const { sezioni, caricamento, errore } = useSelector((state) => state.home)

  useEffect(() => {
    const richiesta = dispatch(caricaHome())
    // se lascio la pagina prima della fine annullo la richiesta
    return () => richiesta.abort()
  }, [dispatch])

  return (
    <>
      {caricamento && sezioni.length === 0 && <Caricamento />}
      {errore && <Alert variant="danger">Non riesco a caricare i brani: {errore}</Alert>}

      {sezioni.map((sezione) => (
        <section key={sezione.titolo} className="mb-5">
          <h2 className="titolo-sezione">{sezione.titolo}</h2>
          <ListaBrani brani={sezione.brani} />
        </section>
      ))}
    </>
  )
}

export default Home
