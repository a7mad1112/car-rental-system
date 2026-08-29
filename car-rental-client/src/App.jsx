import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { useEffect, useState } from 'react'
import axios from 'axios'

function App() {
  const [health, setHealth] = useState('Checking backend...')

  useEffect(() => {
    // Smoke test for backend connection
    axios.get('https://localhost:7143/health')
      .then(res => setHealth(`Backend status: ${res.data.status}`))
      .catch(err => setHealth('Backend status: Unreachable (Make sure API is running)'))
  }, [])

  return (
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
            <Route path="/" element={
              <div className="card" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
                <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Welcome to Car Rental (Phase 1 Setup)</h2>
                <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem' }}>
                  Frontend and Backend foundational setup is complete.
                </p>
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                  <button className="btn btn-primary">Primary Button</button>
                  <button className="btn btn-outline">Outline Button</button>
                </div>
              </div>
            } />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App
