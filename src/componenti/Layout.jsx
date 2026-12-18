import { Outlet } from 'react-router'
import BarraLaterale from './BarraLaterale'
import BarraMobile from './BarraMobile'
import Player from './Player'

// la barra resta fissa
// Sopra i 936px si vede la barra laterale, sotto quella in alto lo decido con il CSS
const Layout = () => (
  <>
    <BarraLaterale />
    <BarraMobile />
    <main className="contenuto">
      <Outlet />
    </main>
    <Player />
  </>
)

export default Layout
