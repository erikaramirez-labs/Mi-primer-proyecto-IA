import { useState } from 'react'

interface KpiData {
  icon: string
  label: string
  value: string
  trend: string
  trendDir: 'up' | 'down'
  color: string
}

const kpis: KpiData[] = [
  { icon: '💰', label: 'Ingresos Totales', value: '$2,847,300', trend: '+15.3%', trendDir: 'up', color: 'green' },
  { icon: '📉', label: 'Gastos Operativos', value: '$1,123,400', trend: '-4.7%', trendDir: 'down', color: 'red' },
  { icon: '📈', label: 'Margen Bruto', value: '60.5%', trend: '+2.8%', trendDir: 'up', color: 'blue' },
  { icon: '🏦', label: 'Flujo de Caja', value: '$892,100', trend: '+9.6%', trendDir: 'up', color: 'cyan' },
  { icon: '📊', label: 'EBITDA', value: '$1,723,900', trend: '+11.2%', trendDir: 'up', color: 'purple' },
  { icon: '⚡', label: 'ROI', value: '34.2%', trend: '+6.1%', trendDir: 'up', color: 'orange' },
]

const monthlyRevenue = [
  { label: 'Ene', ingreso: 72, gasto: 45 },
  { label: 'Feb', ingreso: 68, gasto: 42 },
  { label: 'Mar', ingreso: 80, gasto: 48 },
  { label: 'Abr', ingreso: 85, gasto: 44 },
  { label: 'May', ingreso: 78, gasto: 50 },
  { label: 'Jun', ingreso: 92, gasto: 46 },
  { label: 'Jul', ingreso: 88, gasto: 49 },
  { label: 'Ago', ingreso: 95, gasto: 52 },
  { label: 'Sep', ingreso: 82, gasto: 47 },
  { label: 'Oct', ingreso: 90, gasto: 44 },
  { label: 'Nov', ingreso: 96, gasto: 51 },
  { label: 'Dic', ingreso: 100, gasto: 48 },
]

const expenseBreakdown = [
  { label: 'Nómina', value: 42, color: '#6366f1' },
  { label: 'Infraestructura', value: 22, color: '#a855f7' },
  { label: 'Marketing', value: 18, color: '#22c55e' },
  { label: 'Operaciones', value: 12, color: '#f59e0b' },
  { label: 'Otros', value: 6, color: '#ef4444' },
]

const budgetItems = [
  { label: 'Marketing', presupuesto: '$120,000', ejecutado: '$98,400', pct: 82, color: '#6366f1' },
  { label: 'Tecnología', presupuesto: '$95,000', ejecutado: '$87,200', pct: 92, color: '#a855f7' },
  { label: 'Nómina', presupuesto: '$480,000', ejecutado: '$465,000', pct: 97, color: '#ef4444' },
  { label: 'Infraestructura', presupuesto: '$200,000', ejecutado: '$142,600', pct: 71, color: '#22c55e' },
  { label: 'Capacitación', presupuesto: '$45,000', ejecutado: '$28,700', pct: 64, color: '#f59e0b' },
]

const transactions = [
  { date: '03 Abr 2025', concept: 'Pago Cliente — Grupo Alfa', amount: '+$185,400', type: 'positive' },
  { date: '02 Abr 2025', concept: 'Nómina quincenal', amount: '-$234,500', type: 'negative' },
  { date: '01 Abr 2025', concept: 'Pago Cliente — TechMex', amount: '+$142,800', type: 'positive' },
  { date: '30 Mar 2025', concept: 'Licencias software', amount: '-$18,900', type: 'negative' },
  { date: '28 Mar 2025', concept: 'Pago Cliente — Industrias Beta', amount: '+$98,200', type: 'positive' },
]

