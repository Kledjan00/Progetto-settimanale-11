import { useState } from 'react'
import { Button, Form, InputGroup } from 'react-bootstrap'
import { useNavigate } from 'react-router'

const CampoRicerca = () => {
  const [testo, setTesto] = useState('')
  const navigate = useNavigate()

  // la ricerca parte solo all'invio e con almeno 3 caratteri
  const cerca = (e) => {
    e.preventDefault()
    const cercato = testo.trim()
    if (cercato.length < 3) return
    navigate(`/search?q=${encodeURIComponent(cercato)}`)
  }

  return (
    <Form onSubmit={cerca} role="search">
      <InputGroup size="sm">
        <Form.Control
          type="search"
          placeholder="Cerca (min. 3 caratteri)"
          aria-label="Cerca un brano o un artista"
          value={testo}
          onChange={(e) => setTesto(e.target.value)}
        />
        <Button type="submit" variant="success">
          GO
        </Button>
      </InputGroup>
    </Form>
  )
}

export default CampoRicerca
