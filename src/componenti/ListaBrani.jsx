import { Col, Row } from 'react-bootstrap'
import SchedaBrano from './SchedaBrano'

// i brani in colonne: 2 su schermi piccoli, 4 su quelli grandi
const ListaBrani = ({ brani }) => (
  <Row xs={2} md={3} xl={4} className="g-4">
    {brani.map((brano) => (
      <Col key={brano.id}>
        <SchedaBrano brano={brano} brani={brani} />
      </Col>
    ))}
  </Row>
)

export default ListaBrani
