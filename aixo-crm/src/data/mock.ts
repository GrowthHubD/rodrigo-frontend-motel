export type Attendant = {
  id: string
  name: string
  initials: string
  color: string
  atendimentos: number
  conversoes: number
  taxa: number
  tempoAtend: string
  primRes: string
  primResLevel: 'fast' | 'mid' | 'slow'
  rank: number
  badge: 'Top' | 'Bom' | 'Regular'
}

export const attendants: Attendant[] = [
  { id: 'a1', name: 'Ana Souza', initials: 'AS', color: '#60A5FA', atendimentos: 142, conversoes: 98, taxa: 69, tempoAtend: '32min', primRes: '2.1min', primResLevel: 'fast', rank: 1, badge: 'Top' },
  { id: 'a2', name: 'Fernanda Lima', initials: 'FL', color: '#818CF8', atendimentos: 128, conversoes: 82, taxa: 64, tempoAtend: '36min', primRes: '2.8min', primResLevel: 'fast', rank: 2, badge: 'Top' },
  { id: 'a3', name: 'Carlos Mendes', initials: 'CM', color: '#22D3EE', atendimentos: 115, conversoes: 71, taxa: 62, tempoAtend: '41min', primRes: '3.5min', primResLevel: 'mid', rank: 3, badge: 'Top' },
  { id: 'a4', name: 'Juliana Alves', initials: 'JA', color: '#F472B6', atendimentos: 108, conversoes: 65, taxa: 60, tempoAtend: '39min', primRes: '3.9min', primResLevel: 'mid', rank: 4, badge: 'Bom' },
  { id: 'a5', name: 'Rafael Costa', initials: 'RC', color: '#FBBF24', atendimentos: 97, conversoes: 58, taxa: 60, tempoAtend: '42min', primRes: '4.1min', primResLevel: 'mid', rank: 5, badge: 'Bom' },
  { id: 'a6', name: 'Mariana Santos', initials: 'MS', color: '#4ADE80', atendimentos: 89, conversoes: 50, taxa: 56, tempoAtend: '45min', primRes: '5.2min', primResLevel: 'slow', rank: 6, badge: 'Bom' },
  { id: 'a7', name: 'Bruno Ferreira', initials: 'BF', color: '#F87171', atendimentos: 84, conversoes: 44, taxa: 52, tempoAtend: '48min', primRes: '6.1min', primResLevel: 'slow', rank: 7, badge: 'Regular' },
  { id: 'a8', name: 'Diego Oliveira', initials: 'DO', color: '#A78BFA', atendimentos: 84, conversoes: 42, taxa: 50, tempoAtend: '51min', primRes: '6.4min', primResLevel: 'slow', rank: 8, badge: 'Regular' },
]

export type Channel = {
  id: string
  name: string
  color: string
  leads: number
  novos: number
  atendendo: number
  convertidos: number
  conversao: number
}

export const channels: Channel[] = [
  { id: 'meta',    name: 'Meta Ads',   color: '#60A5FA', leads: 312, novos: 41, atendendo: 62, convertidos: 209, conversao: 69 },
  { id: 'google',  name: 'Google Ads', color: '#3B82F6', leads: 265, novos: 32, atendendo: 54, convertidos: 169, conversao: 64 },
  { id: 'whats',   name: 'WhatsApp',   color: '#22C55E', leads: 198, novos: 24, atendendo: 38, convertidos: 121, conversao: 61 },
  { id: 'ind',     name: 'Indicação',  color: '#A78BFA', leads: 128, novos: 14, atendendo: 22, convertidos: 100, conversao: 78 },
  { id: 'org',     name: 'Orgânico',   color: '#94A3B8', leads: 96,  novos: 10, atendendo: 20, convertidos: 55,  conversao: 57 },
  { id: 'tiktok',  name: 'TikTok',     color: '#F472B6', leads: 64,  novos: 8,  atendendo: 14, convertidos: 32,  conversao: 50 },
]

export const leadsTimeline = [
  { date: '11/03', total: 34, concluidos: 18, atendimento: 10 },
  { date: '15/03', total: 42, concluidos: 23, atendimento: 13 },
  { date: '19/03', total: 48, concluidos: 28, atendimento: 14 },
  { date: '23/03', total: 55, concluidos: 32, atendimento: 17 },
  { date: '27/03', total: 61, concluidos: 38, atendimento: 18 },
  { date: '31/03', total: 72, concluidos: 45, atendimento: 21 },
  { date: '05/04', total: 85, concluidos: 54, atendimento: 24 },
]

export const hourlyFlow = [
  { hour: '00h', v: 4 }, { hour: '02h', v: 2 }, { hour: '04h', v: 1 },
  { hour: '06h', v: 3 }, { hour: '08h', v: 9 }, { hour: '10h', v: 22 },
  { hour: '12h', v: 28 }, { hour: '14h', v: 31 }, { hour: '16h', v: 34 },
  { hour: '18h', v: 38 }, { hour: '20h', v: 29 }, { hour: '22h', v: 14 },
]

