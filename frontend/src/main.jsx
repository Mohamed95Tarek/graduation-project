import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { AuthProvider } from './stores/auth'
import { StudentProvider } from './stores/student'
import { InstructorProvider } from './stores/instructor'
import { AdminProvider } from './stores/admin'
import './style.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <StudentProvider>
          <InstructorProvider>
            <AdminProvider>
              <App />
            </AdminProvider>
          </InstructorProvider>
        </StudentProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
)
