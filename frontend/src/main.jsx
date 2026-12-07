import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './styles.css'
import { loadPortfolioRecords, loadPublicData } from './portfolioData.js'

loadPortfolioRecords('costpilot').then((rows) => { window.__PORTFOLIO_DEMO_RECORDS__ = rows }).catch(() => {})
loadPublicData().then((rows) => { window.__PORTFOLIO_PUBLIC_DATA__ = rows }).catch(() => {})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
