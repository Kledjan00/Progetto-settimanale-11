import { Spinner } from 'react-bootstrap'

// la rotellina mentre aspettiamo i brani
const Caricamento = () => (
  <div className="text-center my-5">
    <Spinner animation="border" variant="success" role="status">
      <span className="visually-hidden">Caricamento...</span>
    </Spinner>
  </div>
)

export default Caricamento
