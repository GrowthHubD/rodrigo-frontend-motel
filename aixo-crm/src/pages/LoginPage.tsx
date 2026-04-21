import { useNavigate } from 'react-router-dom'
import { Shield, Headset, ArrowRight } from 'lucide-react'

export default function LoginPage() {
  const nav = useNavigate()
  const go = () => nav('/dashboard')

  return (
    <div
      className="relative flex min-h-screen items-center justify-center px-6 py-10"
      style={{
        background:
          'radial-gradient(circle at 50% 30%, rgba(37,99,235,0.18) 0%, rgba(9,9,11,1) 55%)',
      }}
    >
      {/* subtle grid overlay */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(rgba(59,130,246,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.05) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(ellipse at 50% 40%, rgba(0,0,0,0.6) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 w-full max-w-[760px]">
        <div className="mb-10 flex flex-col items-center text-center stagger">
          <div
            className="mb-5 flex h-24 w-24 items-center justify-center"
            style={{ filter: 'drop-shadow(0 0 30px rgba(96,165,250,0.45))' }}
          >
            <img src="/logo.png" alt="AIXO" className="h-24 w-24 object-contain" />
          </div>
          <h1 className="text-[30px] font-bold tracking-tight text-white">AIXO</h1>
          <p className="mt-1 text-[13px] text-text-secondary">
            Agente de Atendimento Inteligente
          </p>
          <div
            className="mt-4 inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[12px] text-success-text"
            style={{ borderColor: 'rgba(74,222,128,0.25)', background: 'rgba(20,83,45,0.35)' }}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-2 w-2 animate-pulse-dot rounded-full bg-success-text opacity-80" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-success-text" />
            </span>
            Sistema online
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 stagger">
          <RoleCard
            onClick={go}
            icon={<Shield size={22} strokeWidth={1.6} />}
            title="Entrar como Administrador"
            desc="Acesso completo ao sistema e configurações"
          />
          <RoleCard
            onClick={go}
            icon={<Headset size={22} strokeWidth={1.6} />}
            title="Entrar como Atendente"
            desc="Acesso às filas e atendimentos do seu perfil"
          />
        </div>

        <p className="mt-10 text-center text-[11px] text-text-muted">
          AIXO v2.0 · © 2026 AIXO
        </p>
      </div>
    </div>
  )
}

function RoleCard({
  icon,
  title,
  desc,
  onClick,
}: {
  icon: React.ReactNode
  title: string
  desc: string
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className="group relative flex flex-col gap-4 overflow-hidden rounded-2xl border p-6 text-left transition-all duration-200 hover:-translate-y-[2px]"
      style={{
        background: 'linear-gradient(180deg, rgba(17,17,22,0.9) 0%, rgba(17,17,22,0.6) 100%)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-12 left-1/2 h-24 w-[70%] -translate-x-1/2 rounded-full opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: 'rgba(59,130,246,0.4)' }}
      />
      <div className="flex items-center gap-4">
        <div
          className="flex h-12 w-12 items-center justify-center rounded-xl"
          style={{ background: 'rgba(59,130,246,0.12)', color: '#60A5FA' }}
        >
          {icon}
        </div>
        <div className="flex-1">
          <div className="text-[15px] font-semibold text-white">{title}</div>
          <div className="mt-0.5 text-[12px] text-text-secondary">{desc}</div>
        </div>
        <ArrowRight
          size={18}
          strokeWidth={1.6}
          className="text-text-muted transition-transform duration-200 group-hover:translate-x-1 group-hover:text-blue-light"
        />
      </div>
      <div
        className="mt-auto h-1 w-full rounded-full opacity-30 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: 'linear-gradient(90deg, transparent 0%, rgba(59,130,246,0.6) 50%, transparent 100%)',
        }}
      />
    </button>
  )
}
