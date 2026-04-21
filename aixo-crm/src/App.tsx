import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import AppShell from './components/AppShell'
import LoginPage from './pages/LoginPage'
import DashboardPage from './pages/DashboardPage'
import CRMQueuesPage from './pages/CRMQueuesPage'
import AgendamentosPage from './pages/AgendamentosPage'
import ConexoesPage from './pages/ConexoesPage'
import AgenteIAPage from './pages/AgenteIAPage'

export default function App() {
  const location = useLocation()
  const isLogin = location.pathname === '/login' || location.pathname === '/'

  if (isLogin) {
    return (
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<LoginPage />} />
      </Routes>
    )
  }

  return (
    <AppShell>
      <Routes>
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/crm" element={<CRMQueuesPage />} />
        <Route path="/agendamentos" element={<AgendamentosPage />} />
        <Route path="/conexoes" element={<ConexoesPage />} />
        <Route path="/agente-ia" element={<AgenteIAPage />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </AppShell>
  )
}
