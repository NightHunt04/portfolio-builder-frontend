import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { BrowserRouter } from 'react-router-dom'
import { PortfolioProvider } from './context/PortfolioContext'

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <PortfolioProvider>
        <App />
    </PortfolioProvider>
  </BrowserRouter>
)
