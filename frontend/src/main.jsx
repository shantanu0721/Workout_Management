import React from 'react'
import ReactDOM from 'react-dom/client'

import App from './App'
import './index.css'

import WorkoutProvider from './context/WorkoutContext'
import AuthProvider from './context/AuthContext'

import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>

    <AuthProvider>

      <WorkoutProvider>

        <App />

        <ToastContainer
          position="top-right"
          autoClose={2000}
          theme="dark"
        />

      </WorkoutProvider>

    </AuthProvider>

  </React.StrictMode>,
)