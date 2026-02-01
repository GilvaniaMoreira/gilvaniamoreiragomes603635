import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

import { Suspense, lazy } from 'react'
import { LoginPage } from '@/modules/auth/pages/LoginPage'
import { ProtectedRoute } from '@/modules/auth/components/ProtectedRoute'
import { MainLayout } from '@/shared/layouts/MainLayout'
import { LoadingSpinner } from '@/shared/components/LoadingSpinner'
import './App.css'

// Lazy Load Modules
const PetsModule = lazy(() => import('@/modules/pets'))
const TutorsModule = lazy(() => import('@/modules/tutors'))
const HealthModule = lazy(() => import('@/modules/health'))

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

              <Route path="/pets/*" element={
                <Suspense fallback={<LoadingSpinner />}>
                  <PetsModule />
                </Suspense>
              } />

              <Route path="/tutors/*" element={
                <Suspense fallback={<LoadingSpinner />}>
                  <TutorsModule />
                </Suspense>
              } />

              <Route path="/health/*" element={
                <Suspense fallback={<LoadingSpinner />}>
                  <HealthModule />
                </Suspense>
              } />
            </Route>
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </Providers>
  )
}
export default App
