import { useState } from 'react'
import {
  Bot, Clock, Rows3, Bell, MessageSquare, Camera, DollarSign,
  BookOpen, CircleUser, CalendarClock, ArrowLeftRight, Star,
  Minus, Plus, Save, Eye, EyeOff, Copy, Pencil, Trash2,
} from 'lucide-react'
import PageHeader from '../components/PageHeader'
import Card from '../components/Card'
import Accordion from '../components/Accordion'
import Toggle from '../components/Toggle'

export default function AgenteIAPage() {
  const [active, setActive] = useState(true)
  const [sweep, setSweep] = useState(false)

  const toggleActive = (v: boolean) => {
    setActive(v)
    if (v) {
      setSweep(true)
      setTimeout(() => setSweep(false), 800)
    }
  }

  return (
    <div className="flex flex-col">
      <PageHeader
        icon={<Bot size={18} strokeWidth={1.6} />}
        title="Configurações do Agente IA"
        subtitle="Personalize o comportamento do assistente"
      />

      <div className="px-6 py-6 pb-24">
        <div className="relative mb-6">
          <Card padding={20}
            className={`relative overflow-hidden ${sweep ? 'glow-sweep' : ''}`}
            style={active
              ? { boxShadow: 'inset 0 0 0 1px rgba(59,130,246,0.25), 0 0 40px rgba(59,130,246,0.08)' }
              : undefined}
          >
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-xl"
                  style={{
                    background: active ? 'rgba(59,130,246,0.15)' : 'rgba(148,163,184,0.08)',
                    color: active ? '#60A5FA' : '#64748B',
                    transition: 'all 200ms ease',
                  }}
                >
                  <Bot size={22} strokeWidth={1.6} />
                </div>
                <div>
                  <div className="text-[15px] font-semibold text-text-primary">Assistente IA</div>
                  <div className="mt-0.5 text-[12.5px] text-text-secondary transition-opacity duration-200">
                    {active ? 'Agente de IA para atendimento automático' : 'Assistente está pausado'}
                  </div>
                </div>
              </div>
              <Toggle size="lg" checked={active} onChange={toggleActive} ariaLabel="Ativar assistente IA" />
            </div>
          </Card>
        </div>

        <div className="flex flex-col gap-3 stagger">
          <Accordion
            icon={<Clock size={18} strokeWidth={1.6} />}
            title="Timing & Ociosidade"
            description="Quando a IA assume e quando o lead é considerado ocioso"
            defaultOpen
          >
            <div className="grid gap-4 md:grid-cols-2">
              <Stepper label="Tempo para a IA entrar no atendimento" defaultValue={2} suffix="min" hint="A partir da primeira mensagem sem resposta." />
              <Stepper label="Ociosidade: tempo sem resposta do cliente" defaultValue={20} suffix="min" hint="Após esse tempo, o lead é reclassificado." />
            </div>
          </Accordion>

          <Accordion
            icon={<Rows3 size={18} strokeWidth={1.6} />}
            title="Envio em Blocos"
            description="Quebra respostas longas em mensagens menores para parecer mais humano"
          >
            <div className="flex items-start justify-between gap-6">
              <div className="flex-1">
                <ToggleRow title="Ativar envio em blocos" desc="A IA divide mensagens longas em partes e envia com pausa." defaultChecked />
                <div className="mt-5">
                  <Stepper label="Delay entre blocos" defaultValue={2} suffix="seg" hint="Recomendado: 2 a 4 segundos." />
                </div>
              </div>
              <div
                className="hidden w-[300px] shrink-0 rounded-xl p-4 md:block"
                style={{ background: '#1C1C28', border: '1px solid var(--border-subtle)' }}
              >
                <div className="section-label mb-3">Preview</div>
                <Bubble>Olá, tudo bem? 🙋</Bubble>
                <Dash />
                <Bubble>Passando pra confirmar sua reserva de hoje.</Bubble>
                <Dash />
                <Bubble>Posso te enviar o PIX agora?</Bubble>
              </div>
            </div>
          </Accordion>

          <Accordion
            icon={<Bell size={18} strokeWidth={1.6} />}
            title="Follow-ups Automáticos"
            description="Até 3 follow-ups enviados automaticamente após a ociosidade"
          >
            <p className="mb-4 text-[12.5px] text-text-secondary">
              Configure mensagens que a IA envia automaticamente quando o cliente fica sem responder.
            </p>
            <div className="flex flex-col gap-3">
              {[1, 2, 3].map((n) => (
                <div key={n} className="rounded-xl p-4"
                  style={{ background: '#18181F', border: '1px solid var(--border-subtle)' }}>
                  <div className="mb-3 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-bold"
                        style={{ background: 'rgba(59,130,246,0.15)', color: '#60A5FA' }}>{n}</span>
                      <span className="text-[13px] font-semibold text-text-primary">Follow-up {n}</span>
                    </div>
                    <Toggle defaultChecked />
                  </div>
                  <div className="mb-3">
                    <Stepper label="Disparar após" defaultValue={n === 1 ? 30 : n === 2 ? 120 : 360} suffix="min" />
                  </div>
                  <TextArea
                    label="Mensagem"
                    defaultValue={
                      n === 1
                        ? 'Oi! Vi que você não respondeu. Ainda posso te ajudar com a reserva?'
                        : n === 2
                        ? 'Estou por aqui se precisar de alguma coisa. 😉'
                        : 'Deixo aberto para quando quiser retomar. Ótimo dia!'
                    }
                    rows={2}
                  />
                </div>
              ))}
            </div>
          </Accordion>

          <Accordion
            icon={<MessageSquare size={18} strokeWidth={1.6} className="text-success-text" />}
            title="Mensagens Automáticas"
            description="Saudação, pré-agendamento e despedida"
          >
            <div className="grid gap-4">
              <TextArea label="Saudação inicial" defaultValue="Olá! 👋 Sou o assistente da AIXO. Como posso te ajudar hoje?" rows={2} />
              <TextArea label="Pré-agendamento" defaultValue="Perfeito! Posso confirmar sua reserva para {data}?" hint="Use {data} para a data escolhida." rows={2} />
              <TextArea label="Despedida" defaultValue="Obrigado pelo contato! Qualquer coisa, é só chamar. 💙" rows={2} />
            </div>
          </Accordion>

          <Accordion
            icon={<Camera size={18} strokeWidth={1.6} style={{ color: '#F472B6' }} />}
            title="Fotos das Suítes"
            description="Imagens enviadas automaticamente sob demanda"
          >
            <ToggleRow title="Enviar fotos automaticamente" desc="A IA envia as fotos quando o cliente perguntar sobre a suíte." defaultChecked />
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {[
                { n: 'Suíte Hidro Premium', p: 'R$ 280', d: 'Hidromassagem para 2, som ambiente, espelho.', img: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=600&q=70' },
                { n: 'Suíte Cromoterapia', p: 'R$ 320', d: 'Banheira com luzes coloridas, decoração moderna.', img: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=70' },
                { n: 'Suíte Luxo', p: 'R$ 420', d: 'Jacuzzi, cama king, frigobar completo.', img: 'https://images.unsplash.com/photo-1551776235-dde6d482980b?w=600&q=70' },
                { n: 'Suíte Romântica', p: 'R$ 250', d: 'Iluminação romântica, mesa para dois.', img: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=600&q=70' },
              ].map((s) => (
                <div key={s.n} className="relative overflow-hidden rounded-xl"
                  style={{ background: '#18181F', border: '1px solid var(--border-subtle)' }}>
                  <div className="relative h-32 w-full overflow-hidden">
                    <img src={s.img} alt={s.n} className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]" />
                    <span className="absolute left-2 top-2 rounded-md px-2 py-0.5 text-[11px] font-bold text-white"
                      style={{ background: 'rgba(37,99,235,0.9)', backdropFilter: 'blur(6px)' }}>
                      {s.p}
                    </span>
                    <div className="absolute right-2 top-2"><Toggle defaultChecked size="sm" /></div>
                  </div>
                  <div className="flex items-start justify-between gap-2 p-3">
                    <div className="min-w-0">
                      <div className="truncate text-[12.5px] font-semibold text-text-primary">{s.n}</div>
                      <div className="truncate text-[11px] text-text-muted">{s.d}</div>
                    </div>
                    <div className="flex shrink-0 gap-1">
                      <IconBtn><Pencil size={12} strokeWidth={1.7} /></IconBtn>
                      <IconBtn danger><Trash2 size={12} strokeWidth={1.7} /></IconBtn>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <DashedAdd>+ Adicionar foto de suíte</DashedAdd>
          </Accordion>

          <Accordion
            icon={<DollarSign size={18} strokeWidth={1.6} className="text-success-text" />}
            title="Pagamento PIX"
            description="Cobrança automática via PIX com chave personalizada"
          >
            <ToggleRow title="Ativar envio de PIX" desc="A IA envia o código PIX quando o cliente confirma a reserva." defaultChecked />
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <Field label="Titular da conta" defaultValue="AIXO Motel LTDA" />
              <Field label="Banco" defaultValue="Banco Inter" />
            </div>

            <div className="mt-4">
              <div className="section-label mb-2">Tipo da chave PIX</div>
              <div className="flex flex-wrap gap-1.5">
                {['CPF', 'CNPJ', 'E-mail', 'Telefone', 'Chave Aleatória'].map((t, i) => (
                  <button key={t}
                    className={`rounded-lg px-3 py-1.5 text-[12px] transition-all duration-150 ${
                      i === 1 ? 'text-white' : 'text-text-muted hover:text-text-secondary'
                    }`}
                    style={i === 1
                      ? { background: '#2563EB', boxShadow: '0 0 12px rgba(59,130,246,0.35)' }
                      : { background: '#18181F', border: '1px solid var(--border-subtle)' }}>
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4">
              <PixKeyInput />
            </div>

            <div className="mt-4">
              <TextArea
                label="Mensagem de cobrança"
                hint="Use {pixKey}, {titular} e {valor}."
                defaultValue={'Chave PIX: {pixKey}\nTitular: {titular}\nValor: R$ {valor}\n\nApós o pagamento envie o comprovante. 💙'}
                rows={4}
              />
            </div>

            <div className="mt-3 rounded-xl p-3 text-[12px] text-text-secondary"
              style={{ background: '#1C1C28', border: '1px solid rgba(74,222,128,0.18)' }}>
              <div className="mb-1 text-[10px] font-bold uppercase tracking-wider text-success-text">Preview</div>
              Chave PIX: <span className="text-text-primary">contato@aixo.ai</span><br/>
              Titular: <span className="text-text-primary">AIXO Motel LTDA</span><br/>
              Valor: <span className="text-text-primary">R$ 280,00</span>
            </div>

            <button className="btn-primary mt-4">
              <Copy size={12} strokeWidth={1.8} /> Copiar código PIX
            </button>
          </Accordion>

          <Accordion
            icon={<BookOpen size={18} strokeWidth={1.6} />}
            title="Base de Conhecimento"
            description="O que a IA sabe responder sobre o motel"
          >
            <div className="flex flex-col gap-2.5">
              {[
                { cat: 'Suítes', color: '#60A5FA', t: 'Diferenças entre Hidro, Cromo e Luxo', d: 'Cada suíte tem uma estrutura específica. Inclui valores e diferenciais.' },
                { cat: 'Reservas', color: '#4ADE80', t: 'Política de reserva e cancelamento', d: 'Reservas mantidas por 30min após PIX confirmado. Cancelamento sem multa até 2h antes.' },
                { cat: 'Localização', color: '#FBBF24', t: 'Endereço e referências próximas', d: 'Av. das Palmeiras, 1200. 5min do shopping Plaza, com estacionamento coberto.' },
                { cat: 'Políticas', color: '#A78BFA', t: 'Regras gerais do motel', d: 'Permanência mínima 3h. Check-out até às 10h. Não aceitamos pets.' },
              ].map((k) => (
                <div key={k.t} className="flex items-center gap-4 rounded-xl p-3.5"
                  style={{ background: '#18181F', border: '1px solid var(--border-subtle)' }}>
                  <span className="inline-flex rounded-md px-2 py-0.5 text-[10px] font-semibold"
                    style={{ background: `${k.color}22`, color: k.color }}>{k.cat}</span>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-[13px] font-semibold text-text-primary">{k.t}</div>
                    <div className="truncate text-[11.5px] text-text-muted">{k.d}</div>
                  </div>
                  <Toggle defaultChecked size="sm" />
                  <IconBtn danger><Trash2 size={12} strokeWidth={1.7} /></IconBtn>
                </div>
              ))}
            </div>
            <DashedAdd>+ Adicionar conhecimento</DashedAdd>
          </Accordion>

          <Accordion
            icon={<CircleUser size={18} strokeWidth={1.6} />}
            title="Personalidade & Tom"
            description="Como a IA se apresenta e fala com os clientes"
          >
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Nome do agente" defaultValue="Assistente IA" />
              <div>
                <div className="section-label mb-2">Tom da conversa</div>
                <div className="flex gap-1.5">
                  {[
                    { k: 'Formal', e: '🎩' },
                    { k: 'Amigável', e: '😊' },
                    { k: 'Descontraído', e: '😄' },
                  ].map((t, i) => (
                    <button key={t.k}
                      className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-[12px] transition-all duration-150 ${
                        i === 1 ? 'text-white' : 'text-text-muted hover:text-text-secondary'
                      }`}
                      style={i === 1
                        ? { background: '#2563EB', boxShadow: '0 0 12px rgba(59,130,246,0.35)' }
                        : { background: '#18181F', border: '1px solid var(--border-subtle)' }}>
                      <span>{t.e}</span>{t.k}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-4">
              <TextArea
                label="Apresentação (1ª mensagem)"
                defaultValue="Olá! 👋 Sou o assistente da AIXO. Posso te ajudar com informações sobre suítes, valores e reservas."
                rows={2}
              />
            </div>
            <div className="mt-4 pt-4" style={{ borderTop: '1px solid var(--border-subtle)' }}>
              <ToggleRow title="Usar emojis nas respostas" desc="Torna a conversa mais leve e humana." defaultChecked />
            </div>
          </Accordion>

          <Accordion
            icon={<CalendarClock size={18} strokeWidth={1.6} />}
            title="Horário de Atendimento"
            description="Dias e horas em que a IA responde automaticamente"
          >
            <div className="text-[12.5px] text-text-secondary">
              Configure os horários por dia da semana. Fora desses períodos, o cliente recebe a mensagem de ausência.
            </div>
          </Accordion>

          <Accordion
            icon={<ArrowLeftRight size={18} strokeWidth={1.6} style={{ color: '#FBBF24' }} />}
            title="Regras de Transferência para Atendente"
            description="Quando a IA deve passar a conversa para um humano"
          >
            <p className="mb-4 text-[12.5px] text-text-secondary">
              A IA transfere automaticamente para um atendente quando as condições abaixo forem detectadas.
            </p>
            <div className="flex flex-col gap-3">
              {[
                { t: 'Cliente demonstra insatisfação', d: 'Detecta palavras como "cancelar", "absurdo", "péssimo".' },
                { t: 'Problemas com pagamento', d: 'Erros no PIX, comprovante não reconhecido.' },
                { t: 'Cliente pede atendente humano', d: 'Palavras-chave: "atendente", "pessoa real".' },
                { t: 'Pergunta muito complexa', d: 'Quando a base de conhecimento não tem correspondência.' },
              ].map((r) => (
                <div key={r.t} className="flex items-center gap-4 rounded-xl p-3.5"
                  style={{ background: '#18181F', border: '1px solid var(--border-subtle)' }}>
                  <div className="min-w-0 flex-1">
                    <div className="text-[13px] font-semibold text-text-primary">{r.t}</div>
                    <div className="mt-0.5 text-[11.5px] text-text-muted">{r.d}</div>
                  </div>
                  <Toggle defaultChecked />
                </div>
              ))}
            </div>
            <div className="mt-4">
              <TextArea
                label="Mensagem ao transferir"
                defaultValue="Vou te conectar com uma de nossas atendentes agora. Um momento! 🙋"
                rows={2}
              />
            </div>
          </Accordion>

          <Accordion
            icon={<Star size={18} strokeWidth={1.6} style={{ color: '#FBBF24' }} />}
            title="Avaliação de Atendimento"
            description="Solicitar nota ao final do atendimento"
          >
            <div className="text-[12.5px] text-text-secondary">
              Quando ativado, a IA pergunta ao cliente como foi a experiência após o encerramento da conversa.
            </div>
          </Accordion>
        </div>

        <div className="mt-8 flex flex-col items-stretch gap-3">
          <button className="btn-primary w-full py-3 text-[14px]">
            <Save size={16} strokeWidth={1.8} /> Salvar Configurações
          </button>
          <div className="text-center text-[11px] text-text-muted">
            Última alteração: Hoje às 14:22
          </div>
        </div>
      </div>
    </div>
  )
}

function Stepper({ label, defaultValue, suffix, hint }: { label: string; defaultValue: number; suffix?: string; hint?: string }) {
  const [v, setV] = useState(defaultValue)
  const [pulse, setPulse] = useState(0)
  const bump = (d: number) => { setV((x) => Math.max(0, x + d)); setPulse((p) => p + 1) }
  return (
    <div>
      <div className="mb-1.5 text-[12px] text-text-secondary">{label}</div>
      <div className="inline-flex overflow-hidden rounded-lg border"
        style={{ borderColor: 'var(--border-subtle)', background: '#1C1C28' }}>
        <button onClick={() => bump(-1)}
          className="flex h-9 w-9 items-center justify-center text-text-muted transition-colors hover:bg-[rgba(59,130,246,0.1)] hover:text-blue-light">
          <Minus size={13} strokeWidth={2} />
        </button>
        <div key={pulse} className="flex h-9 min-w-[70px] items-center justify-center px-3 text-[13px] font-semibold text-text-primary animate-[fadeUp_180ms_ease-out] tabular-nums">
          {v} {suffix}
        </div>
        <button onClick={() => bump(1)}
          className="flex h-9 w-9 items-center justify-center text-text-muted transition-colors hover:bg-[rgba(59,130,246,0.1)] hover:text-blue-light">
          <Plus size={13} strokeWidth={2} />
        </button>
      </div>
      {hint && <div className="mt-1.5 text-[11px] italic text-text-muted">{hint}</div>}
    </div>
  )
}

function ToggleRow({ title, desc, defaultChecked }: { title: string; desc: string; defaultChecked?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-xl p-3"
      style={{ background: '#18181F', border: '1px solid var(--border-subtle)' }}>
      <div className="min-w-0">
        <div className="text-[13px] font-semibold text-text-primary">{title}</div>
        <div className="text-[11.5px] text-text-muted">{desc}</div>
      </div>
      <Toggle defaultChecked={defaultChecked} />
    </div>
  )
}

function TextArea({ label, defaultValue, rows = 3, hint }: { label: string; defaultValue?: string; rows?: number; hint?: string }) {
  return (
    <div>
      <div className="mb-1.5 text-[12px] text-text-secondary">{label}</div>
      <textarea defaultValue={defaultValue} rows={rows} className="w-full resize-none rounded-lg p-3 text-[12.5px] leading-relaxed" />
      {hint && <div className="mt-1 text-[11px] italic text-text-muted">{hint}</div>}
    </div>
  )
}

function Field({ label, defaultValue }: { label: string; defaultValue?: string }) {
  return (
    <div>
      <div className="mb-1.5 text-[12px] text-text-secondary">{label}</div>
      <input defaultValue={defaultValue} className="w-full rounded-lg px-3 py-2 text-[12.5px]" />
    </div>
  )
}

function PixKeyInput() {
  const [show, setShow] = useState(false)
  return (
    <div>
      <div className="mb-1.5 text-[12px] text-text-secondary">Chave PIX</div>
      <div className="relative">
        <input type={show ? 'text' : 'password'} defaultValue="12.345.678/0001-99" className="w-full rounded-lg px-3 py-2 pr-10 text-[12.5px] font-mono" />
        <button onClick={() => setShow((v) => !v)}
          className="absolute right-2 top-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-md text-text-muted transition-colors hover:text-blue-light hover:bg-[rgba(59,130,246,0.1)]">
          {show ? <EyeOff size={14} strokeWidth={1.7} /> : <Eye size={14} strokeWidth={1.7} />}
        </button>
      </div>
    </div>
  )
}

function Bubble({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="rounded-xl rounded-bl-sm px-3 py-2 text-[12px]"
      style={{ background: '#1E3A5F', color: '#BFDBFE', width: 'fit-content', maxWidth: '85%' }}
    >
      {children}
    </div>
  )
}
function Dash() {
  return (
    <div className="my-1.5 flex items-center gap-2 pl-1 text-[10px] text-text-muted">
      <span className="h-px flex-1" style={{ background: 'repeating-linear-gradient(90deg, #64748B 0 3px, transparent 3px 6px)' }} />
      2s
      <span className="h-px flex-1" style={{ background: 'repeating-linear-gradient(90deg, #64748B 0 3px, transparent 3px 6px)' }} />
    </div>
  )
}

function IconBtn({ children, danger }: { children: React.ReactNode; danger?: boolean }) {
  return (
    <button
      className={`flex h-7 w-7 items-center justify-center rounded-md border transition-colors ${
        danger ? 'text-error-text/80 hover:text-error-text hover:border-error-text/40' : 'text-text-muted hover:text-blue-light hover:border-blue-light/40'
      }`}
      style={{ borderColor: 'var(--border-subtle)', background: '#111116' }}
    >
      {children}
    </button>
  )
}

function DashedAdd({ children }: { children: React.ReactNode }) {
  return (
    <button
      className="mt-3 w-full rounded-xl border border-dashed py-3 text-[12.5px] font-semibold text-blue-light transition-all hover:-translate-y-[1px] hover:bg-[rgba(59,130,246,0.05)]"
      style={{ borderColor: 'rgba(59,130,246,0.35)' }}
    >
      {children}
    </button>
  )
}
