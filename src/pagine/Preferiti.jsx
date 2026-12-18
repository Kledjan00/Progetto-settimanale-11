import { Button } from 'react-bootstrap'
import { FaPlay } from 'react-icons/fa'
import { Link } from 'react-router'
import { useDispatch, useSelector } from 'react-redux'
import ListaBrani from '../componenti/ListaBrani'
import { riproduci } from '../redux/playerSlice'
import { svuotaPreferiti } from '../redux/preferitiSlice'
import { durataTotale } from '../utili'

// i brani con il cuore, il loro numero e la durata totale
const Preferiti = () => {
  const dispatch = useDispatch()
  const preferiti = useSelector((state) => state.preferiti.contenuto)

  // la coda sono tutti i preferiti che hanno l'anteprima, si parte dal primo
  const riproduciTutti = () => {
    const riproducibili = preferiti.filter((brano) => brano.preview)
    if (riproducibili.length > 0) {
      dispatch(riproduci({ coda: riproducibili, indice: 0 }))
    }
  }

  return (
    <>
      <h1 className="titolo-pagina">I tuoi preferiti</h1>
      {preferiti.length === 0 ? (
        <p>
          Nessun brano tra i preferiti: tocca il cuore sotto un brano per salvarlo.{' '}
          <Link to="/">Torna alla home</Link>
        </p>
      ) : (
        <>
          <div className="riga-preferiti">
            <p className="info-brano mb-0">
              {preferiti.length} {preferiti.length === 1 ? 'brano' : 'brani'} ·{' '}
              {durataTotale(preferiti)}
            </p>
            <div className="d-flex gap-2">
              <Button variant="success" size="sm" onClick={riproduciTutti}>
                <FaPlay /> Riproduci tutti
              </Button>
              <Button variant="outline-secondary" size="sm" onClick={() => dispatch(svuotaPreferiti())}>
                Svuota
              </Button>
            </div>
          </div>
          <ListaBrani brani={preferiti} />
        </>
      )}
    </>
  )
}

export default Preferiti
