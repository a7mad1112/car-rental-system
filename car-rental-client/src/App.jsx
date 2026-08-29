import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './routes/ProtectedRoute'
import Sidebar from './components/Sidebar'
import SignIn from './pages/SignIn'
import SignUp from './pages/SignUp'
import MainPage from './pages/MainPage'
import ProfileSettings from './pages/ProfileSettings'
import MyBookings from './pages/MyBookings'
import AdminDashboard from './pages/AdminDashboard'

const AppLayout = () => {
  return (
    <div style={{ display: 'flex', minHeight: 'calc(100vh - 80px)', gap: '2rem' }}>
      <Sidebar />
      <div style={{ flex: 1, padding: '1rem 0' }}>
        <Outlet />
      </div>
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Toaster position="top-right" />
        <div className="min-h-screen" style={{ padding: '2rem', maxWidth: '1400px', margin: '0 auto' }}>
          <header style={{ marginBottom: '2rem' }}>
            <h1 className="text-gradient" style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Car Rental Platform</h1>
          </header>

          <main>
            <Routes>
              <Route path="/signin" element={<SignIn />} />
              <Route path="/signup" element={<SignUp />} />
              <Route element={<ProtectedRoute />}>
                <Route element={<AppLayout />}>
                  <Route path="/" element={<MainPage />} />
                  <Route path="/profile" element={<ProfileSettings />} />
                  <Route path="/bookings" element={<MyBookings />} />
                  <Route path="/admin" element={<AdminDashboard />} />
                </Route>
              </Route>
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App