export default function FinancieroDashboard() {
  const [activeTab, setActiveTab] = useState<'general' | 'presupuesto' | 'movimientos'>('general')

  return (
    <>
      <div className="tab-bar">
        <button className={`tab-btn ${activeTab === 'general' ? 'active' : ''}`} onClick={() => setActiveTab('general')}>
          Vista General
        </button>
        <button className={`tab-btn ${activeTab === 'presupuesto' ? 'active' : ''}`} onClick={() => setActiveTab('presupuesto')}>
          Presupuesto
        </button>
        <button className={`tab-btn ${activeTab === 'movimientos' ? 'active' : ''}`} onClick={() => setActiveTab('movimientos')}>
          Movimientos
        </button>
      </div>

      {activeTab === 'general' && <GeneralView />}
      {activeTab === 'presupuesto' && <PresupuestoView />}
      {activeTab === 'movimientos' && <MovimientosView />}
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

      <div className="charts-grid">
        {/* Revenue vs Expenses Bar Chart */}
        <div className="chart-panel delay-3" style={{ opacity: 0, animationDelay: '0.2s' }}>
          <div className="chart-panel-header">
            <div>
              <div className="chart-panel-title">Ingresos vs Gastos</div>
              <div className="chart-panel-subtitle">Comparativa mensual — 2025</div>
            </div>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px', color: '#8888a0' }}>
                <span style={{ width: 8, height: 8, borderRadius: 2, background: '#22c55e', display: 'inline-block' }} />
                Ingresos
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px', color: '#8888a0' }}>
                <span style={{ width: 8, height: 8, borderRadius: 2, background: '#ef4444', display: 'inline-block' }} />
                Gastos
              </span>
            </div>
          </div>
          <div className="bar-chart">
            {monthlyRevenue.map((item, i) => (
              <div key={i} className="bar-chart-col" style={{ position: 'relative' }}>
                <div style={{ display: 'flex', gap: '3px', alignItems: 'flex-end', height: '100%', width: '100%' }}>
                  <div
                    className="bar-chart-bar"
                    data-value={`${item.ingreso}%`}
                    style={{
                      height: `${item.ingreso}%`,
                      background: '#22c55e',
                      animationDelay: `${i * 0.06}s`,
                      maxWidth: '18px',
                      flex: 1,
                    }}
                  />
                  <div
                    className="bar-chart-bar"
                    data-value={`${item.gasto}%`}
                    style={{
                      height: `${item.gasto}%`,
                      background: '#ef4444',
                      animationDelay: `${i * 0.06 + 0.03}s`,
                      maxWidth: '18px',
                      flex: 1,
                    }}
                  />
                </div>
                <span className="bar-chart-label">{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Expense Breakdown Donut */}
        <div className="chart-panel delay-4" style={{ opacity: 0, animationDelay: '0.3s' }}>
          <div className="chart-panel-header">
            <div>
              <div className="chart-panel-title">Desglose de Gastos</div>
              <div className="chart-panel-subtitle">Distribución porcentual</div>
            </div>
          </div>
          <DonutChart data={expenseBreakdown} centerLabel="Gastos" />
        </div>
      </div>
    </>
  )
}

function PresupuestoView() {
  return (
    <>
      <div className="kpi-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        <div className="kpi-card green delay-1">
          <div className="kpi-card-header">
            <div className="kpi-card-icon">📋</div>
            <div className="kpi-card-trend up">↑ Saludable</div>
          </div>
          <div className="kpi-card-value">$940K</div>
          <div className="kpi-card-label">Presupuesto Total</div>
        </div>
        <div className="kpi-card blue delay-2">
          <div className="kpi-card-header">
            <div className="kpi-card-icon">✅</div>
          </div>
          <div className="kpi-card-value">$821.9K</div>
          <div className="kpi-card-label">Ejecutado</div>
        </div>
        <div className="kpi-card orange delay-3">
          <div className="kpi-card-header">
            <div className="kpi-card-icon">⏳</div>
          </div>
          <div className="kpi-card-value">87.4%</div>
          <div className="kpi-card-label">% Ejecución</div>
        </div>
      </div>

      <div className="chart-panel animate-fade-in-up" style={{ animationDelay: '0.15s' }}>
        <div className="chart-panel-header">
          <div>
            <div className="chart-panel-title">Ejecución Presupuestal</div>
            <div className="chart-panel-subtitle">Presupuesto vs ejecutado por área</div>
          </div>
        </div>
        {budgetItems.map((item, i) => (
          <div key={i} className="sparkline-row">
            <span className="sparkline-label">{item.label}</span>
            <div className="sparkline-bar-bg">
              <div
                className="sparkline-bar-fill"
                style={{ width: `${item.pct}%`, background: item.color }}
              />
            </div>
            <span className="sparkline-value">{item.pct}%</span>
          </div>
        ))}
      </div>

      <div className="chart-panel animate-fade-in-up" style={{ marginTop: '20px', animationDelay: '0.25s' }}>
        <div className="chart-panel-header">
          <div>
            <div className="chart-panel-title">Detalle Presupuestario</div>
            <div className="chart-panel-subtitle">Cifras por departamento</div>
          </div>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Departamento</th>
              <th>Presupuesto</th>
              <th>Ejecutado</th>
              <th>% Ejecución</th>
            </tr>
          </thead>
          <tbody>
            {budgetItems.map((item, i) => (
              <tr key={i}>
                <td>{item.label}</td>
                <td className="value-cell">{item.presupuesto}</td>
                <td>{item.ejecutado}</td>
                <td>
                  <span className={`status-dot ${item.pct > 90 ? 'negative' : item.pct > 75 ? 'neutral' : 'positive'}`}>
                    {item.pct}%
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}

function MovimientosView() {
  return (
    <>
      <div className="kpi-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        <div className="kpi-card green delay-1">
          <div className="kpi-card-header">
            <div className="kpi-card-icon">📥</div>
          </div>
          <div className="kpi-card-value">$426,400</div>
          <div className="kpi-card-label">Entradas (Semana)</div>
        </div>
        <div className="kpi-card red delay-2">
          <div className="kpi-card-header">
            <div className="kpi-card-icon">📤</div>
          </div>
          <div className="kpi-card-value">$253,400</div>
          <div className="kpi-card-label">Salidas (Semana)</div>
        </div>
        <div className="kpi-card blue delay-3">
          <div className="kpi-card-header">
            <div className="kpi-card-icon">💎</div>
            <div className="kpi-card-trend up">↑ Positivo</div>
          </div>
          <div className="kpi-card-value">$173,000</div>
          <div className="kpi-card-label">Flujo Neto</div>
        </div>
      </div>

      <div className="chart-panel animate-fade-in-up" style={{ animationDelay: '0.15s' }}>
        <div className="chart-panel-header">
          <div>
            <div className="chart-panel-title">Últimos Movimientos</div>
            <div className="chart-panel-subtitle">Historial de transacciones recientes</div>
          </div>
          <span className="chart-panel-badge">Última semana</span>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Fecha</th>
              <th>Concepto</th>
              <th>Monto</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((tx, i) => (
              <tr key={i}>
                <td style={{ whiteSpace: 'nowrap' }}>{tx.date}</td>
                <td>{tx.concept}</td>
                <td>
                  <span className={`status-dot ${tx.type}`}>
                    {tx.amount}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}

/* ─── Donut Chart Component ─── */
function DonutChart({ data, centerLabel }: { data: { label: string; value: number; color: string }[]; centerLabel?: string }) {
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
          {centerLabel || 'Total'}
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
