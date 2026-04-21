import { useState } from 'react'
import {
  LayoutDashboard,
  Users,
  MessageSquare,
  CircleCheckBig,
  Target,
  Clock,
  Zap,
  TrendingDown,
  Trophy,
  ListFilter,
  ChevronDown,
  ChartColumn,
  Radio,
  Inbox,
  Award,
  Medal,
  ArrowUpDown,
} from 'lucide-react'
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, Legend,
} from 'recharts'
import PageHeader from '../components/PageHeader'
import Card from '../components/Card'
import KpiCard from '../components/KpiCard'
import StatusBadge from '../components/StatusBadge'
import {
  attendants, channels, leadsTimeline, hourlyFlow, atendimentos,
} from '../data/mock'

type Tab = 'geral' | 'atendentes' | 'canais' | 'atendimentos'

export default function DashboardPage() {
  const [tab, setTab] = useState<Tab>('geral')

  return (
    <div className="flex flex-col">
      <PageHeader
        icon={<LayoutDashboard size={18} strokeWidth={1.6} />}
        title="Dashboard"
        subtitle="Visão geral do atendimento · Abril / 2026"
        right={<PeriodPicker />}
      />

      <div className="px-6 py-6">
        {/* KPI row 1 */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 stagger">
          <KpiCard
            label="Leads Novos"
            value={124}
            hint={<span>Do total de <span className="text-text-primary">847</span></span>}
            icon={<Users size={20} strokeWidth={1.6} />}
            accent="blue"
            delay={0}
          />
          <KpiCard
            label="Em Atendimento"
            value={213}
            hint="25% do total"
            icon={<MessageSquare size={20} strokeWidth={1.6} />}
            accent="blue"
            delay={100}
          />
          <KpiCard
            label="Concluídos"
            value={412}
            hint="49% do total"
            icon={<CircleCheckBig size={20} strokeWidth={1.6} />}
            accent="green"
            delay={200}
          />
          <KpiCard
            label="Taxa de Conversão"
            value={65}
            suffix="%"
            hint={<span><span className="text-text-primary">268</span> convertidos</span>}
            icon={<Target size={20} strokeWidth={1.6} />}
            accent="blue"
            delay={300}
          />
        </div>

        {/* KPI row 2 */}
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 stagger">
          <KpiCard label="Tempo médio de atendimento" value={38} suffix="min" icon={<Clock size={18} strokeWidth={1.6} />} accent="blue" size="sm" delay={350} />
          <KpiCard label="Tempo médio de resposta" value={4} suffix=".2min" icon={<Zap size={18} strokeWidth={1.6} />} accent="amber" size="sm" delay={400} />
          <KpiCard label="Atendentes ativos" value={8} icon={<Users size={18} strokeWidth={1.6} />} accent="blue" size="sm" delay={450} />
          <KpiCard label="Leads perdidos" value={98} icon={<TrendingDown size={18} strokeWidth={1.6} />} accent="red" size="sm" delay={500} />
        </div>

        {/* Tabs */}
        <div className="mt-8">
          <div
            className="sticky top-[64px] z-10 -mx-6 mb-6 flex gap-1 border-b px-6"
            style={{
              background: 'rgba(9,9,11,0.85)',
              backdropFilter: 'blur(14px)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            {(
              [
                { k: 'geral', label: 'Visão Geral', icon: ChartColumn },
                { k: 'atendentes', label: 'Atendentes', icon: Users },
                { k: 'canais', label: 'Canais', icon: Radio },
                { k: 'atendimentos', label: 'Atendimentos', icon: Inbox },
              ] as { k: Tab; label: string; icon: typeof Users }[]
            ).map(({ k, label, icon: Icon }) => {
              const active = tab === k
              return (
                <button
                  key={k}
                  onClick={() => setTab(k)}
                  className={`relative flex items-center gap-2 px-4 py-3 text-[13px] font-medium transition-colors duration-150 ${
                    active ? 'text-white' : 'text-text-muted hover:text-text-secondary'
                  }`}
                >
                  <Icon
                    size={16}
                    strokeWidth={1.6}
                    className={active ? 'text-blue-mid' : ''}
                  />
                  {label}
                  {active && (
                    <span
                      className="absolute -bottom-px left-2 right-2 h-[2px] rounded-full"
                      style={{ background: '#3B82F6', boxShadow: '0 0 8px rgba(59,130,246,0.6)' }}
                    />
                  )}
                </button>
              )
            })}
          </div>

          {/* Tab content — each uses its own key to trigger fade-up */}
          <div key={tab} className="animate-[fadeUp_250ms_ease-out]">
            {tab === 'geral' && <VisaoGeral />}
            {tab === 'atendentes' && <Atendentes />}
            {tab === 'canais' && <Canais />}
            {tab === 'atendimentos' && <Atendimentos />}
          </div>
        </div>
      </div>
    </div>
  )
}

function PeriodPicker() {
  return (
    <button
      className="inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-[12px] text-text-secondary transition-colors hover:border-blue-light/60 hover:text-text-primary"
      style={{ borderColor: 'var(--border-subtle)', background: '#111116' }}
    >
      <Clock size={14} strokeWidth={1.6} />
      Últimos 30 dias
      <ChevronDown size={14} strokeWidth={1.6} />
    </button>
  )
}

/* ---------- Tab: Visão Geral ---------- */

function VisaoGeral() {
  return (
    <div className="grid grid-cols-12 gap-4">
      <Card className="col-span-12" padding={20}>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <div className="section-label">Evolução de Leads</div>
            <div className="mt-1 text-[14px] font-semibold text-white">
              Últimos 30 dias
            </div>
          </div>
          <div className="flex items-center gap-4 text-[11px]">
            <Legend3 color="#3B82F6" label="Total" />
            <Legend3 color="#1D4ED8" label="Concluídos" dash />
            <Legend3 color="#60A5FA" label="Em Atendimento" />
          </div>
        </div>
        <div style={{ height: 260 }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={leadsTimeline} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
              <defs>
                <linearGradient id="gTotal" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3B82F6" stopOpacity={0.45} />
                  <stop offset="100%" stopColor="#3B82F6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gAt" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#60A5FA" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#60A5FA" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(255,255,255,0.04)" vertical={false} />
              <XAxis dataKey="date" tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{
                  background: '#111116', border: '1px solid rgba(59,130,246,0.2)',
                  borderRadius: 10, color: '#F8FAFC', fontSize: 12,
                }}
                cursor={{ stroke: 'rgba(59,130,246,0.35)' }}
              />
              <Area type="monotone" dataKey="total" stroke="#3B82F6" strokeWidth={2} fill="url(#gTotal)" animationDuration={900} />
              <Area type="monotone" dataKey="atendimento" stroke="#60A5FA" strokeWidth={1.5} fill="url(#gAt)" animationDuration={900} animationBegin={150} />
              <Area type="monotone" dataKey="concluidos" stroke="#1D4ED8" strokeWidth={2} fill="transparent" strokeDasharray="4 3" animationDuration={900} animationBegin={300} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card className="col-span-12 lg:col-span-7" padding={20}>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <div className="section-label">Fluxo por Horário</div>
            <div className="mt-1 text-[14px] font-semibold text-white">Média por hora</div>
          </div>
          <div className="flex gap-1">
            {['Todos', 'Manhã', 'Tarde', 'Noite'].map((p, i) => (
              <button
                key={p}
                className={`rounded-md px-2.5 py-1 text-[11px] transition-all ${
                  i === 0
                    ? 'bg-blue-primary text-white shadow-[0_0_12px_rgba(59,130,246,0.35)]'
                    : 'text-text-muted hover:text-text-primary'
                }`}
                style={i !== 0 ? { background: '#1C1C28' } : undefined}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
        <div style={{ height: 240 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={hourlyFlow} margin={{ top: 6, right: 6, left: -20, bottom: 0 }}>
              <CartesianGrid stroke="rgba(255,255,255,0.04)" vertical={false} />
              <XAxis dataKey="hour" tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip cursor={{ fill: 'rgba(59,130,246,0.05)' }}
                contentStyle={{ background: '#111116', border: '1px solid rgba(59,130,246,0.2)', borderRadius: 10, color: '#F8FAFC', fontSize: 12 }} />
              <Bar dataKey="v" radius={[4, 4, 0, 0]} animationDuration={700}>
                {hourlyFlow.map((d, i) => (
                  <Cell key={i} fill={d.v > 25 ? '#3B82F6' : d.v > 10 ? '#2563EB' : '#1E3A5F'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card className="col-span-12 lg:col-span-5" padding={20}>
        <div className="mb-4">
          <div className="section-label">Canais de Origem</div>
          <div className="mt-1 text-[14px] font-semibold text-white">Distribuição de leads</div>
        </div>
        <div className="relative" style={{ height: 220 }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={channels}
                dataKey="leads"
                nameKey="name"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={2}
                stroke="none"
                animationDuration={800}
              >
                {channels.map((c) => <Cell key={c.id} fill={c.color} />)}
              </Pie>
              <Tooltip contentStyle={{ background: '#111116', border: '1px solid rgba(59,130,246,0.2)', borderRadius: 10, color: '#F8FAFC', fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <div className="kpi-number text-white" style={{ fontSize: 26 }}>1.063</div>
            <div className="text-[11px] text-text-muted">leads totais</div>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-2">
          {channels.map((c) => (
            <div key={c.id} className="flex items-center gap-3 text-[12px]">
              <span className="h-2 w-2 rounded-full" style={{ background: c.color }} />
              <span className="flex-1 text-text-secondary">{c.name}</span>
              <span className="text-text-primary">{c.leads}</span>
              <span className="w-10 text-right text-text-muted">{c.conversao}%</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}

function Legend3({ color, label, dash }: { color: string; label: string; dash?: boolean }) {
  return (
    <div className="flex items-center gap-1.5 text-text-secondary">
      <span
        className="inline-block h-[3px] w-4 rounded-sm"
        style={{ background: dash ? `repeating-linear-gradient(90deg, ${color} 0 4px, transparent 4px 7px)` : color }}
      />
      {label}
    </div>
  )
}

/* ---------- Tab: Atendentes ---------- */

function Atendentes() {
  const top3 = attendants.slice(0, 3)
  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 stagger">
        {top3.map((a, i) => <TopCard key={a.id} a={a} rank={i + 1} />)}
      </div>

      <Card padding={20}>
        <div className="mb-4 flex items-center gap-2">
          <Trophy size={16} strokeWidth={1.6} className="text-warning-text" />
          <span className="text-[14px] font-semibold text-white">Ranking de Conversões</span>
        </div>
        <div className="flex flex-col gap-2">
          {attendants.map((a, i) => {
            const maxConv = Math.max(...attendants.map((x) => x.conversoes))
            const pct = (a.conversoes / maxConv) * 100
            return (
              <div key={a.id} className="grid grid-cols-[28px_220px_1fr_60px_50px] items-center gap-4 rounded-lg py-1.5">
                <div className="text-[12px] text-text-muted tabular-nums">{String(i + 1).padStart(2, '0')}</div>
                <div className="flex items-center gap-2.5">
                  <Avatar a={a} size={28} />
                  <div className="truncate text-[13px] text-text-primary">{a.name}</div>
                </div>
                <div className="relative h-2 overflow-hidden rounded-full" style={{ background: '#18181F' }}>
                  <div
                    className="absolute inset-y-0 left-0 rounded-full"
                    style={{
                      width: `${pct}%`,
                      background: `linear-gradient(90deg, #1D4ED8 0%, #3B82F6 60%, #60A5FA 100%)`,
                      transition: 'width 900ms ease-out',
                    }}
                  />
                </div>
                <div className="text-[12px] text-text-primary tabular-nums">{a.conversoes}</div>
                <div className="text-right text-[12px] text-blue-light tabular-nums">{a.taxa}%</div>
              </div>
            )
          })}
        </div>
      </Card>

      <Card padding={0}>
        <div className="flex items-center justify-between px-5 py-4">
          <div className="text-[14px] font-semibold text-white">Todos os atendentes</div>
          <div className="text-[11px] text-text-muted">{attendants.length} ativos</div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-y" style={{ borderColor: 'var(--border-subtle)', background: 'rgba(24,24,31,0.5)' }}>
                {['#', 'Atendente', 'Atendimentos', 'Conversões', 'Taxa Conv.', 'Tempo Atend.', '1ª Resposta'].map((h) => (
                  <th key={h} className="section-label px-5 py-3 text-[10.5px]">
                    <span className="inline-flex items-center gap-1 hover:text-text-secondary transition-colors">
                      {h}
                      {h !== '#' && <ArrowUpDown size={11} strokeWidth={1.6} />}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {attendants.map((a, i) => (
                <tr
                  key={a.id}
                  className="group border-b transition-colors hover:bg-[rgba(59,130,246,0.05)]"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <td className="relative px-5 py-3 text-[12px] text-text-muted tabular-nums">
                    <span className="absolute left-0 top-0 h-full w-[2px] scale-y-0 bg-blue-mid transition-transform duration-200 group-hover:scale-y-100" />
                    {a.rank}
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <Avatar a={a} size={32} />
                      <div>
                        <div className="text-[13px] font-medium text-text-primary">{a.name}</div>
                        <div className="mt-0.5">
                          <StatusBadge variant={a.badge === 'Top' ? 'top' : a.badge === 'Bom' ? 'bom' : 'regular'}>{a.badge}</StatusBadge>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-[13px] text-text-primary tabular-nums">{a.atendimentos}</td>
                  <td className="px-5 py-3 text-[13px] text-blue-light tabular-nums">{a.conversoes}</td>
                  <td className="px-5 py-3 text-[13px] text-text-primary tabular-nums">{a.taxa}%</td>
                  <td className="px-5 py-3 text-[13px] text-text-secondary">{a.tempoAtend}</td>
                  <td className="px-5 py-3">
                    <span
                      className="inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-medium tabular-nums"
                      style={
                        a.primResLevel === 'fast'
                          ? { background: '#14532D', color: '#4ADE80' }
                          : a.primResLevel === 'mid'
                          ? { background: '#451A03', color: '#FBBF24' }
                          : { background: '#450A0A', color: '#F87171' }
                      }
                    >
                      {a.primRes}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}

function Avatar({ a, size = 28 }: { a: { initials: string; color: string }, size?: number }) {
  return (
    <div
      className="flex shrink-0 items-center justify-center rounded-full font-semibold text-white"
      style={{
        width: size, height: size, background: `${a.color}33`, color: a.color,
        border: `1px solid ${a.color}55`, fontSize: size * 0.38,
      }}
    >
      {a.initials}
    </div>
  )
}

function TopCard({ a, rank }: { a: typeof attendants[number]; rank: number }) {
  const maxConv = Math.max(...attendants.map((x) => x.conversoes))
  const pct = (a.conversoes / maxConv) * 100
  const medalColor = rank === 1 ? '#FBBF24' : rank === 2 ? '#94A3B8' : '#D97706'
  return (
    <Card padding={20} interactive>
      <div className="mb-3 flex items-start justify-between">
        <div
          className="flex h-9 w-9 items-center justify-center rounded-lg"
          style={{ background: `${medalColor}22`, color: medalColor }}
        >
          <Medal size={18} strokeWidth={1.6} />
        </div>
        <StatusBadge variant={a.badge === 'Top' ? 'top' : 'bom'}>{a.badge}</StatusBadge>
      </div>
      <div className="flex items-center gap-3">
        <Avatar a={a} size={44} />
        <div>
          <div className="text-[14px] font-semibold text-text-primary">{a.name}</div>
          <div className="text-[11.5px] text-text-muted">{a.atendimentos} atendimentos</div>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <div>
          <div className="section-label text-[10px]">Tempo atend.</div>
          <div className="mt-1 text-[15px] font-semibold text-white tabular-nums">{a.tempoAtend}</div>
        </div>
        <div>
          <div className="section-label text-[10px]">1ª resposta</div>
          <div className="mt-1">
            <span
              className="inline-flex items-center rounded-md px-2 py-0.5 text-[12px] font-semibold tabular-nums"
              style={
                a.primResLevel === 'fast'
                  ? { background: '#14532D', color: '#4ADE80' }
                  : a.primResLevel === 'mid'
                  ? { background: '#451A03', color: '#FBBF24' }
                  : { background: '#450A0A', color: '#F87171' }
              }
            >
              {a.primRes}
            </span>
          </div>
        </div>
      </div>
      <div className="mt-4">
        <div className="flex items-center justify-between">
          <span className="section-label text-[10px]">Conversões</span>
          <span className="text-[12px] text-blue-light tabular-nums">{a.conversoes} · {a.taxa}%</span>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full" style={{ background: '#18181F' }}>
          <div
            className="h-full rounded-full"
            style={{
              width: `${pct}%`,
              background: 'linear-gradient(90deg, #1D4ED8, #60A5FA)',
              transition: 'width 1000ms ease-out',
            }}
          />
        </div>
      </div>
    </Card>
  )
}

/* ---------- Tab: Canais ---------- */

function Canais() {
  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 stagger">
        {channels.map((c) => (
          <Card key={c.id} padding={20} interactive>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: c.color }} />
                <span className="text-[14px] font-semibold text-text-primary">{c.name}</span>
              </div>
              <span className="kpi-number text-blue-light" style={{ fontSize: 18 }}>{c.conversao}%</span>
            </div>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="kpi-number" style={{ fontSize: 22 }}>{c.leads}</span>
              <span className="text-[11px] text-text-muted">leads totais</span>
            </div>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full" style={{ background: '#18181F' }}>
              <div
                className="h-full rounded-full"
                style={{
                  width: `${c.conversao}%`,
                  background: `linear-gradient(90deg, #1D4ED8, ${c.color})`,
                  transition: 'width 1000ms ease-out',
                }}
              />
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              <Mini label="Novos" value={c.novos} tone="blue" />
              <Mini label="Atend." value={c.atendendo} tone="amber" />
              <Mini label="Conv." value={c.convertidos} tone="green" />
            </div>
          </Card>
        ))}
      </div>

      <Card padding={20}>
        <div className="mb-4">
          <div className="section-label">Comparativo por Canal</div>
          <div className="mt-1 text-[14px] font-semibold text-white">Novos · Atendendo · Convertidos</div>
        </div>
        <div style={{ height: 280 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={channels} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
              <CartesianGrid stroke="rgba(255,255,255,0.04)" vertical={false} />
              <XAxis dataKey="name" tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip cursor={{ fill: 'rgba(59,130,246,0.05)' }}
                contentStyle={{ background: '#111116', border: '1px solid rgba(59,130,246,0.2)', borderRadius: 10, color: '#F8FAFC', fontSize: 12 }} />
              <Legend wrapperStyle={{ fontSize: 11, color: '#94A3B8' }} iconType="circle" />
              <Bar dataKey="novos" name="Novos" fill="#3B82F6" radius={[4,4,0,0]} animationDuration={700} />
              <Bar dataKey="atendendo" name="Atendendo" fill="#1D4ED8" radius={[4,4,0,0]} animationDuration={700} animationBegin={100} />
              <Bar dataKey="convertidos" name="Convertidos" fill="#60A5FA" radius={[4,4,0,0]} animationDuration={700} animationBegin={200} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card padding={20}>
        <div className="mb-4">
          <div className="section-label">Taxa de Conversão por Canal</div>
        </div>
        <div className="flex flex-col gap-3">
          {channels.map((c) => (
            <div key={c.id} className="grid grid-cols-[130px_1fr_50px] items-center gap-4">
              <span className="text-[12.5px] text-text-secondary">{c.name}</span>
              <div className="relative h-3 overflow-hidden rounded-full" style={{ background: '#18181F' }}>
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${c.conversao}%`,
                    background: 'linear-gradient(90deg, #1E3A5F 0%, #3B82F6 100%)',
                    transition: 'width 1100ms ease-out',
                  }}
                />
              </div>
              <span className="text-right text-[12.5px] text-text-primary tabular-nums">{c.conversao}%</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}

function Mini({ label, value, tone }: { label: string; value: number; tone: 'blue' | 'amber' | 'green' }) {
  const color = tone === 'blue' ? '#60A5FA' : tone === 'amber' ? '#FBBF24' : '#4ADE80'
  return (
    <div
      className="rounded-lg py-2"
      style={{ background: '#18181F', border: '1px solid var(--border-subtle)' }}
    >
      <div className="text-[10px] uppercase tracking-wider text-text-muted">{label}</div>
      <div className="mt-0.5 text-[13px] font-semibold tabular-nums" style={{ color }}>{value}</div>
    </div>
  )
}

/* ---------- Tab: Atendimentos ---------- */

function Atendimentos() {
  const [filter, setFilter] = useState<'todos' | 'novo' | 'atendimento' | 'concluido' | 'perdido'>('todos')
  const filters = [
    { k: 'todos', label: 'Todos', count: 20 },
    { k: 'novo', label: 'Novos', count: 3 },
    { k: 'atendimento', label: 'Em Atendimento', count: 6 },
    { k: 'concluido', label: 'Concluídos', count: 9 },
    { k: 'perdido', label: 'Perdidos', count: 2 },
  ] as const
  const rows = filter === 'todos' ? atendimentos : atendimentos.filter((r) => r.status === filter)

  return (
    <div className="flex flex-col gap-4">
      <Card padding={14}>
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 pl-1 text-[12px] text-text-muted">
            <ListFilter size={14} strokeWidth={1.6} />
            Filtrar:
          </span>
          <div className="flex flex-wrap gap-2">
            {filters.map((f) => {
              const active = filter === f.k
              return (
                <button
                  key={f.k}
                  onClick={() => setFilter(f.k)}
                  className={`inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-[12px] transition-all duration-150 ${
                    active ? 'text-white' : 'text-text-muted hover:text-text-secondary'
                  }`}
                  style={
                    active
                      ? { background: '#2563EB', boxShadow: '0 0 12px rgba(59,130,246,0.35)' }
                      : { background: '#18181F', border: '1px solid rgba(255,255,255,0.04)' }
                  }
                >
                  {f.label}
                  <span className="rounded-md px-1.5 text-[10px] tabular-nums" style={active ? { background: 'rgba(255,255,255,0.18)' } : { background: 'rgba(255,255,255,0.05)' }}>
                    {f.count}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </Card>

      <Card padding={0}>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-subtle)', background: 'rgba(24,24,31,0.5)' }}>
                {['Lead', 'Status', 'Atendente', 'Canal', 'Etiqueta', 'Duração', 'Data'].map((h) => (
                  <th key={h} className="section-label px-5 py-3 text-[10.5px]">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id}
                  className="group border-b transition-colors hover:bg-[rgba(59,130,246,0.05)]"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <td className="relative px-5 py-3">
                    <span className="absolute left-0 top-0 h-full w-[2px] scale-y-0 bg-blue-mid transition-transform duration-200 group-hover:scale-y-100" />
                    <div className="text-[13px] font-medium text-text-primary">{r.lead}</div>
                    <div className="text-[11px] text-text-muted">{r.phone}</div>
                  </td>
                  <td className="px-5 py-3">
                    <StatusBadge variant={r.status}>
                      {r.status === 'novo' ? 'Novo' : r.status === 'atendimento' ? 'Em Atend.' : r.status === 'concluido' ? 'Concluído' : 'Perdido'}
                    </StatusBadge>
                  </td>
                  <td className="px-5 py-3 text-[12.5px] text-text-secondary">{r.atendente ?? '—'}</td>
                  <td className="px-5 py-3">
                    <div className="inline-flex items-center gap-2 text-[12.5px] text-text-secondary">
                      <span className="h-2 w-2 rounded-full" style={{ background: r.canal.color }} />
                      {r.canal.name}
                    </div>
                  </td>
                  <td className="px-5 py-3">
                    <span
                      className="inline-flex rounded-md px-2 py-0.5 text-[11px] font-medium"
                      style={{ background: '#18181F', color: '#94A3B8', border: '1px solid var(--border-subtle)' }}
                    >
                      {r.etiqueta}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-[12.5px] text-text-secondary tabular-nums">{r.duracao}</td>
                  <td className="px-5 py-3 text-[12.5px] text-text-muted tabular-nums">{r.data}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between px-5 py-3 text-[11.5px] text-text-muted">
          <span>Subtotal: {rows.length} de {atendimentos.length} atendimentos</span>
          <div className="inline-flex items-center gap-1">
            <Award size={12} strokeWidth={1.6} />
            Última atualização há 2min
          </div>
        </div>
      </Card>
    </div>
  )
}
