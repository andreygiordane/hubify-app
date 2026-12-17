import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import './theme'
import { AuthProvider } from './context/AuthContext'
import { ChatProvider } from './context/ChatContext'
import { registerServiceWorker } from './pwa'
import ErrorScreen from './components/common/ErrorScreen'

registerServiceWorker()

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorScreen>
    <AuthProvider>
      <ChatProvider>
        <App />
      </ChatProvider>
    </AuthProvider>
    </ErrorScreen>
  </React.StrictMode>,
)
