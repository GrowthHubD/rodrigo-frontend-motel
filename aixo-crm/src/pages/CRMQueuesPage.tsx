import { useMemo, useState } from 'react'
import {
  MessageSquare, Clock, Flame, TriangleAlert, ChevronDown,
  Bot, UserRound, CheckCheck,
} from 'lucide-react'
import PageHeader from '../components/PageHeader'
import Card from '../components/Card'
import { kanbanLeads } from '../data/mock'
import type { KanbanLead } from '../data/mock'

const CONNECTIONS = [
  'Todas conexões',
  'WhatsApp Principal',
  'WhatsApp Vendas',
  'WhatsApp Suporte',
  'Instagram Oficial',
  'Instagram Marketing',
]

export default function CRMQueuesPage() {
  const [activeConn, setActiveConn] = useState(CONNECTIONS[0])
  const [expanded, setExpanded] = useState(false)

  const filtered = useMemo(() => {
    if (activeConn === 'Todas conexões') return kanbanLeads
    return kanbanLeads.filter((l) => l.connection === activeConn)
  }, [activeConn])

  const byQueue = {
    novos: filtered.filter((l) => l.queue === 'novos'),
    prioridade: filtered.filter((l) => l.queue === 'prioridade'),
    urgencia: filtered.filter((l) => l.queue === 'urgencia'),
    respondidos: filtered.filter((l) => l.queue === 'respondidos'),
  }

  const iaCountNovos = byQueue.novos.filter((l) => l.assignee === 'IA').length
  const iaCountPrio = byQueue.prioridade.filter((l) => l.assignee === 'IA').length
  const attCountPrio = byQueue.prioridade.filter((l) => l.assignee !== 'IA' && l.assignee !== 'Aguardando').length
  const attCountUrg = byQueue.urgencia.filter((l) => l.assignee !== 'IA' && l.assignee !== 'Aguardando').length

  return (
    <div className="flex flex-col">
      <PageHeader
        icon={<MessageSquare size={18} strokeWidth={1.6} />}
        title="CRM — Filas de Atendimento"
        subtitle="Distribuição inteligente de conversas em tempo real"
        right={
          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 md:flex">
              <Stat color="info" icon={<MessageSquare size={12} strokeWidth={1.6} />} label={`${byQueue.novos.length} novos`} />
              <Stat color="warn" icon={<Flame size={12} strokeWidth={1.6} />} label={`${byQueue.prioridade.length} prioridade`} />
              <Stat color="err"  icon={<TriangleAlert size={12} strokeWidth={1.6} />} label={`${byQueue.urgencia.length} urgentes`} />
            </div>
            <div className="flex -space-x-2">
              {[
                { i: 'AS', c: '#60A5FA' }, { i: 'FL', c: '#818CF8' }, { i: 'CM', c: '#22D3EE' },
              ].map((x) => (
                <div key={x.i} className="flex h-7 w-7 items-center justify-center rounded-full ring-2 ring-[#09090B] text-[10px] font-semibold text-white"
                  style={{ background: `${x.c}55`, color: x.c, borderColor: x.c }}>{x.i}</div>
              ))}
              <div className="flex h-7 w-7 items-center justify-center rounded-full ring-2 ring-[#09090B] bg-card text-[10px] font-semibold text-text-secondary">+5</div>
            </div>
          </div>
        }
      />

      <div className="px-6 py-6">
        {/* Connection filter */}
        <div
          className="mb-5 flex items-center gap-1 overflow-x-auto rounded-xl border p-1.5"
          style={{ background: '#111116', borderColor: 'var(--border-subtle)' }}
        >
          {CONNECTIONS.map((c) => {
            const active = activeConn === c
            return (
              <button
                key={c}
                onClick={() => setActiveConn(c)}
                className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-[12px] transition-all duration-150 ${
                  active ? 'text-white' : 'text-text-muted hover:text-text-secondary'
                }`}
                style={
                  active
                    ? { background: '#1E3A5F', boxShadow: 'inset 0 -2px 0 0 #3B82F6' }
                    : undefined
                }
              >
                {c}
              </button>
            )
          })}
        </div>

        {/* Kanban */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 stagger">
          <Column
            title="NOVOS"
            tone="info"
            count={byQueue.novos.length}
            meta={<><Bot size={12} strokeWidth={1.6} /> {iaCountNovos} com IA</>}
            cards={byQueue.novos}
          />
          <Column
            title="PRIORIDADE"
            tone="warn"
            count={byQueue.prioridade.length}
            meta={<><Bot size={12} strokeWidth={1.6} /> {iaCountPrio} com IA · <UserRound size={12} strokeWidth={1.6} /> {attCountPrio} atend.</>}
            cards={byQueue.prioridade}
          />
          <Column
            title="URGÊNCIA"
            tone="err"
            count={byQueue.urgencia.length}
            meta={<><UserRound size={12} strokeWidth={1.6} /> {attCountUrg} atendendo</>}
            cards={byQueue.urgencia}
            urgent
          />
        </div>

        {/* Respondidos collapsible */}
        <Card padding={0} className="mt-5">
          <button
            onClick={() => setExpanded((v) => !v)}
            className="flex w-full items-center gap-3 rounded-xl px-5 py-4 transition-colors hover:bg-[rgba(59,130,246,0.04)]"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg" style={{ background: 'rgba(148,163,184,0.12)', color: '#94A3B8' }}>
              <CheckCheck size={18} strokeWidth={1.6} />
            </div>
            <div className="flex-1 text-left">
              <div className="text-[13.5px] font-semibold text-text-primary">Respondidos</div>
              <div className="text-[11.5px] text-text-muted">
                {byQueue.respondidos.length} conversas aguardando retorno do cliente
              </div>
            </div>
            <ChevronDown
              size={18}
              strokeWidth={1.6}
              className="text-text-muted transition-transform duration-200"
              style={{ transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)' }}
            />
          </button>
          {expanded && (
            <div className="grid grid-cols-1 gap-3 border-t px-4 py-4 sm:grid-cols-2 lg:grid-cols-3"
              style={{ borderColor: 'var(--border-subtle)' }}>
              {byQueue.respondidos.map((l) => (
                <KanbanCard key={l.id} l={l} accent="#94A3B8" />
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}

function Stat({ color, icon, label }: { color: 'info' | 'warn' | 'err'; icon: React.ReactNode; label: string }) {
  const C = color === 'info'
    ? { bg: '#1E3A5F', tx: '#60A5FA' }
    : color === 'warn'
    ? { bg: '#451A03', tx: '#FBBF24' }
    : { bg: '#450A0A', tx: '#F87171' }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[11px] font-medium"
      style={{ background: C.bg, color: C.tx }}>
      {icon}{label}
    </span>
  )
}

function Column({
  title, tone, count, meta, cards, urgent,
}: {
  title: string
  tone: 'info' | 'warn' | 'err'
  count: number
  meta: React.ReactNode
  cards: KanbanLead[]
  urgent?: boolean
}) {
  const C = tone === 'info'
    ? { head: 'rgba(96,165,250,0.08)', border: 'rgba(96,165,250,0.2)', text: '#60A5FA', accent: '#60A5FA' }
    : tone === 'warn'
    ? { head: 'rgba(251,191,36,0.08)', border: 'rgba(251,191,36,0.2)', text: '#FBBF24', accent: '#FBBF24' }
    : { head: 'rgba(248,113,113,0.08)', border: 'rgba(248,113,113,0.2)', text: '#F87171', accent: '#F87171' }

  return (
    <div
      className="flex flex-col rounded-2xl border"
      style={{ background: '#0D0D12', borderColor: 'var(--border-subtle)' }}
    >
      <div
        className="flex items-center justify-between rounded-t-2xl border-b px-4 py-3"
        style={{ background: C.head, borderColor: C.border }}
      >
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full" style={{ background: C.accent, boxShadow: `0 0 8px ${C.accent}` }} />
          <span className="text-[11px] font-bold uppercase tracking-wider" style={{ color: C.text }}>{title}</span>
          <span
            className="rounded-md px-1.5 text-[11px] font-semibold tabular-nums"
            style={{ background: 'rgba(255,255,255,0.06)', color: '#F8FAFC' }}
          >{count}</span>
        </div>
        <div className="inline-flex items-center gap-1.5 text-[10.5px] text-text-muted">{meta}</div>
      </div>
      <div className="flex flex-col gap-3 p-3 stagger" style={{ maxHeight: 720, overflowY: 'auto' }}>
        {cards.map((l) => <KanbanCard key={l.id} l={l} accent={C.accent} urgent={urgent} />)}
        {cards.length === 0 && (
          <div className="rounded-lg border border-dashed py-10 text-center text-[12px] text-text-muted" style={{ borderColor: 'var(--border-subtle)' }}>
            Nenhum lead nesta fila
          </div>
        )}
      </div>
    </div>
  )
}

function KanbanCard({ l, accent, urgent }: { l: KanbanLead; accent: string; urgent?: boolean }) {
  const timerTone =
    l.timerMin > 120 ? '#F87171' : l.timerMin > 60 ? '#FBBF24' : '#94A3B8'
  return (
    <div
      className="group relative overflow-hidden rounded-xl border p-3 transition-all duration-200 hover:-translate-y-[1px] hover:border-blue-light/40 hover:shadow-[0_6px_24px_rgba(0,0,0,0.3)]"
      style={{
        background: '#111116',
        borderColor: 'var(--border-subtle)',
        boxShadow: `inset 3px 0 0 0 ${accent}`,
      }}
    >
      <div className="mb-2 flex items-start gap-3">
        <div
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold"
          style={{ background: `${l.color}33`, color: l.color, border: `1px solid ${l.color}55` }}
        >
          {l.initials}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="truncate text-[13px] font-semibold text-text-primary">{l.name}</span>
            {l.unread && <span className="h-1.5 w-1.5 rounded-full bg-blue-light animate-pulse-dot" />}
          </div>
          <div className="truncate text-[11px] text-text-muted">{l.phone}</div>
        </div>
      </div>
      <p className="mb-3 line-clamp-2 text-[12px] leading-snug text-text-secondary">
        {l.message}
      </p>
      <div className="flex flex-wrap items-center gap-1.5">
        <ChannelPill c={l.channel} />
        <AssigneePill assignee={l.assignee} />
        <div className="ml-auto inline-flex items-center gap-1 text-[10.5px] tabular-nums"
          style={{ color: timerTone }}
        >
          <Clock size={11} strokeWidth={1.6} className={urgent ? 'animate-soft-pulse' : ''} />
          {l.timerMin}min
        </div>
      </div>
    </div>
  )
}

function ChannelPill({ c }: { c: 'WA' | 'IG' }) {
  if (c === 'WA')
    return (
      <span className="inline-flex items-center gap-1 rounded-md px-1.5 text-[10px] font-semibold"
        style={{ background: 'rgba(34,197,94,0.15)', color: '#4ADE80', height: 18 }}>
        WA
      </span>
    )
  return (
    <span className="inline-flex items-center gap-1 rounded-md px-1.5 text-[10px] font-semibold"
      style={{ background: 'rgba(244,114,182,0.15)', color: '#F472B6', height: 18 }}>
      IG
    </span>
  )
}

function AssigneePill({ assignee }: { assignee: KanbanLead['assignee'] }) {
  if (assignee === 'IA')
    return (
      <span className="inline-flex items-center gap-1 rounded-md px-1.5 text-[10px] font-semibold"
        style={{ background: '#1E3A5F', color: '#60A5FA', height: 18 }}>
        <Bot size={10} strokeWidth={1.7} /> IA
      </span>
    )
  if (assignee === 'Aguardando')
    return (
      <span className="inline-flex items-center gap-1 rounded-md px-1.5 text-[10px] font-semibold"
        style={{ background: '#1C1C28', color: '#94A3B8', height: 18 }}>
        Aguardando
      </span>
    )
  return (
    <span className="inline-flex items-center gap-1 rounded-md px-1.5 text-[10px] font-semibold"
      style={{ background: '#18181F', color: '#F8FAFC', border: '1px solid var(--border-subtle)', height: 18 }}>
      <UserRound size={10} strokeWidth={1.7} /> {assignee}
    </span>
  )
}
