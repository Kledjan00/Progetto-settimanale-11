import { FaSpotify } from 'react-icons/fa'
import { Link } from 'react-router'
import BottoneTema from './BottoneTema'
import CampoRicerca from './CampoRicerca'
import Navigazione from './Navigazione'

// la stessa cosa della barra laterale, ma in alto sotto i 936px
const BarraMobile = () => (
  <header className="barra-mobile">
    <Link to="/" className="marchio">
      <FaSpotify size={28} /> Spotify
    </Link>
    <Navigazione />
    <CampoRicerca />
    <BottoneTema />
  </header>
)

export default BarraMobile
