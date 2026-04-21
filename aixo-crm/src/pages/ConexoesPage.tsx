import { useMemo, useState } from 'react'
import {
  Wifi, MessageCircle, Plus, Trash2, RefreshCw, Info,
} from 'lucide-react'

function InstagramIcon({ size = 18, strokeWidth = 1.6, style }: { size?: number; strokeWidth?: number; style?: React.CSSProperties }) {
  return (
    <svg
      width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round"
      style={style} aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  )
}
import PageHeader from '../components/PageHeader'
import Card from '../components/Card'
import StatusBadge from '../components/StatusBadge'
import { connections } from '../data/mock'
import type { Connection } from '../data/mock'

export default function ConexoesPage() {
  const [filter, setFilter] = useState<'all' | 'WA' | 'IG'>('all')

  const list = useMemo(
    () => (filter === 'all' ? connections : connections.filter((c) => c.type === filter)),
    [filter],
  )

  const wa = list.filter((c) => c.type === 'WA')
  const ig = list.filter((c) => c.type === 'IG')

  const connected = connections.filter((c) => c.status === 'conectado').length
  const waTotal = connections.filter((c) => c.type === 'WA').length
  const waActive = connections.filter((c) => c.type === 'WA' && c.status === 'conectado').length
  const igTotal = connections.filter((c) => c.type === 'IG').length
  const igActive = connections.filter((c) => c.type === 'IG' && c.status === 'conectado').length

  return (
    <div className="flex flex-col">
      <PageHeader
        icon={<Wifi size={18} strokeWidth={1.6} />}
        title="Conexões"
        subtitle={`${connected} de ${connections.length} conectadas · WhatsApp ${waActive}/${waTotal} ativas · Instagram ${igActive}/${igTotal} ativas`}
      />

      <div className="px-6 py-6">
        <div className="mb-5 flex gap-2">
          {([
            { k: 'all', l: `Todas ${connections.length}` },
            { k: 'WA', l: `WhatsApp ${waTotal}` },
            { k: 'IG', l: `Instagram ${igTotal}` },
          ] as const).map((f) => {
            const active = filter === f.k
            return (
              <button
                key={f.k}
                onClick={() => setFilter(f.k as typeof filter)}
                className={`rounded-lg px-3 py-1.5 text-[12px] transition-all duration-150 ${
                  active ? 'text-white' : 'text-text-muted hover:text-text-secondary'
                }`}
                style={
                  active
                    ? { background: '#2563EB', boxShadow: '0 0 12px rgba(59,130,246,0.35)' }
                    : { background: '#18181F', border: '1px solid rgba(255,255,255,0.04)' }
                }
              >
                {f.l}
              </button>
            )
          })}
        </div>

        {(filter === 'all' || filter === 'WA') && (
          <Section
            icon={<MessageCircle size={18} strokeWidth={1.6} style={{ color: '#4ADE80' }} />}
            title={`WhatsApp (${waActive} conectados)`}
            items={wa}
            addLabel="Adicionar WhatsApp"
          />
        )}

        {(filter === 'all' || filter === 'IG') && (
          <Section
            icon={<InstagramIcon size={18} strokeWidth={1.6} style={{ color: '#F472B6' }} />}
            title={`Instagram (${igActive} conectado${igActive === 1 ? '' : 's'})`}
            items={ig}
            addLabel="Adicionar Instagram"
          />
        )}

        <Card padding={20} className="mt-6">
          <div className="mb-3 flex items-center gap-2 text-[13px] font-semibold text-text-primary">
            <Info size={16} strokeWidth={1.6} className="text-blue-light" />
            Como funciona a integração
          </div>
          <div className="grid gap-4 text-[12px] text-text-secondary md:grid-cols-2">
            <p>
              <strong className="text-text-primary">WhatsApp:</strong> integração via QR Code, sem necessidade de Cloud API. A conexão permanece ativa enquanto o celular estiver online. Em caso de queda, basta reconectar.
            </p>
            <p>
              <strong className="text-text-primary">Instagram:</strong> conectamos através do Meta Business. É necessário autorizar a conta e vincular o perfil comercial ao Facebook para receber mensagens diretas no AIXO.
            </p>
          </div>
        </Card>
      </div>
    </div>
  )
}

function Section({
  icon, title, items, addLabel,
}: {
  icon: React.ReactNode
  title: string
  items: Connection[]
  addLabel: string
}) {
  return (
    <div className="mb-6">
      <div className="mb-3 flex items-center gap-2">
        {icon}
        <span className="text-[13px] font-semibold text-text-primary">{title}</span>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 stagger">
        {items.map((c) => <ConnCard key={c.id} c={c} />)}
        <AddCard label={addLabel} />
      </div>
    </div>
  )
}

function ConnCard({ c }: { c: Connection }) {
  return (
    <Card padding={18} interactive>
      <div className="mb-3 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="truncate text-[14px] font-semibold text-text-primary">{c.name}</div>
          <div className="mt-0.5 truncate text-[12px] text-text-muted">{c.phone ?? c.handle}</div>
        </div>
        <StatusBadge variant={c.status}>
          {c.status === 'conectado' ? 'Conectado' : c.status === 'desconectado' ? 'Desconectado' : 'Aguardando QR'}
        </StatusBadge>
      </div>

      <div className="mb-4 grid grid-cols-2 gap-2 rounded-lg p-2.5"
        style={{ background: '#18181F', border: '1px solid var(--border-subtle)' }}>
        <div>
          <div className="text-[10px] uppercase tracking-wider text-text-muted">Última atividade</div>
          <div className="mt-0.5 text-[12px] text-text-secondary">{c.lastActivity}</div>
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-wider text-text-muted">Mensagens hoje</div>
          <div className="mt-0.5 text-[12px] text-text-primary tabular-nums">{c.messagesToday}</div>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {c.status === 'conectado' ? (
          <button className="btn-danger flex-1">
            Desconectar
          </button>
        ) : c.needsAuth ? (
          <button className="btn-primary flex-1" style={{ background: '#B45309' }}>
            Autorizar no Meta
          </button>
        ) : (
          <button className="btn-primary flex-1">
            <RefreshCw size={12} strokeWidth={1.8} /> Reconectar
          </button>
        )}
        <button
          className="flex h-[34px] w-[34px] items-center justify-center rounded-lg border text-text-muted transition-colors hover:border-error-text/40 hover:text-error-text"
          style={{ borderColor: 'var(--border-subtle)', background: '#111116' }}
          aria-label="Remover"
        >
          <Trash2 size={14} strokeWidth={1.6} />
        </button>
      </div>
    </Card>
  )
}

function AddCard({ label }: { label: string }) {
  return (
    <button
      className="flex min-h-[170px] flex-col items-center justify-center gap-2 rounded-xl border border-dashed text-center transition-all duration-200 hover:-translate-y-[1px]"
      style={{ borderColor: 'rgba(59,130,246,0.35)', background: 'rgba(59,130,246,0.03)' }}
    >
      <div
        className="flex h-10 w-10 items-center justify-center rounded-full"
        style={{ background: 'rgba(59,130,246,0.15)', color: '#60A5FA' }}
      >
        <Plus size={18} strokeWidth={1.8} />
      </div>
      <span className="text-[13px] font-semibold text-blue-light">{label}</span>
      <span className="text-[11px] text-text-muted">Escaneie o QR Code em menos de 30s</span>
    </button>
  )
}
