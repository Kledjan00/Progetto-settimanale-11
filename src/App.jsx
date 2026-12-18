import { Route, Routes } from 'react-router'
import Layout from './componenti/Layout'
import Artista from './pagine/Artista'
import Home from './pagine/Home'
import RisultatiRicerca from './pagine/RisultatiRicerca'
import Preferiti from './pagine/Preferiti'
import NonTrovata from './pagine/NonTrovata'

// le rotte: home, ricerca, preferiti, pagina artista e la 404 per tutto il resto
const App = () => (
  <Routes>
    <Route element={<Layout />}>
      <Route index element={<Home />} />
      <Route path="search" element={<RisultatiRicerca />} />
      <Route path="preferiti" element={<Preferiti />} />
      <Route path="artista/:nome" element={<Artista />} />
      <Route path="*" element={<NonTrovata />} />
    </Route>
  </Routes>
)

export default App
