import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import App from './App.jsx'
import { AuthProvider } from './context/AuthContext.jsx'

// Token file first, then component styles that consume those tokens.
import './styles/theme.css'
import './styles/components.css'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              borderRadius: '10px',
              background: '#16233F',
              color: '#F6F7F5',
              fontSize: '14px',
              padding: '12px 16px',
              boxShadow: '0 10px 30px rgba(16, 26, 48, 0.3)'
            },
            success: { iconTheme: { primary: '#1F8A70', secondary: '#fff' } },
            error: { iconTheme: { primary: '#B3261E', secondary: '#fff' } }
          }}
        />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
)
