import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import NAVBAR from './assets/NAVBAR.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <NAVBAR/>
  </StrictMode>,
)
