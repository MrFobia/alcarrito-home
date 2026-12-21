import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// Después de index.css: las utilidades de CAOS (p. ej. @5xl:flex-row) deben ir tras las del proyecto (flex-col) para no quedar anuladas.
import 'antonia-bookcase/style.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
