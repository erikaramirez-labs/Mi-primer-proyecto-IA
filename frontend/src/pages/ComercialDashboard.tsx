import { useState } from 'react'

interface KpiData {
  icon: string
  label: string
  value: string
  trend: string
  trendDir: 'up' | 'down'
  color: string
}

interface BarData {
  label: string
  value: number
  color: string
}

const kpis: KpiData[] = [
  { icon: '💵', label: 'Ventas del Mes', value: '$1,284,500', trend: '+12.5%', trendDir: 'up', color: 'blue' },
  { icon: '👥', label: 'Nuevos Clientes', value: '347', trend: '+8.2%', trendDir: 'up', color: 'green' },
  { icon: '🎯', label: 'Tasa de Conversión', value: '24.8%', trend: '+3.1%', trendDir: 'up', color: 'purple' },
  { icon: '📦', label: 'Órdenes Activas', value: '1,892', trend: '-2.4%', trendDir: 'down', color: 'orange' },
  { icon: '⭐', label: 'Ticket Promedio', value: '$3,705', trend: '+5.7%', trendDir: 'up', color: 'cyan' },
  { icon: '🔄', label: 'Retención', value: '89.3%', trend: '+1.2%', trendDir: 'up', color: 'pink' },
]

const monthlyBars: BarData[] = [
  { label: 'Ene', value: 65, color: '#6366f1' },
  { label: 'Feb', value: 72, color: '#6366f1' },
  { label: 'Mar', value: 58, color: '#6366f1' },
  { label: 'Abr', value: 84, color: '#6366f1' },
  { label: 'May', value: 91, color: '#6366f1' },
  { label: 'Jun', value: 76, color: '#6366f1' },
  { label: 'Jul', value: 88, color: '#a855f7' },
  { label: 'Ago', value: 95, color: '#a855f7' },
  { label: 'Sep', value: 79, color: '#a855f7' },
  { label: 'Oct', value: 87, color: '#a855f7' },
  { label: 'Nov', value: 93, color: '#a855f7' },
  { label: 'Dic', value: 100, color: '#a855f7' },
]

const donutData = [
  { label: 'Producto A', value: 38, color: '#6366f1' },
  { label: 'Producto B', value: 26, color: '#a855f7' },
  { label: 'Producto C', value: 20, color: '#22c55e' },
  { label: 'Otros', value: 16, color: '#f59e0b' },
]

const pipelineStages = [
  { label: 'Prospección', value: 85, amount: '$425K', color: '#6366f1' },
  { label: 'Calificación', value: 68, amount: '$340K', color: '#a855f7' },
  { label: 'Propuesta', value: 52, amount: '$260K', color: '#ec4899' },
  { label: 'Negociación', value: 35, amount: '$175K', color: '#f59e0b' },
  { label: 'Cierre', value: 22, amount: '$110K', color: '#22c55e' },
]

const topClients = [
  { name: 'Grupo Alfa SAB', revenue: '$185,400', orders: 23, status: 'positive', statusText: 'Activo' },
  { name: 'TechMex Solutions', revenue: '$142,800', orders: 18, status: 'positive', statusText: 'Activo' },
  { name: 'Industrias Beta', revenue: '$98,200', orders: 12, status: 'neutral', statusText: 'Pendiente' },
  { name: 'Comercial Delta', revenue: '$87,500', orders: 15, status: 'positive', statusText: 'Activo' },
  { name: 'Servicios Omega', revenue: '$64,300', orders: 8, status: 'negative', statusText: 'Inactivo' },
]

export default function ComercialDashboard() {
  const [activeTab, setActiveTab] = useState<'general' | 'pipeline' | 'clientes'>('general')

  return (
    <>
      {/* Tab bar */}
      <div className="tab-bar">
        <button className={`tab-btn ${activeTab === 'general' ? 'active' : ''}`} onClick={() => setActiveTab('general')}>
          Vista General
        </button>
        <button className={`tab-btn ${activeTab === 'pipeline' ? 'active' : ''}`} onClick={() => setActiveTab('pipeline')}>
          Pipeline
        </button>
        <button className={`tab-btn ${activeTab === 'clientes' ? 'active' : ''}`} onClick={() => setActiveTab('clientes')}>
          Top Clientes
        </button>
      </div>

      {activeTab === 'general' && <GeneralView />}
      {activeTab === 'pipeline' && <PipelineView />}
      {activeTab === 'clientes' && <ClientesView />}
    </>
  )
}

