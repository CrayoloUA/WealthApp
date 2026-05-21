import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useEffect } from 'react'
import { initializeSeedData } from './utils/seedData'
import { useLocalStorage } from './hooks/useLocalStorage'

// Páginas
import { Onboarding } from './pages/Onboarding'
import { Login } from './pages/Login'
import { Dashboard } from './pages/Dashboard'
import { Transactions } from './pages/Transactions'
import { Goals } from './pages/Goals'
import { Recommendations } from './pages/Recommendations'

/**
 * Componente PrivateRoute - Protege rutas que requieren login
 */
const PrivateRoute = ({ children }) => {
  const [user] = useLocalStorage('wealthapp_user', { isLoggedIn: false })
  
  if (!user.isLoggedIn) {
    return <Navigate to="/login" replace />
  }
  
  return children
}

/**
 * Componente PublicRoute - Redirige al dashboard si ya está logueado
 */
const PublicRoute = ({ children }) => {
  const [user] = useLocalStorage('wealthapp_user', { isLoggedIn: false })
  
  if (user.isLoggedIn) {
    return <Navigate to="/" replace />
  }
  
  return children
}

/**
 * Componente OnboardingRoute - Solo muestra onboarding si es la primera vez
 */
const OnboardingRoute = ({ children }) => {
  const [user] = useLocalStorage('wealthapp_user', { onboardingComplete: false })
  
  if (user.onboardingComplete) {
    return <Navigate to="/login" replace />
  }
  
  return children
}

/**
 * Componente principal App
 */
function App() {
  // Inicializar datos semilla al cargar
  useEffect(() => {
    initializeSeedData()
  }, [])

  return (
    <Router>
      <Routes>
        {/* Onboarding - Solo primera vez */}
        <Route
          path="/onboarding"
          element={
            <OnboardingRoute>
              <Onboarding />
            </OnboardingRoute>
          }
        />

        {/* Login - Solo si no está logueado */}
        <Route
          path="/login"
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          }
        />

        {/* Rutas protegidas */}
        <Route
          path="/"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/transactions"
          element={
            <PrivateRoute>
              <Transactions />
            </PrivateRoute>
          }
        />
        <Route
          path="/goals"
          element={
            <PrivateRoute>
              <Goals />
            </PrivateRoute>
          }
        />
        <Route
          path="/recommendations"
          element={
            <PrivateRoute>
              <Recommendations />
            </PrivateRoute>
          }
        />

        {/* Redirect */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  )
}

export default App