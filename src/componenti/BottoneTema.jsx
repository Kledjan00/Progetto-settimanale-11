import { FaMoon, FaSun } from 'react-icons/fa'
import { useTema } from '../contesto/TemaContext'

// il tasto per passare dal tema scuro a quello chiaro e viceversa
const BottoneTema = () => {
  const { tema, cambiaTema } = useTema()
  const chiaro = tema === 'chiaro'

  return (
    <button type="button" className="bottone-tema" onClick={cambiaTema}>
      {chiaro ? <FaMoon /> : <FaSun />} {chiaro ? 'Tema scuro' : 'Tema chiaro'}
    </button>
  )
}

export default BottoneTema