function GeneralView() {
  return (
    <>
      {/* KPI Cards */}
      <div className="kpi-grid">
        {kpis.map((kpi, i) => (
          <div key={i} className={`kpi-card ${kpi.color} delay-${i + 1}`}>
            <div className="kpi-card-header">
              <div className="kpi-card-icon">{kpi.icon}</div>
              <div className={`kpi-card-trend ${kpi.trendDir}`}>
                {kpi.trendDir === 'up' ? '↑' : '↓'} {kpi.trend}
              </div>
            </div>
            <div className="kpi-card-value">{kpi.value}</div>
            <div className="kpi-card-label">{kpi.label}</div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="charts-grid">
        {/* Bar Chart */}
        <div className="chart-panel delay-3" style={{ opacity: 0, animationDelay: '0.2s' }}>
          <div className="chart-panel-header">
            <div>
              <div className="chart-panel-title">Ventas Mensuales</div>
              <div className="chart-panel-subtitle">Comparativa por mes — 2025</div>
            </div>
            <span className="chart-panel-badge">Anual</span>
          </div>
          <div className="bar-chart">
            {monthlyBars.map((bar, i) => (
              <div key={i} className="bar-chart-col">
                <div
                  className="bar-chart-bar"
                  data-value={`${bar.value}%`}
                  style={{
                    height: `${bar.value}%`,
                    background: bar.color,
                    animationDelay: `${i * 0.06}s`,
                  }}
                />
                <span className="bar-chart-label">{bar.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Donut Chart */}
        <div className="chart-panel delay-4" style={{ opacity: 0, animationDelay: '0.3s' }}>
          <div className="chart-panel-header">
            <div>
              <div className="chart-panel-title">Distribución por Producto</div>
              <div className="chart-panel-subtitle">Participación en ventas</div>
            </div>
          </div>
          <DonutChart data={donutData} />
        </div>
      </div>
    </>
  )
}

function PipelineView() {
  return (
    <>
      <div className="kpi-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        <div className="kpi-card blue delay-1">
          <div className="kpi-card-header">
            <div className="kpi-card-icon">🔮</div>
            <div className="kpi-card-trend up">↑ +18.3%</div>
          </div>
          <div className="kpi-card-value">$1.31M</div>
          <div className="kpi-card-label">Pipeline Total</div>
        </div>
        <div className="kpi-card green delay-2">
          <div className="kpi-card-header">
            <div className="kpi-card-icon">✅</div>
            <div className="kpi-card-trend up">↑ +5.2%</div>
          </div>
          <div className="kpi-card-value">22%</div>
          <div className="kpi-card-label">Win Rate</div>
        </div>
        <div className="kpi-card purple delay-3">
          <div className="kpi-card-header">
            <div className="kpi-card-icon">⏱️</div>
            <div className="kpi-card-trend down">↓ -3 días</div>
          </div>
          <div className="kpi-card-value">28 días</div>
          <div className="kpi-card-label">Ciclo Promedio</div>
        </div>
      </div>

      <div className="chart-panel animate-fade-in-up" style={{ animationDelay: '0.15s' }}>
        <div className="chart-panel-header">
          <div>
            <div className="chart-panel-title">Pipeline por Etapa</div>
            <div className="chart-panel-subtitle">Oportunidades activas en cada fase</div>
          </div>
        </div>
        {pipelineStages.map((stage, i) => (
          <div key={i} className="sparkline-row">
            <span className="sparkline-label">{stage.label}</span>
            <div className="sparkline-bar-bg">
              <div
                className="sparkline-bar-fill"
                style={{ width: `${stage.value}%`, background: stage.color }}
              />
            </div>
            <span className="sparkline-value">{stage.amount}</span>
          </div>
        ))}
      </div>
    </>
  )
}

function ClientesView() {
  return (
    <div className="chart-panel animate-fade-in-up">
      <div className="chart-panel-header">
        <div>
          <div className="chart-panel-title">Top Clientes</div>
          <div className="chart-panel-subtitle">Ranking por ingresos generados</div>
        </div>
        <span className="chart-panel-badge">Último trimestre</span>
      </div>
      <table className="data-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Cliente</th>
            <th>Ingresos</th>
            <th>Órdenes</th>
            <th>Estado</th>
          </tr>
        </thead>
        <tbody>
          {topClients.map((client, i) => (
            <tr key={i}>
              <td className="value-cell">{i + 1}</td>
              <td>{client.name}</td>
              <td className="value-cell">{client.revenue}</td>
              <td>{client.orders}</td>
              <td>
                <span className={`status-dot ${client.status}`}>
                  {client.statusText}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/* ─── Donut Chart Component ─── */
function DonutChart({ data }: { data: { label: string; value: number; color: string }[] }) {
  const total = data.reduce((sum, d) => sum + d.value, 0)
  const radius = 45
  const circumference = 2 * Math.PI * radius
  let offset = 0

  return (
    <div className="donut-chart-container">
      <svg className="donut-svg" viewBox="0 0 120 120">
        {data.map((item, i) => {
          const dashLength = (item.value / total) * circumference
          const dashOffset = circumference - offset
          offset += dashLength
          return (
            <circle
              key={i}
              cx="60"
              cy="60"
              r={radius}
              stroke={item.color}
              strokeDasharray={`${dashLength} ${circumference - dashLength}`}
              strokeDashoffset={dashOffset}
              transform="rotate(-90 60 60)"
              style={{ animation: `ringFill 1s ease forwards`, animationDelay: `${i * 0.15}s` }}
            />
          )
        })}
        <text x="60" y="56" textAnchor="middle" fill="white" fontSize="16" fontWeight="800">
          100%
        </text>
        <text x="60" y="72" textAnchor="middle" fill="#8888a0" fontSize="9">
          Total Ventas
        </text>
      </svg>
      <div className="donut-legend">
        {data.map((item, i) => (
          <div key={i} className="donut-legend-item">
            <span className="donut-legend-dot" style={{ background: item.color }} />
            <span>{item.label}</span>
            <span className="donut-legend-value">{item.value}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}
