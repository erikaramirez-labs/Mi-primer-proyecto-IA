import DashboardLayout from '../components/DashboardLayout'
import ComercialDashboard from './ComercialDashboard'

export default function ComercialPage() {
  return (
    <DashboardLayout
      title="Módulo Comercial"
      subtitle="KPIs de ventas, clientes y rendimiento"
    >
      <ComercialDashboard />
    </DashboardLayout>
  )
}
