import { useSearchParams } from 'react-router'

// segnaposto
const RisultatiRicerca = () => {
  // il testo cercato sta nell'indirizzo
  const [parametri] = useSearchParams()
  const cercato = parametri.get('q') ?? ''

  return (
    <>
      <h1 className="titolo-pagina">Risultati per “{cercato}”</h1>
      <p>Qui compariranno i brani trovati.</p>
    </>
  )
}

export default RisultatiRicerca
