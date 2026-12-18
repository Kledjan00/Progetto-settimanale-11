import { Link } from 'react-router'

// la pagina 404: si vede per qualsiasi indirizzo che non esiste
const NonTrovata = () => (
  <>
    <h1 className="titolo-pagina">Pagina non trovata</h1>
    <p>
      L&apos;indirizzo che hai scritto non esiste. <Link to="/">Torna alla home</Link>
    </p>
  </>
)

export default NonTrovata
