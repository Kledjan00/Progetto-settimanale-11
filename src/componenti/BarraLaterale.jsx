import { FaSpotify } from 'react-icons/fa'
import { Link } from 'react-router'
import BottoneTema from './BottoneTema'
import CampoRicerca from './CampoRicerca'
import Navigazione from './Navigazione'

// la barra a sinistra: logo, link e campo di ricerca
const BarraLaterale = () => (
  <aside className="barra-laterale">
    <Link to="/" className="marchio">
      <FaSpotify size={34} /> Spotify
    </Link>
    <Navigazione className="flex-column my-4" />
    <CampoRicerca />
    <BottoneTema />
  </aside>
)

export default BarraLaterale
