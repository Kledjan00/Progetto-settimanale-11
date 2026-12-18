import { FaPause, FaPlay } from 'react-icons/fa'
import { useDispatch, useSelector } from 'react-redux'
import { pausa, riprendi, riproduci } from '../redux/playerSlice'

// il tasto play sulla copertina: la coda è tutto l'elenco in cui si trova il brano
const BottoneRiproduci = ({ brano, brani }) => {
  const dispatch = useDispatch()
  const { coda, indice, inRiproduzione } = useSelector((state) => state.player)

  // capire se è il brano che sta suonando adesso
  const inCorso = indice >= 0 && coda[indice].id === brano.id
  const suona = inCorso && inRiproduzione

  const clic = () => {
    if (suona) {
      dispatch(pausa())
    } else if (inCorso) {
      dispatch(riprendi())
    } else {
      // nella coda mettiamo solo i brani con l'anteprima
      const riproducibili = brani.filter((altro) => altro.preview)
      const posizione = riproducibili.findIndex((altro) => altro.id === brano.id)
      dispatch(riproduci({ coda: riproducibili, indice: posizione }))
    }
  }

  // senza anteprima non c'è nulla da ascoltare
  if (!brano.preview) return null

  return (
    <button
      type="button"
      className="bottone-play"
      onClick={clic}
      aria-label={suona ? 'Metti in pausa' : `Riproduci ${brano.title}`}
    >
      {suona ? <FaPause /> : <FaPlay className="icona-play" />}
    </button>
  )
}

export default BottoneRiproduci
