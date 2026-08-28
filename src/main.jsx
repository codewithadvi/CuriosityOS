import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { SkinProvider } from './context/SkinProvider.jsx'
import { RabbitHoleProvider } from './context/RabbitHoleProvider.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <SkinProvider>
        <RabbitHoleProvider>
          <App />
        </RabbitHoleProvider>
      </SkinProvider>
    </BrowserRouter>
  </StrictMode>,
)
