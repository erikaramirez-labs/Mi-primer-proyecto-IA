import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

export default function Home() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  return (
    <div className="module-selector">
      <div className="module-selector-inner">
        {/* Greeting */}
        <div className="module-selector-greeting">
          <img
            src={user?.picture}
            alt="avatar"
            className="module-selector-avatar"
          />
          <h1>¡Hola, {user?.name?.split(' ')[0]}! 👋</h1>
          <p>Selecciona un módulo para ver tus KPIs</p>
        </div>

        {/* Module Cards */}
        <div className="module-cards">
          <div
            className="module-card comercial"
            onClick={() => navigate('/dashboard/comercial')}
          >
            <div className="module-card-icon">📊</div>
            <h3>Comercial</h3>
            <p>
              Ventas, clientes, conversiones, pipeline y métricas de rendimiento comercial
            </p>
            <div className="module-card-arrow">→</div>
          </div>

          <div
            className="module-card financiero"
            onClick={() => navigate('/dashboard/financiero')}
          >
            <div className="module-card-icon">💰</div>
            <h3>Financiero</h3>
            <p>
              Ingresos, gastos, márgenes, flujo de caja y rentabilidad del negocio
            </p>
            <div className="module-card-arrow">→</div>
          </div>
        </div>

        {/* Logout */}
        <div className="module-selector-logout">
          <button onClick={logout}>Cerrar sesión</button>
        </div>
      </div>
    </div>
  )
}
