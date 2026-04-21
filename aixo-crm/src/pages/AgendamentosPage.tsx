import { useMemo, useState } from 'react'
import {
  Calendar as CalendarIcon, Clock, Send, Check, X, Plus, Search,
  Bot, UserRound, CircleCheckBig,
} from 'lucide-react'
import PageHeader from '../components/PageHeader'
import Card from '../components/Card'
import { scheduled } from '../data/mock'
import type { ScheduledMsg } from '../data/mock'

type Status = 'todos' | 'pendente' | 'enviado' | 'cancelado'
type Sender = 'todos' | 'ia' | 'atendente'

export default function AgendamentosPage() {
  const [q, setQ] = useState('')
  const [status, setStatus] = useState<Status>('todos')
  const [sender, setSender] = useState<Sender>('todos')

  const list = useMemo(() => {
    return scheduled.filter((s) => {
      const mQ = !q || s.name.toLowerCase().includes(q.toLowerCase()) || s.message.toLowerCase().includes(q.toLowerCase())
      const mS = status === 'todos' || s.status === status
      const mSender =
        sender === 'todos' ||
        (sender === 'ia' && s.sender === 'IA') ||
        (sender === 'atendente' && s.sender !== 'IA')
      return mQ && mS && mSender
    })
  }, [q, status, sender])

  const pendentes = scheduled.filter((s) => s.status === 'pendente').length
  const enviados = scheduled.filter((s) => s.status === 'enviado').length

  return (
    <div className="flex flex-col">
      <PageHeader
        icon={<CalendarIcon size={18} strokeWidth={1.6} />}
        title="Mensagens Agendadas"
        subtitle="Retornos e follow-ups programados"
        right={
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[11px]"
              style={{ background: '#451A03', color: '#FBBF24' }}>
              <Clock size={12} strokeWidth={1.6} /> {pendentes} pendentes
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[11px]"
              style={{ background: '#14532D', color: '#4ADE80' }}>
              <CircleCheckBig size={12} strokeWidth={1.6} /> {enviados} enviados
            </span>
            <button className="btn-primary">
              <Plus size={14} strokeWidth={1.8} /> Novo Agendamento
            </button>
          </div>
        }
      />

      <div className="px-6 py-6">
        <Card padding={14} className="mb-5">
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[260px]">
              <Search size={14} strokeWidth={1.6} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Buscar cliente ou mensagem..."
                className="w-full rounded-lg py-2 pl-9 pr-3 text-[12.5px]"
              />
            </div>
            <div className="flex gap-1.5">
              {([
                { k: 'todos', l: 'Todos' },
                { k: 'pendente', l: 'Pendentes' },
                { k: 'enviado', l: 'Enviados' },
                { k: 'cancelado', l: 'Cancelados' },
              ] as { k: Status; l: string }[]).map((f) => (
                <Pill key={f.k} active={status === f.k} onClick={() => setStatus(f.k)}>{f.l}</Pill>
              ))}
            </div>
            <div className="ml-auto flex gap-1.5">
              {([
                { k: 'todos', l: 'Todos' },
                { k: 'ia', l: 'IA' },
                { k: 'atendente', l: 'Atendente' },
              ] as { k: Sender; l: string }[]).map((f) => (
                <Pill key={f.k} small active={sender === f.k} onClick={() => setSender(f.k)}>{f.l}</Pill>
              ))}
            </div>
          </div>
        </Card>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3 stagger">
          {list.map((s) => <ScheduleCard key={s.id} s={s} />)}
          {list.length === 0 && (
            <div className="col-span-full rounded-xl border border-dashed py-16 text-center text-[13px] text-text-muted"
              style={{ borderColor: 'var(--border-subtle)' }}>
              Nenhum agendamento encontrado
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function Pill({ children, active, small, onClick }: { children: React.ReactNode; active: boolean; small?: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-lg transition-all duration-150 ${small ? 'px-2.5 py-1 text-[11px]' : 'px-3 py-1.5 text-[12px]'} ${
        active ? 'text-white' : 'text-text-muted hover:text-text-secondary'
      }`}
      style={
        active
          ? { background: '#2563EB', boxShadow: '0 0 12px rgba(59,130,246,0.35)' }
          : { background: '#18181F', border: '1px solid rgba(255,255,255,0.04)' }
      }
    >
      {children}
    </button>
  )
}

function ScheduleCard({ s }: { s: ScheduledMsg }) {
  const statusColor =
    s.status === 'pendente'
      ? { bg: '#451A03', tx: '#FBBF24', label: 'Pendente' }
      : s.status === 'enviado'
      ? { bg: '#14532D', tx: '#4ADE80', label: 'Enviado' }
      : { bg: '#1C1C28', tx: '#94A3B8', label: 'Cancelado' }

  return (
    <div
      className="group relative overflow-hidden rounded-2xl border p-4 transition-all duration-200 hover:-translate-y-[1px] hover:border-blue-light/30"
      style={{
        background: '#111116',
        borderColor: 'var(--border-subtle)',
      }}
    >
      {s.status === 'pendente' && (
        <div className="pointer-events-none absolute inset-y-0 left-0 w-[2px] animate-soft-pulse"
          style={{ background: 'linear-gradient(180deg, transparent, #3B82F6, transparent)' }} />
      )}
      <div className="mb-3 flex items-start justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div
            className="flex h-9 w-9 items-center justify-center rounded-full text-[11px] font-semibold"
            style={{ background: `${s.color}33`, color: s.color, border: `1px solid ${s.color}55` }}
          >{s.initials}</div>
          <div>
            <div className="text-[13px] font-semibold text-text-primary">{s.name}</div>
            <div className="text-[11px] text-text-muted">{s.phone}</div>
          </div>
        </div>
        <div className="flex gap-1.5">
          <span className="inline-flex items-center gap-1 rounded-md px-1.5 text-[10px] font-semibold"
            style={{ background: s.channel === 'WA' ? 'rgba(34,197,94,0.15)' : 'rgba(244,114,182,0.15)',
              color: s.channel === 'WA' ? '#4ADE80' : '#F472B6', height: 18 }}>
            {s.channel}
          </span>
          <span className="inline-flex items-center gap-1 rounded-md px-1.5 text-[10px] font-semibold"
            style={s.sender === 'IA'
              ? { background: '#1E3A5F', color: '#60A5FA', height: 18 }
              : { background: '#18181F', color: '#F8FAFC', border: '1px solid var(--border-subtle)', height: 18 }}>
            {s.sender === 'IA' ? <><Bot size={10} strokeWidth={1.7} /> IA</> : <><UserRound size={10} strokeWidth={1.7} /> {s.sender}</>}
          </span>
        </div>
      </div>

      <div className="mb-1 flex items-center justify-between">
        <div className="inline-flex items-center gap-1.5 text-[12px] text-text-secondary">
          <CalendarIcon size={12} strokeWidth={1.6} />
          {s.dateLabel}
        </div>
        <span className="inline-flex items-center rounded-md px-2 py-0.5 text-[10.5px] font-medium"
          style={{ background: statusColor.bg, color: statusColor.tx }}>
          {statusColor.label}
        </span>
      </div>
      <div className="mb-3 text-[11px] text-text-muted">{s.whenHint}</div>

      <div className="rounded-lg p-3 text-[12.5px] text-text-secondary"
        style={{ background: '#18181F', border: '1px solid var(--border-subtle)' }}>
        {s.message}
      </div>

      {s.note && <div className="mt-2.5 text-[11px] italic text-text-muted">{s.note}</div>}

      <div className="mt-4 flex gap-2">
        {s.status === 'pendente' && (
          <>
            <button className="btn-outline flex-1">Editar</button>
            <button className="btn-primary flex-1">
              <Send size={12} strokeWidth={1.8} className="transition-transform duration-200 group-hover:translate-x-0.5" />
              Enviar agora
            </button>
            <button className="btn-danger">
              <X size={12} strokeWidth={1.8} />
            </button>
          </>
        )}
        {s.status === 'enviado' && (
          <button className="btn-outline flex-1">
            <Check size={12} strokeWidth={1.8} /> Reenviar
          </button>
        )}
        {s.status === 'cancelado' && (
          <button className="btn-outline flex-1 opacity-60">Reenviar</button>
        )}
      </div>
    </div>
  )
}
