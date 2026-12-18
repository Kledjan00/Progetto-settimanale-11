import { Alert, Button } from 'react-bootstrap'
import { FaPlay } from 'react-icons/fa'
import { useDispatch } from 'react-redux'
import { useParams } from 'react-router'
import Caricamento from '../componenti/Caricamento'
import ListaBrani from '../componenti/ListaBrani'
import { useCercaArtistaQuery } from '../redux/apiDeezer'
import { riproduci } from '../redux/playerSlice'
import { durataTotale } from '../utili'

// la pagina di un artista: il nome sta nell'indirizzo, /artista/Queen
const Artista = () => {
  const { nome } = useParams()
  const dispatch = useDispatch()

  // currentData è vuoto finché non arrivano i dati di QUESTO artista
  const { currentData: risultati, isError, error } = useCercaArtistaQuery(nome)

  if (isError) {
    return <Alert variant="danger">Qualcosa è andato storto: {error.status}</Alert>
  }
  if (!risultati) return <Caricamento />

  // cercando per nome Deezer manda anche brani di altri artisti, tengo solo quelli suoi
  const brani = risultati.filter((brano) => brano.artist.name.toLowerCase() === nome.toLowerCase())

  if (brani.length === 0) {
    return (
      <>
        <h1 className="titolo-pagina">{nome}</h1>
        <p>Nessun brano trovato per questo artista.</p>
      </>
    )
  }

  const artista = brani[0].artist

  const riproduciTutti = () => {
    const riproducibili = brani.filter((brano) => brano.preview)
    if (riproducibili.length > 0) {
      dispatch(riproduci({ coda: riproducibili, indice: 0 }))
    }
  }

  return (
    <>
      <div className="testata-artista">
        {artista.picture_medium && (
          <img src={artista.picture_medium} alt={artista.name} className="foto-artista" />
        )}
        <div>
          <h1 className="titolo-pagina mb-2">{artista.name}</h1>
          <p className="info-brano">
            {brani.length} {brani.length === 1 ? 'brano' : 'brani'} · {durataTotale(brani)}
          </p>
          <Button variant="success" size="sm" onClick={riproduciTutti}>
            <FaPlay /> Riproduci
          </Button>
        </div>
      </div>

      <h2 className="titolo-sezione">Brani</h2>
      <ListaBrani brani={brani} />
    </>
  )
}

export default Artista
