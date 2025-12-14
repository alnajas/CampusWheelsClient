import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { GoogleOAuthProvider } from '@react-oauth/google';
import ContextShare from './contextShareAPI/ContextShare.jsx'
import './styles/theme.css'
import { ThemeProvider } from './contextShareAPI/ThemeContext.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
  <BrowserRouter>
  <GoogleOAuthProvider clientId="599215171594-ee6uvighh57e6g37q7mvh37pp8prifcc.apps.googleusercontent.com">
 <ContextShare>
     <ThemeProvider>
       <App />
     </ThemeProvider>
 </ContextShare>
    </GoogleOAuthProvider>;
   
    </BrowserRouter>
  </StrictMode>,
)