export type AtendimentoRow = {
  id: string
  lead: string
  phone: string
  status: 'novo' | 'atendimento' | 'concluido' | 'perdido'
  atendente: string | null
  canal: { name: string; color: string }
  etiqueta: string
  duracao: string
  data: string
}

export const atendimentos: AtendimentoRow[] = [
  { id: '1',  lead: 'Ricardo Pereira',     phone: '+55 11 98421-3312', status: 'novo',        atendente: null,              canal: { name: 'Meta Ads',   color: '#60A5FA' }, etiqueta: 'Interessado',         duracao: '—',      data: '09/04 14:22' },
  { id: '2',  lead: 'Amanda Silva',        phone: '+55 21 97712-4471', status: 'atendimento', atendente: 'Ana Souza',       canal: { name: 'Google Ads', color: '#3B82F6' }, etiqueta: 'Proposta Enviada',    duracao: '18min',  data: '09/04 13:48' },
  { id: '3',  lead: 'Gabriel Ramos',       phone: '+55 11 99118-2233', status: 'concluido',   atendente: 'Fernanda Lima',   canal: { name: 'WhatsApp',   color: '#22C55E' }, etiqueta: 'Negócio Fechado',     duracao: '42min',  data: '09/04 12:05' },
  { id: '4',  lead: 'Beatriz Souza',       phone: '+55 31 98855-1012', status: 'atendimento', atendente: 'Carlos Mendes',   canal: { name: 'Indicação',  color: '#A78BFA' }, etiqueta: 'Aguardando Retorno',  duracao: '07min',  data: '09/04 11:34' },
  { id: '5',  lead: 'Matheus Lima',        phone: '+55 11 99440-1190', status: 'novo',        atendente: null,              canal: { name: 'TikTok',     color: '#F472B6' }, etiqueta: 'Interessado',         duracao: '—',      data: '09/04 10:58' },
  { id: '6',  lead: 'Carolina Dias',       phone: '+55 47 99003-7788', status: 'concluido',   atendente: 'Juliana Alves',   canal: { name: 'Meta Ads',   color: '#60A5FA' }, etiqueta: 'Negócio Fechado',     duracao: '55min',  data: '09/04 09:22' },
  { id: '7',  lead: 'Henrique Borges',     phone: '+55 85 98412-0099', status: 'perdido',     atendente: 'Rafael Costa',    canal: { name: 'Orgânico',   color: '#94A3B8' }, etiqueta: 'Sem Interesse',       duracao: '12min',  data: '08/04 22:10' },
  { id: '8',  lead: 'Larissa Moreira',     phone: '+55 11 97055-3141', status: 'concluido',   atendente: 'Mariana Santos',  canal: { name: 'Google Ads', color: '#3B82F6' }, etiqueta: 'Negócio Fechado',     duracao: '33min',  data: '08/04 19:45' },
  { id: '9',  lead: 'Felipe Andrade',      phone: '+55 11 99882-5520', status: 'atendimento', atendente: 'Bruno Ferreira',  canal: { name: 'WhatsApp',   color: '#22C55E' }, etiqueta: 'Proposta Enviada',    duracao: '28min',  data: '08/04 18:30' },
  { id: '10', lead: 'Juliana Carvalho',    phone: '+55 21 99600-7742', status: 'concluido',   atendente: 'Diego Oliveira',  canal: { name: 'Indicação',  color: '#A78BFA' }, etiqueta: 'Negócio Fechado',     duracao: '39min',  data: '08/04 17:12' },
  { id: '11', lead: 'André Nogueira',      phone: '+55 51 98115-4433', status: 'novo',        atendente: null,              canal: { name: 'Meta Ads',   color: '#60A5FA' }, etiqueta: 'Interessado',         duracao: '—',      data: '08/04 16:05' },
  { id: '12', lead: 'Priscila Duarte',     phone: '+55 11 99330-6618', status: 'atendimento', atendente: 'Ana Souza',       canal: { name: 'Google Ads', color: '#3B82F6' }, etiqueta: 'Aguardando Retorno',  duracao: '14min',  data: '08/04 15:28' },
]

export type KanbanLead = {
  id: string
  name: string
  initials: string
  color: string
  phone: string
  message: string
  channel: 'WA' | 'IG'
  connection: string
  assignee: 'IA' | string | 'Aguardando'
  timerMin: number
  unread?: boolean
  queue: 'novos' | 'prioridade' | 'urgencia' | 'respondidos'
}

