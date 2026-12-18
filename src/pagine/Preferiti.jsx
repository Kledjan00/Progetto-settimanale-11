import { Button } from 'react-bootstrap'
import { Link } from 'react-router'
import { useDispatch, useSelector } from 'react-redux'
import ListaBrani from '../componenti/ListaBrani'
import { svuotaPreferiti } from '../redux/preferitiSlice'
import { durataTotale } from '../utili'

// i brani con il cuore, il loro numero e la durata totale
const Preferiti = () => {
  const dispatch = useDispatch()
  const preferiti = useSelector((state) => state.preferiti.contenuto)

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
            <Button variant="outline-light" size="sm" onClick={() => dispatch(svuotaPreferiti())}>
              Svuota
            </Button>
          </div>
          <ListaBrani brani={preferiti} />
        </>
      )}
    </>
  )
}

export default Preferiti
