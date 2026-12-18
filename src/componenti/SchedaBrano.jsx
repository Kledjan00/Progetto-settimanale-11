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
  </article>
)

export default SchedaBrano
