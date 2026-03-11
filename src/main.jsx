import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import AuthProvider from './security/AuthProvide.jsx'
import './styles/main.css';
    // el AuthProvider es el componente que se encarga de proporcionar el contexto de autenticación a toda la aplicación, 
    //envolviendo el componente App para que todos los componentes hijos puedan acceder al contexto de autenticación.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <AuthProvider>
      <App />
    </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
