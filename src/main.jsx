import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './retro.css' // before index.css so Tailwind utilities can override the kit
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
