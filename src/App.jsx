import { Route, Routes } from 'react-router'
import Layout from './componenti/Layout'
import Home from './pagine/Home'
import RisultatiRicerca from './pagine/RisultatiRicerca'
import Preferiti from './pagine/Preferiti'

// le tre rotte della versione base: home, risultati di ricerca e preferiti
const App = () => (
  <Routes>
    <Route element={<Layout />}>
      <Route index element={<Home />} />
      <Route path="search" element={<RisultatiRicerca />} />
      <Route path="preferiti" element={<Preferiti />} />
    </Route>
  </Routes>
)

export default App
