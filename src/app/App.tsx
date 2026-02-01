import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

import { LoginPage } from '@/modules/auth/pages/LoginPage'
import { ProtectedRoute } from '@/modules/auth/components/ProtectedRoute'
import { MainLayout } from '@/shared/layouts/MainLayout'
import './App.css'

import { Providers } from './providers'

function App() {
  return (
    <Providers>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />

          <Route element={<ProtectedRoute />}>
            <Route element={<MainLayout />}>
              <Route path="/" element={<Navigate to="/pets" replace />} />
              <Route path="/dashboard" element={<Navigate to="/pets" replace />} />
            </Route>
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </Providers>
  )
}
export default App
