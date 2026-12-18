import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { BrowserRouter } from 'react-router'
import 'bootstrap/dist/css/bootstrap.min.css'
import './stili.css'
import { TemaProvider } from './contesto/TemaContext'
import { store } from './redux/store'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* Provider rende lo store disponibile a tutti i componenti */}
    <Provider store={store}>
      <BrowserRouter>
        <TemaProvider>
          <App />
        </TemaProvider>
      </BrowserRouter>
    </Provider>
  </StrictMode>,
)
