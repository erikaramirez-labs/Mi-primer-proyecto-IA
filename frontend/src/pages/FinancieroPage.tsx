import DashboardLayout from '../components/DashboardLayout'
import FinancieroDashboard from './FinancieroDashboard'

export default function FinancieroPage() {
  return (
    <DashboardLayout
      title="Módulo Financiero"
      subtitle="KPIs de ingresos, gastos y rentabilidad"
    >
      <FinancieroDashboard />
    </DashboardLayout>
  )
}
