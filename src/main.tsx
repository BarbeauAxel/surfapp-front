import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { initInstallListener } from './lib/install'
import { reloadOnServiceWorkerUpdate } from './lib/swUpdate'

initInstallListener()
reloadOnServiceWorkerUpdate()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
