import { formattaDurata } from '../utili'
import BottoneCuore from './BottoneCuore'

// la scheda di un brano: copertina, titolo, artista e album
const SchedaBrano = ({ brano }) => (
  <article className="scheda-brano">
    <img
      src={brano.album.cover_medium}
      alt={`Copertina di ${brano.album.title}`}
      className="copertina"
    />
    <p className="titolo-brano">{brano.title}</p>
    <p className="info-brano">{brano.artist.name}</p>
    <p className="info-brano">{brano.album.title}</p>
    {/* la durata a sinistra e il cuore a destra */}
    <div className="riga-brano">
      <span className="info-brano">{formattaDurata(brano.duration)}</span>
      <BottoneCuore brano={brano} />
    </div>
  </article>
)

export default SchedaBrano