export const kanbanLeads: KanbanLead[] = [
  { id: 'k1',  name: 'Fernanda Rocha',   initials: 'FR', color: '#60A5FA', phone: '+55 11 98421-1122', message: 'Oi, tudo bem? Queria saber se vocês têm suíte com hidro disponível hoje à noite.', channel: 'WA', connection: 'WhatsApp Principal', assignee: 'IA', timerMin: 3,   unread: true, queue: 'novos' },
  { id: 'k2',  name: 'Thiago Sanches',   initials: 'TS', color: '#22D3EE', phone: '+55 11 99887-4401', message: 'Boa tarde! Qual o valor da diária de fim de semana?',                                        channel: 'IG', connection: 'Instagram Oficial', assignee: 'IA', timerMin: 7,   unread: true, queue: 'novos' },
  { id: 'k3',  name: 'Paula Gomes',      initials: 'PG', color: '#F472B6', phone: '+55 21 97012-8899', message: 'Olá, podem me enviar as fotos das suítes premium?',                                           channel: 'WA', connection: 'WhatsApp Vendas',    assignee: 'IA', timerMin: 12,  unread: true, queue: 'novos' },
  { id: 'k4',  name: 'Rafael Teixeira',  initials: 'RT', color: '#A78BFA', phone: '+55 11 98760-5521', message: 'Fala aí! Posso fazer reserva para amanhã?',                                                   channel: 'WA', connection: 'WhatsApp Principal', assignee: 'IA', timerMin: 18,                queue: 'novos' },
  { id: 'k5',  name: 'Camila Duarte',    initials: 'CD', color: '#FBBF24', phone: '+55 11 97211-0098', message: 'Quero saber as formas de pagamento.',                                                         channel: 'IG', connection: 'Instagram Oficial', assignee: 'IA', timerMin: 24,                queue: 'novos' },

  { id: 'k6',  name: 'Lucas Martins',    initials: 'LM', color: '#60A5FA', phone: '+55 11 99220-1156', message: 'Preciso urgentemente do código PIX, já confirmei a reserva.',                                 channel: 'WA', connection: 'WhatsApp Principal', assignee: 'Ana Souza',     timerMin: 45,  unread: true, queue: 'prioridade' },
  { id: 'k7',  name: 'Isabela Faria',    initials: 'IF', color: '#818CF8', phone: '+55 21 98812-3301', message: 'Vocês têm algum pacote para aniversário?',                                                    channel: 'IG', connection: 'Instagram Oficial', assignee: 'IA',             timerMin: 52,                queue: 'prioridade' },
  { id: 'k8',  name: 'Daniel Prado',     initials: 'DP', color: '#4ADE80', phone: '+55 11 98844-7721', message: 'Estou com problema no PIX, pode me ajudar?',                                                  channel: 'WA', connection: 'WhatsApp Vendas',    assignee: 'Carlos Mendes', timerMin: 61,  unread: true, queue: 'prioridade' },
  { id: 'k9',  name: 'Natália Ribeiro',  initials: 'NR', color: '#F472B6', phone: '+55 11 99550-2388', message: 'Oi, qual o horário de check-in? Minha chegada vai ser tarde.',                                channel: 'WA', connection: 'WhatsApp Principal', assignee: 'IA',             timerMin: 78,                queue: 'prioridade' },

  { id: 'k10', name: 'Eduardo Nunes',    initials: 'EN', color: '#F87171', phone: '+55 11 99001-2277', message: 'ISSO É ABSURDO, quero cancelar minha reserva AGORA.',                                         channel: 'WA', connection: 'WhatsApp Principal', assignee: 'Fernanda Lima', timerMin: 115, unread: true, queue: 'urgencia' },
  { id: 'k11', name: 'Sabrina Campos',   initials: 'SC', color: '#F87171', phone: '+55 21 98877-0012', message: 'Ninguém me responde há 2 horas, péssimo atendimento!',                                        channel: 'IG', connection: 'Instagram Oficial', assignee: 'Juliana Alves', timerMin: 128, unread: true, queue: 'urgencia' },
  { id: 'k12', name: 'Vitor Mello',      initials: 'VM', color: '#F87171', phone: '+55 11 97744-9911', message: 'Quero atendente humano, NÃO quero falar com robô.',                                           channel: 'WA', connection: 'WhatsApp Vendas',    assignee: 'Rafael Costa',  timerMin: 142, unread: true, queue: 'urgencia' },

  { id: 'k13', name: 'Jéssica Lopes',    initials: 'JL', color: '#94A3B8', phone: '+55 11 99884-2123', message: 'Tudo certo, vou pensar e retorno.',                                                            channel: 'WA', connection: 'WhatsApp Principal', assignee: 'Aguardando',     timerMin: 200, queue: 'respondidos' },
  { id: 'k14', name: 'Márcio Gomes',     initials: 'MG', color: '#94A3B8', phone: '+55 11 97788-1155', message: 'Perfeito, muito obrigado!',                                                                    channel: 'IG', connection: 'Instagram Oficial', assignee: 'Aguardando',     timerMin: 240, queue: 'respondidos' },
  { id: 'k15', name: 'Letícia Souza',    initials: 'LS', color: '#94A3B8', phone: '+55 21 99221-5544', message: 'Confirmado! Chego às 22h.',                                                                    channel: 'WA', connection: 'WhatsApp Vendas',    assignee: 'Aguardando',     timerMin: 320, queue: 'respondidos' },
]

