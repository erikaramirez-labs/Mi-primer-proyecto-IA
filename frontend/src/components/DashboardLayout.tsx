import { useAuth } from '../context/AuthContext'
import { useNavigate, useLocation } from 'react-router-dom'
import { useState } from 'react'

interface DashboardLayoutProps {
  children: React.ReactNode
  title: string
  subtitle: string
}

export default function DashboardLayout({ children, title, subtitle }: DashboardLayoutProps) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const isActive = (path: string) => location.pathname === path

  return (
    <div className="dashboard-layout">
      {/* Mobile overlay */}
      <div
        className={`sidebar-overlay ${sidebarOpen ? 'visible' : ''}`}
        onClick={() => setSidebarOpen(false)}
      />

      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-brand">
          <div className="sidebar-brand-icon">🤖</div>
          <div>
            <h2>MI Proyecto IA</h2>
            <span>Dashboard v1.0</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          <div className="sidebar-section-label">Principal</div>

          <button
            className={`sidebar-link ${isActive('/home') ? 'active' : ''}`}
            onClick={() => { navigate('/home'); setSidebarOpen(false) }}
          >
            <span className="sidebar-link-icon">🏠</span>
            Inicio
          </button>

          <div className="sidebar-section-label">Módulos</div>

          <button
            className={`sidebar-link ${isActive('/dashboard/comercial') ? 'active' : ''}`}
            onClick={() => { navigate('/dashboard/comercial'); setSidebarOpen(false) }}
          >
            <span className="sidebar-link-icon">📊</span>
            Comercial
            <span className="sidebar-badge">12</span>
          </button>

          <button
            className={`sidebar-link ${isActive('/dashboard/financiero') ? 'active' : ''}`}
            onClick={() => { navigate('/dashboard/financiero'); setSidebarOpen(false) }}
          >
            <span className="sidebar-link-icon">💰</span>
            Financiero
            <span className="sidebar-badge">8</span>
          </button>
        </nav>

        {/* User */}
        <div className="sidebar-user">
          <img
            src={user?.picture}
            alt="avatar"
            className="sidebar-user-avatar"
          />
          <div className="sidebar-user-info">
            <div className="sidebar-user-name">{user?.name}</div>
            <div className="sidebar-user-email">{user?.email}</div>
          </div>
          <button className="sidebar-logout-btn" onClick={logout} title="Cerrar sesión">
            ⏻
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="main-content">
        <header className="dashboard-header">
          <div className="header-left">
            <button className="mobile-menu-btn" onClick={() => setSidebarOpen(true)}>
              ☰
            </button>
            <div>
              <div className="header-title">{title}</div>
              <div className="header-subtitle">{subtitle}</div>
            </div>
          </div>
          <div className="header-right">
            <div className="header-pill">
              <span className="header-pill-dot" />
              En vivo
            </div>
            <div className="header-pill">
              📅 {new Date().toLocaleDateString('es-MX', { month: 'short', year: 'numeric' })}
            </div>
          </div>
        </header>

        <div className="page-content">
          {children}
        </div>
      </div>
    </div>
  )
}
