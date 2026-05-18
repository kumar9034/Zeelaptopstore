import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter } from "react-router-dom"
import App from './App.jsx'
import { UserProvider } from './component/UseContext.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  <StrictMode>
    <UserProvider>
      <App />
    </UserProvider>
  </StrictMode>
  </BrowserRouter>
)
