import { Link } from 'react-router'
import { formattaDurata } from '../utili'
import BottoneCuore from './BottoneCuore'
import BottoneRiproduci from './BottoneRiproduci'

// la scheda di un brano: copertina, titolo, artista e album
// "brani" è l'elenco in cui si trova, serve al player per fare la coda
const SchedaBrano = ({ brano, brani }) => (
  <article className="scheda-brano">
    <div className="contenitore-copertina">
      <img
        src={brano.album.cover_medium}
        alt={`Copertina di ${brano.album.title}`}
        className="copertina"
      />
      <BottoneRiproduci brano={brano} brani={brani} />
    </div>
    <p className="titolo-brano">{brano.title}</p>
    <p className="info-brano">
      {/* il nome dell'artista porta alla sua pagina */}
      <Link to={`/artista/${encodeURIComponent(brano.artist.name)}`} className="link-artista">
        {brano.artist.name}
      </Link>
    </p>
    <p className="info-brano">{brano.album.title}</p>
    {/* la durata a sinistra e il cuore a destra */}
    <div className="riga-brano">
      <span className="info-brano">{formattaDurata(brano.duration)}</span>
      <BottoneCuore brano={brano} />
    </div>
  </article>
)

export default SchedaBrano
