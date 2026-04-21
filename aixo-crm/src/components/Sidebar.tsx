import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  MessageSquare,
  Calendar,
  Wifi,
  Bot,
} from 'lucide-react'

type Item = {
  to: string
  label: string
  icon: React.ComponentType<{ size?: number; strokeWidth?: number }>
  badge?: number
}

const items: Item[] = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/crm', label: 'CRM', icon: MessageSquare },
  { to: '/agendamentos', label: 'Agendamentos', icon: Calendar },
  { to: '/conexoes', label: 'Conexões', icon: Wifi },
  { to: '/agente-ia', label: 'Agente IA', icon: Bot, badge: 1 },
]

export default function Sidebar() {
  return (
    <aside
      className="fixed left-0 top-0 z-30 flex h-screen w-[220px] flex-col border-r"
      style={{ background: '#0A0A0F', borderColor: 'var(--border-subtle)' }}
    >
      {/* Brand */}
      <div className="flex items-center gap-3 px-5 pt-5 pb-4">
        <div
          className="flex h-10 w-10 items-center justify-center"
          style={{ filter: 'drop-shadow(0 0 14px rgba(96,165,250,0.35))' }}
        >
          <img src="/logo.png" alt="AIXO" className="h-10 w-10 object-contain" />
        </div>
        <div>
          <div className="text-[15px] font-bold tracking-tight text-white">AIXO</div>
          <div className="text-[10.5px] text-text-muted">Agente de Atendimento</div>
        </div>
      </div>

      <div className="mx-5 my-2 h-px" style={{ background: 'var(--border-subtle)' }} />

      {/* Nav */}
      <nav className="flex-1 px-3 py-2">
        <div className="section-label px-3 pt-1 pb-2">Principal</div>
        <ul className="flex flex-col gap-1">
          {items.map((it) => {
            const Icon = it.icon
            return (
              <li key={it.to}>
                <NavLink
                  to={it.to}
                  className={({ isActive }) =>
                    [
                      'group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] font-medium transition-all duration-150',
                      isActive
                        ? 'text-blue-mid'
                        : 'text-[#64748B] hover:text-text-secondary hover:bg-[rgba(59,130,246,0.06)]',
                    ].join(' ')
                  }
                  style={({ isActive }) =>
                    isActive
                      ? {
                          background: '#1E3A5F',
                          boxShadow: '-3px 0 12px rgba(59,130,246,0.25), inset 2px 0 0 0 #3B82F6',
                        }
                      : undefined
                  }
                >
                  <Icon size={18} strokeWidth={1.6} />
                  <span className="flex-1">{it.label}</span>
                  {it.badge !== undefined && (
                    <span
                      className="flex h-[18px] min-w-[18px] items-center justify-center rounded-full px-1.5 text-[10px] font-bold text-white"
                      style={{
                        background: '#2563EB',
                        boxShadow: '0 0 10px rgba(59,130,246,0.6)',
                      }}
                    >
                      {it.badge}
                    </span>
                  )}
                </NavLink>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Footer */}
      <div className="mx-3 mb-4 rounded-xl border p-3" style={{ background: '#111116', borderColor: 'var(--border-subtle)' }}>
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-primary/25 text-[12px] font-bold text-blue-light">
            AD
          </div>
          <div className="min-w-0 flex-1">
            <div className="truncate text-[12.5px] font-semibold text-white">Administrador</div>
            <div className="truncate text-[10.5px] text-text-muted">admin@aixo.ai</div>
          </div>
        </div>
        <div className="mt-2.5 flex items-center gap-2 text-[10.5px] text-success-text">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-2 w-2 animate-pulse-dot rounded-full bg-success-text opacity-80" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-success-text" />
          </span>
          Agente IA ativo
        </div>
      </div>
    </aside>
  )
}
