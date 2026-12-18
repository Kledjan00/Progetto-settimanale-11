import { FaHeart, FaRegHeart } from 'react-icons/fa'
import { useDispatch, useSelector } from 'react-redux'
import { aggiungiPreferito, rimuoviPreferito } from '../redux/preferitiSlice'

// il cuore: pieno se il brano è già nei preferiti, vuoto se no
const BottoneCuore = ({ brano }) => {
  const dispatch = useDispatch()
  const piace = useSelector((state) =>
    state.preferiti.contenuto.some((preferito) => preferito.id === brano.id)
  )

  const cambia = () => {
    if (piace) {
      dispatch(rimuoviPreferito(brano.id))
    } else {
      dispatch(aggiungiPreferito(brano))
    }
  }

  return (
    <button
      type="button"
      className={piace ? 'bottone-cuore piace' : 'bottone-cuore'}
      onClick={cambia}
      aria-label={piace ? 'Togli dai preferiti' : 'Aggiungi ai preferiti'}
    >
      {piace ? <FaHeart /> : <FaRegHeart />}
    </button>
  )
}

export default BottoneCuore