export type ScheduledMsg = {
  id: string
  name: string
  initials: string
  color: string
  phone: string
  channel: 'WA' | 'IG'
  sender: 'IA' | string
  dateLabel: string
  whenHint: string
  status: 'pendente' | 'enviado' | 'cancelado'
  message: string
  note?: string
}

export const scheduled: ScheduledMsg[] = [
  { id: 's1', name: 'Fernanda Rocha', initials: 'FR', color: '#60A5FA', phone: '+55 11 98421-1122', channel: 'WA', sender: 'IA', dateLabel: '09/04/2026 às 14:40', whenHint: 'Em 14min', status: 'pendente', message: 'Oi Fernanda! Passando só pra lembrar que sua reserva é daqui a pouco. Qualquer coisa, estou por aqui! 🙋', note: 'Cliente disse: "Pode me lembrar mais perto da hora, por favor"' },
  { id: 's2', name: 'Thiago Sanches', initials: 'TS', color: '#22D3EE', phone: '+55 11 99887-4401', channel: 'IG', sender: 'Ana Souza', dateLabel: '09/04/2026 às 16:00', whenHint: 'Em 1h 34min', status: 'pendente', message: 'Oi Thiago! Separei algumas opções de suíte para fim de semana. Posso te mandar?', note: 'Atendente agendou follow-up após primeira conversa' },
  { id: 's3', name: 'Paula Gomes', initials: 'PG', color: '#F472B6', phone: '+55 21 97012-8899', channel: 'WA', sender: 'IA', dateLabel: '10/04/2026 às 10:00', whenHint: 'Amanhã', status: 'pendente', message: 'Bom dia Paula! Hoje é o dia da sua reserva. Podemos confirmar horário de chegada?' },
  { id: 's4', name: 'Rafael Teixeira', initials: 'RT', color: '#A78BFA', phone: '+55 11 98760-5521', channel: 'WA', sender: 'IA', dateLabel: '10/04/2026 às 19:30', whenHint: 'Amanhã à noite', status: 'pendente', message: 'Rafael, sua suíte já está separada. PIX liberado até 19h para garantir o valor promocional.' },
  { id: 's5', name: 'Camila Duarte', initials: 'CD', color: '#FBBF24', phone: '+55 11 97211-0098', channel: 'IG', sender: 'IA', dateLabel: '09/04/2026 às 12:15', whenHint: 'Enviado há cerca de 2 horas', status: 'enviado', message: 'Oi Camila! Obrigado pelo pagamento. Sua reserva está confirmada. ✨' },
  { id: 's6', name: 'Lucas Martins', initials: 'LM', color: '#60A5FA', phone: '+55 11 99220-1156', channel: 'WA', sender: 'Ana Souza', dateLabel: '09/04/2026 às 09:30', whenHint: 'Enviado há cerca de 5 horas', status: 'enviado', message: 'Lucas, bom dia! Segue o código PIX atualizado. Qualquer problema, me chama direto aqui.' },
]

export type Connection = {
  id: string
  name: string
  phone?: string
  handle?: string
  type: 'WA' | 'IG'
  status: 'conectado' | 'desconectado' | 'aguardando'
  lastActivity: string
  messagesToday: number
  needsAuth?: boolean
}

export const connections: Connection[] = [
  { id: 'c1', name: 'WhatsApp Principal', phone: '+55 11 99000-1100', type: 'WA', status: 'conectado', lastActivity: 'há 2min', messagesToday: 142 },
  { id: 'c2', name: 'WhatsApp Vendas', phone: '+55 11 99220-4400', type: 'WA', status: 'conectado', lastActivity: 'há 18min', messagesToday: 87 },
  { id: 'c3', name: 'WhatsApp Suporte', phone: '+55 11 98855-7788', type: 'WA', status: 'desconectado', lastActivity: 'há 2h', messagesToday: 0 },
  { id: 'c4', name: 'Instagram Oficial', handle: '@motelaixo', type: 'IG', status: 'conectado', lastActivity: 'há 5min', messagesToday: 64 },
  { id: 'c5', name: 'Instagram Marketing', handle: '@aixo.experience', type: 'IG', status: 'aguardando', lastActivity: 'há 22min', messagesToday: 0, needsAuth: true },
]
