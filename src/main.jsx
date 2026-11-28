import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import * as bootstrapBundle from '../js/bootstrap.bundle.min.js'
import '../css/bootstrap.min.css'
import '../825250051-Ivan.css'
import App from './App.jsx'

if (typeof window !== 'undefined' && !window.bootstrap) {
  const kandidat = bootstrapBundle.default || bootstrapBundle
  if (kandidat && kandidat.Modal) {
    window.bootstrap = kandidat
  }
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
