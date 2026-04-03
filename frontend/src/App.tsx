import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import Login from './pages/Login'
import Home from './pages/Home'
import ComercialPage from './pages/ComercialPage'
import FinancieroPage from './pages/FinancieroPage'

export default function App() {
  const { user } = useAuth()

  return (
    <Routes>
      <Route path="/" element={user ? <Navigate to="/home" /> : <Login />} />
      <Route path="/home" element={user ? <Home /> : <Navigate to="/" />} />
      <Route path="/dashboard/comercial" element={user ? <ComercialPage /> : <Navigate to="/" />} />
      <Route path="/dashboard/financiero" element={user ? <FinancieroPage /> : <Navigate to="/" />} />
    </Routes>
  )
}
