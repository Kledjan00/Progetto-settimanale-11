import { Link } from 'react-router'
import { useSelector } from 'react-redux'

// segnaposto
const Preferiti = () => {
  const preferiti = useSelector((state) => state.preferiti.contenuto)

  return (
    <>
      <h1 className="titolo-pagina">I tuoi preferiti</h1>
      {preferiti.length === 0 && (
        <p>
          Nessun brano tra i preferiti: tocca il cuore sotto un brano per salvarlo.{' '}
          <Link to="/">Torna alla home</Link>
        </p>
      )}
    </>
  )
}

export default Preferiti
