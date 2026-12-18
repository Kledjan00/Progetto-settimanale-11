import { Form } from 'react-bootstrap'

// il menu per scegliere come ordinare i risultati
const Ordinamento = ({ valore, cambia }) => (
  <div className="riga-ordine">
    <Form.Label htmlFor="ordine" className="mb-0">
      Ordina per
    </Form.Label>
    <Form.Select
      id="ordine"
      size="sm"
      className="selezione-ordine"
      value={valore}
      onChange={(evento) => cambia(evento.target.value)}
    >
      <option value="rilevanza">Rilevanza</option>
      <option value="titolo">Titolo (A-Z)</option>
      <option value="durata">Durata (dalla più corta)</option>
    </Form.Select>
  </div>
)

export default Ordinamento
