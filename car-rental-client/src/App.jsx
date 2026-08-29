import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { useEffect, useState } from 'react'
import axios from 'axios'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './routes/ProtectedRoute'
import SignIn from './pages/SignIn'
import SignUp from './pages/SignUp'
import { useAuth } from './hooks/useAuth'

function MainContent() {
  const { user, logout } = useAuth();
  
  return (
    <div className="card" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
      <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Welcome to Car Rental (Phase 2 Auth)</h2>
      <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem' }}>
        You are logged in as {user?.email} ({user?.role})
      </p>
      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
        <button onClick={logout} className="btn btn-outline">Logout</button>
      </div>
    </div>
  );
}

function App() {
  const [health, setHealth] = useState('Checking backend...')

  useEffect(() => {
    // Smoke test for backend connection
    axios.get('https://localhost:7020/health')
      .then(res => setHealth(`Backend status: ${res.data.status}`))
      .catch(err => setHealth('Backend status: Unreachable'))
  }, [])

  return (
    <AuthProvider>
      <BrowserRouter>
        <Toaster position="top-right" />
        <div className="min-h-screen" style={{ padding: '2rem' }}>
          <header style={{ marginBottom: '2rem', textAlign: 'center' }}>
            <h1 className="text-gradient" style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Car Rental Platform</h1>
            <p className="glass" style={{ display: 'inline-block', padding: '0.5rem 1rem', borderRadius: '9999px', fontSize: '0.875rem' }}>
              {health}
            </p>
          </header>

          <main style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <Routes>
              <Route path="/signin" element={<SignIn />} />
              <Route path="/signup" element={<SignUp />} />
              <Route element={<ProtectedRoute />}>
                <Route path="/" element={<MainContent />} />
              </Route>
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App
