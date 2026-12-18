import { Badge, Nav } from 'react-bootstrap'
import { FaHeart, FaHome } from 'react-icons/fa'
import { NavLink } from 'react-router'
import { useSelector } from 'react-redux'

// i due link Home e Preferiti: li usano sia la barra laterale sia quella mobile
const Navigazione = ({ className }) => {
  // leggiamo solo il numero
  const quanti = useSelector((state) => state.preferiti.contenuto.length)

  return (
    <Nav className={className}>
      <Nav.Link as={NavLink} to="/" end>
        <FaHome /> Home
      </Nav.Link>
      <Nav.Link as={NavLink} to="/preferiti">
        <FaHeart /> Preferiti
        {quanti > 0 && (
          <Badge bg="success" pill className="ms-2">
            {quanti}
          </Badge>
        )}
      </Nav.Link>
    </Nav>
  )
}

export default Navigazione
