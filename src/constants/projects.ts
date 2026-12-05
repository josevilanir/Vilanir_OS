export type ProjectOrigin = 'client' | 'personal' | 'training'

export type ProjectPurpose =
  | 'management'
  | 'landing'
  | 'apps'
  | 'mobile'
  | 'tooling'
  | 'labs'

export type ProjectVisibility = 'public' | 'private' | 'opensource'

export interface ProjectTheme {
  folderColor: string
  borderColor: string
  shadowColor: string
  glowBg: string
}

export interface Project {
  id: string
  name: string
  description: string
  stack: readonly string[]
  origin: ProjectOrigin
  purpose: ProjectPurpose
  visibility: ProjectVisibility
  theme: ProjectTheme
  github?: string
  demo?: string
}

export interface OriginMeta {
  id: ProjectOrigin
  label: string
}

export interface PurposeMeta {
  id: ProjectPurpose
  label: string
  shortLabel: string
}

export const PROJECT_ORIGINS: readonly OriginMeta[] = [
  { id: 'client', label: 'Clientes / PRD' },
  { id: 'personal', label: 'Pessoais' },
  { id: 'training', label: 'Treinamento' },
]

export const ORIGIN_LABEL: Record<ProjectOrigin, string> = {
  client: 'Cliente / PRD',
  personal: 'Pessoal',
  training: 'Treinamento',
}

export const PROJECT_PURPOSES: readonly PurposeMeta[] = [
  { id: 'management', label: 'Sistemas & Gestão', shortLabel: 'Gestão' },
  { id: 'landing', label: 'Landing Pages', shortLabel: 'Landings' },
  { id: 'apps', label: 'Apps & Produtos', shortLabel: 'Apps' },
  { id: 'mobile', label: 'Mobile', shortLabel: 'Mobile' },
  { id: 'tooling', label: 'Automação & OS', shortLabel: 'Ferramentas' },
  { id: 'labs', label: 'Labs & Prática', shortLabel: 'Labs' },
]

export const PURPOSE_LABEL: Record<ProjectPurpose, string> = {
  management: 'Sistemas & Gestão',
  landing: 'Landing Pages',
  apps: 'Apps & Produtos',
  mobile: 'Mobile',
  tooling: 'Automação & OS',
  labs: 'Labs & Prática',
}

export const VISIBILITY_LABEL: Record<ProjectVisibility, string> = {
  public: 'Público',
  private: 'Privado',
  opensource: 'Open Source',
}

const THEMES = {
  red: {
    folderColor: 'text-red-400',
    borderColor: 'border-red-500/50',
    shadowColor: '0 0 20px rgba(239,68,68,0.28)',
    glowBg: 'rgba(239,68,68,0.06)',
  },
  indigo: {
    folderColor: 'text-indigo-400',
    borderColor: 'border-indigo-500/50',
    shadowColor: '0 0 20px rgba(99,102,241,0.28)',
    glowBg: 'rgba(99,102,241,0.06)',
  },
  emerald: {
    folderColor: 'text-emerald-400',
    borderColor: 'border-emerald-500/50',
    shadowColor: '0 0 20px rgba(16,185,129,0.28)',
    glowBg: 'rgba(16,185,129,0.06)',
  },
  blue: {
    folderColor: 'text-blue-400',
    borderColor: 'border-blue-500/50',
    shadowColor: '0 0 20px rgba(59,130,246,0.28)',
    glowBg: 'rgba(59,130,246,0.06)',
  },
  violet: {
    folderColor: 'text-violet-400',
    borderColor: 'border-violet-500/50',
    shadowColor: '0 0 20px rgba(139,92,246,0.28)',
    glowBg: 'rgba(139,92,246,0.06)',
  },
  cyan: {
    folderColor: 'text-cyan-400',
    borderColor: 'border-cyan-500/50',
    shadowColor: '0 0 20px rgba(6,182,212,0.28)',
    glowBg: 'rgba(6,182,212,0.06)',
  },
  sky: {
    folderColor: 'text-sky-400',
    borderColor: 'border-sky-500/50',
    shadowColor: '0 0 20px rgba(14,165,233,0.28)',
    glowBg: 'rgba(14,165,233,0.06)',
  },
  orange: {
    folderColor: 'text-orange-400',
    borderColor: 'border-orange-500/50',
    shadowColor: '0 0 20px rgba(249,115,22,0.28)',
    glowBg: 'rgba(249,115,22,0.06)',
  },
  rose: {
    folderColor: 'text-rose-400',
    borderColor: 'border-rose-500/50',
    shadowColor: '0 0 20px rgba(244,63,94,0.28)',
    glowBg: 'rgba(244,63,94,0.06)',
  },
  amber: {
    folderColor: 'text-amber-400',
    borderColor: 'border-amber-500/50',
    shadowColor: '0 0 20px rgba(245,158,11,0.28)',
    glowBg: 'rgba(245,158,11,0.06)',
  },
  pink: {
    folderColor: 'text-pink-400',
    borderColor: 'border-pink-500/50',
    shadowColor: '0 0 20px rgba(236,72,153,0.28)',
    glowBg: 'rgba(236,72,153,0.06)',
  },
  teal: {
    folderColor: 'text-teal-400',
    borderColor: 'border-teal-500/50',
    shadowColor: '0 0 20px rgba(20,184,166,0.28)',
    glowBg: 'rgba(20,184,166,0.06)',
  },
} as const

export const PROJECTS: readonly Project[] = [
  // ── Clientes / PRD ────────────────────────────────────────────
  {
    id: 'double-hub',
    name: 'Double Hub',
    description:
      'Sistema de gestão interna para agência de marketing. Centraliza carteira de clientes com termômetro de saúde automático, produção em Kanban e calendário editorial, aprovação externa por link público, financeiro com comissão por entrega, Google Workspace e dashboards exportáveis em PDF/XLSX.',
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'Prisma', 'PostgreSQL', 'BullMQ', 'Redis', 'Zod'],
    origin: 'client',
    purpose: 'management',
    visibility: 'private',
    theme: THEMES.indigo,
    demo: 'https://doublehub.vercel.app',
  },
  {
    id: 'olimpiadas-ibb',
    name: 'Olimpíadas IBB',
    description:
      'Sistema de gestão de inscrições esportivas desenvolvido como freelancer para a Igreja Batista Bereana, com fluxo de dados customizado, dashboard administrativo e emissão automática de comprovantes.',
    stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Prisma', 'jsPDF'],
    origin: 'client',
    purpose: 'management',
    visibility: 'public',
    theme: THEMES.emerald,
    github: 'https://github.com/josevilanir/olimpiedas_Ibb_Forms',
    demo: 'https://www.olimpiadasibb.com.br/',
  },
  {
    id: 'run-force',
    name: 'RunForce Team',
    description:
      'Assessoria esportiva de corrida focada em evolução diária com treinos inteligentes, estratégia e acompanhamento de performance.',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind'],
    origin: 'client',
    purpose: 'landing',
    visibility: 'public',
    theme: THEMES.red,
    github: 'https://github.com/josevilanir/RunForce',
    demo: 'https://run-force.vercel.app/',
  },
  {
    id: 'adalberto-page',
    name: 'Dr. Adalberto Interaminense',
    description:
      'Landing page institucional e de conversão para urologia reconstrutora e robótica em Recife/PE, com animações fluidas, validação Zod e suíte de testes Vitest.',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind', 'Framer Motion', 'Zod', 'Vitest'],
    origin: 'client',
    purpose: 'landing',
    visibility: 'private',
    theme: THEMES.sky,
    demo: 'https://adalberto-page.vercel.app',
  },
  {
    id: 'braz-page',
    name: 'Dr. Antonio Braz',
    description:
      'Landing page médica de conversão desenvolvida em Next.js seguindo diretrizes de publicidade médica (CFM), com foco em performance, clareza e agendamento.',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind', 'Framer Motion', 'Zod', 'Vitest'],
    origin: 'client',
    purpose: 'landing',
    visibility: 'private',
    theme: THEMES.blue,
    demo: 'https://braz-page.vercel.app',
  },
  {
    id: 'evilly-brownies',
    name: 'Evilly Brownies',
    description:
      'Site institucional para confeitaria artesanal com cardápio interativo, identidade visual dedicada e fluxo simplificado de pedidos.',
    stack: ['Next.js', 'JavaScript', 'CSS'],
    origin: 'client',
    purpose: 'landing',
    visibility: 'public',
    theme: THEMES.amber,
    github: 'https://github.com/josevilanir/EvillyBrownies',
    demo: 'https://evilly-brownies.vercel.app/',
  },
  {
    id: 'nota-swift-submit',
    name: 'Nota Swift Submit',
    description:
      'Aplicação full-stack para submissão de notas fiscais com validação de formulário via Zod e envio automatizado por e-mail usando API Express e Nodemailer.',
    stack: ['React', 'TypeScript', 'Vite', 'Express', 'Nodemailer', 'Zod'],
    origin: 'client',
    purpose: 'management',
    visibility: 'private',
    theme: THEMES.teal,
  },

  // ── Pessoais ──────────────────────────────────────────────────
  {
    id: 'salesapple',
    name: 'SalesApple',
    description:
      'Landing institucional de revenda Apple desenhada para transmitir credibilidade e conduzir visitantes diretamente ao atendimento consultivo via WhatsApp.',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind', 'Framer Motion'],
    origin: 'personal',
    purpose: 'landing',
    visibility: 'private',
    theme: THEMES.cyan,
    demo: 'https://salesapple-kappa.vercel.app',
  },
  {
    id: 'sdr-crm',
    name: 'SDR CRM + AI',
    description:
      'Plataforma avançada para equipes de Pré-Vendas com hiper-personalização via IA (Gemini), funil Kanban e gestão de leads em escala.',
    stack: ['React', 'TypeScript', 'Supabase', 'Gemini AI', 'Tailwind'],
    origin: 'personal',
    purpose: 'management',
    visibility: 'public',
    theme: THEMES.violet,
    github: 'https://github.com/josevilanir/SDR-CRM',
    demo: 'https://sdr-crm-cyan.vercel.app/login',
  },
  {
    id: 'vilanir-os',
    name: 'Vilanir OS',
    description:
      'Este portfólio. Simulação interativa de sistema operacional desktop no navegador com glassmorphism, janelas arrastáveis e apps integrados.',
    stack: ['Next.js', 'TypeScript', 'Zustand', 'Tailwind', 'react-rnd'],
    origin: 'personal',
    purpose: 'apps',
    visibility: 'public',
    theme: THEMES.emerald,
    github: 'https://github.com/josevilanir/Vilanir_OS',
  },
  {
    id: 'vila-fi',
    name: 'Vila Fi',
    description:
      'Hub web imersivo de foco que combina rádio lo-fi, camadas de sons atmosféricos e vídeos de fundo reativos que mudam conforme os áudios ativos.',
    stack: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'Stripe', 'Howler', 'Framer Motion'],
    origin: 'personal',
    purpose: 'apps',
    visibility: 'public',
    theme: THEMES.violet,
    github: 'https://github.com/josevilanir/vila_fi',
    demo: 'https://vila-fi.vercel.app',
  },
  {
    id: 'vilevy',
    name: 'Vilevy',
    description:
      'Galeria full-stack de fotos com álbuns personalizáveis, definição de capa, busca por legenda/descrição e uploads persistentes em disco.',
    stack: ['React', 'TypeScript', 'Vite', 'Node.js', 'PostgreSQL', 'Docker'],
    origin: 'personal',
    purpose: 'apps',
    visibility: 'public',
    theme: THEMES.pink,
    github: 'https://github.com/josevilanir/Vilevy',
    demo: 'https://vilevy.vercel.app',
  },
  {
    id: 'mural-oracao',
    name: 'Mural de Oração',
    description:
      'Plataforma web para comunidades compartilharem pedidos de oração, com autenticação, feed em tempo real e moderação.',
    stack: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL'],
    origin: 'personal',
    purpose: 'apps',
    visibility: 'public',
    theme: THEMES.indigo,
    github: 'https://github.com/josevilanir/mural-de-oracao',
    demo: 'https://mural-de-oracao-two.vercel.app/',
  },
  {
    id: 'jukebox',
    name: 'Jukebox',
    description:
      'App de música colaborativa em tempo real com ActionCable, zero Redis e zero React — arquitetura Rails 8 full Postgres.',
    stack: ['Ruby on Rails', 'PostgreSQL', 'Hotwire', 'Tailwind', 'Docker'],
    origin: 'personal',
    purpose: 'apps',
    visibility: 'public',
    theme: THEMES.orange,
    github: 'https://github.com/josevilanir/jukebox',
    demo: 'https://jukebox-app.fly.dev',
  },
  {
    id: 'comic-creator',
    name: 'Manga Creator',
    description:
      'Plataforma full-stack para download, organização e leitura de mangás com biblioteca pessoal e autenticação JWT multi-usuário.',
    stack: ['Python', 'Flask', 'JavaScript', 'Docker'],
    origin: 'personal',
    purpose: 'apps',
    visibility: 'public',
    theme: THEMES.rose,
    github: 'https://github.com/josevilanir/Comic_Creator',
    demo: 'https://mangacreator.netlify.app',
  },
  {
    id: 'gym-tracker',
    name: 'Gym Tracker',
    description:
      'App mobile para rastreamento de treinos, séries e evolução física com interface fluida e arquitetura offline-first.',
    stack: ['Flutter', 'Dart', 'SQLite'],
    origin: 'personal',
    purpose: 'mobile',
    visibility: 'public',
    theme: THEMES.blue,
    github: 'https://github.com/josevilanir/gym_tracker',
  },
  {
    id: 'claude-kit',
    name: 'claude-kit',
    description:
      'Ambiente versionado de engenharia com IA: biblioteca modular de skills, agents, rules e hooks com instalação por projeto sob demanda, reduzindo o custo fixo de contexto.',
    stack: ['JavaScript', 'TypeScript', 'Python', 'Shell'],
    origin: 'personal',
    purpose: 'tooling',
    visibility: 'private',
    theme: THEMES.emerald,
  },
  {
    id: 'marvin',
    name: 'Marvin',
    description:
      'Assistente de voz pessoal com reconhecimento de fala, automação de sistema e integrações com Spotify, YouTube e WhatsApp.',
    stack: ['Python', 'SpeechRecognition', 'Selenium', 'Spotify API'],
    origin: 'personal',
    purpose: 'tooling',
    visibility: 'public',
    theme: THEMES.sky,
    github: 'https://github.com/josevilanir/Marvin',
  },
  {
    id: 'tormenta20',
    name: 'Tormenta20 (Contribuição)',
    description:
      'Contribuições open-source na biblioteca Ruby/Node de dados do RPG brasileiro Tormenta20, incluindo itens mágicos, poções, regra de cap de PM e correções de escolas de magia.',
    stack: ['Ruby', 'TypeScript', 'Node.js'],
    origin: 'personal',
    purpose: 'tooling',
    visibility: 'opensource',
    theme: THEMES.red,
    github: 'https://github.com/josevilanir/tormenta20',
  },
  {
    id: 'vilanamento',
    name: 'Vilanamento',
    description:
      'Sistema desktop de controle de estacionamento construído em Python com interface gráfica, persistência em SQLite e módulo de exportação de relatórios.',
    stack: ['Python', 'SQLite'],
    origin: 'personal',
    purpose: 'management',
    visibility: 'public',
    theme: THEMES.amber,
    github: 'https://github.com/josevilanir/Vilanamento',
  },
  {
    id: 'leitor-pdf-python',
    name: 'Divisor de PDF de Cifras',
    description:
      'Script utilitário em Python que analisa um PDF consolidado de cifras musicais e gera arquivos PDF individuais nomeados pelo título de cada música.',
    stack: ['Python'],
    origin: 'personal',
    purpose: 'tooling',
    visibility: 'public',
    theme: THEMES.amber,
    github: 'https://github.com/josevilanir/Leitor-PDF-python',
  },

  // ── Treinamento ───────────────────────────────────────────────
  {
    id: 'codeminer42',
    name: 'Movie Night',
    description:
      'App full-stack criado na Imersão CodeMiner42 para grupos decidirem qual filme assistir juntos. O host cria a sala, convidados entram por código, sugerem títulos e o vencedor é sorteado.',
    stack: ['React', 'Node.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Redis'],
    origin: 'training',
    purpose: 'apps',
    visibility: 'public',
    theme: THEMES.cyan,
    github: 'https://github.com/josevilanir/ImersaoCodeMiner42',
    demo: 'https://imersao-codeminer42.vercel.app/',
  },
  {
    id: 'log-tecnologia-copa',
    name: 'Desafio Copa — ASP.NET',
    description:
      'Projeto de treinamento corporativo em ASP.NET Web Pages com módulo de autenticação, gestão de times, jogadores e jogos, além de relatórios de artilharia e classificação.',
    stack: ['C#', 'ASP.NET', 'SQL Server'],
    origin: 'training',
    purpose: 'labs',
    visibility: 'private',
    theme: THEMES.teal,
  },
  {
    id: 'log-tecnologia-api',
    name: 'API Copa do Mundo (.NET)',
    description:
      'API de treinamento em C# / .NET estruturada em camadas (Application, Infrastructure e Web) integrada a stored procedures em SQL Server.',
    stack: ['C#', '.NET', 'SQL Server'],
    origin: 'training',
    purpose: 'labs',
    visibility: 'private',
    theme: THEMES.indigo,
  },
  {
    id: 'angular-task-manager',
    name: 'Angular Task Manager',
    description:
      'Sistema de gerenciamento de tarefas desenvolvido para praticar arquitetura de componentes, formulários reativos e UI em Angular 20 com PrimeNG.',
    stack: ['Angular', 'TypeScript', 'PrimeNG', 'RxJS'],
    origin: 'training',
    purpose: 'labs',
    visibility: 'public',
    theme: THEMES.rose,
    github: 'https://github.com/josevilanir/angular-task-manager',
  },
  {
    id: 'pokedex-typescript',
    name: 'Pokédex Explorer',
    description:
      'Aplicação responsiva de consulta à PokéAPI construída para aprofundar tipagem estrita em TypeScript com React e componentização acessível.',
    stack: ['React', 'TypeScript', 'Vite', 'PokéAPI'],
    origin: 'training',
    purpose: 'labs',
    visibility: 'public',
    theme: THEMES.red,
    github: 'https://github.com/josevilanir/Pokedex-Typescript',
  },
  {
    id: 'weather-tips-flutter',
    name: 'Weather Tips Flutter',
    description:
      'Aplicativo mobile cross-platform de previsão do tempo criado para consolidar conceitos de layout responsivo e consumo de APIs em Flutter.',
    stack: ['Flutter', 'Dart'],
    origin: 'training',
    purpose: 'mobile',
    visibility: 'public',
    theme: THEMES.sky,
    github: 'https://github.com/josevilanir/Wether_tips_Flutter',
  },
  {
    id: 'mom-rabbitmq',
    name: 'Mensageria RabbitMQ (MOM)',
    description:
      'Laboratório de Message-Oriented Middleware integrando filas assíncronas no RabbitMQ com uma API Flask para desacoplamento de produtores e consumidores.',
    stack: ['Python', 'Flask', 'RabbitMQ'],
    origin: 'training',
    purpose: 'labs',
    visibility: 'public',
    theme: THEMES.orange,
    github: 'https://github.com/josevilanir/MOM',
  },
  {
    id: 'websocket-lab',
    name: 'WebSocket Realtime',
    description:
      'Sistema cliente-servidor em tempo real criado para praticar comunicação bidirecional de baixa latência com WebSockets em Node.js.',
    stack: ['Node.js', 'JavaScript', 'WebSocket'],
    origin: 'training',
    purpose: 'labs',
    visibility: 'public',
    theme: THEMES.cyan,
    github: 'https://github.com/josevilanir/WEB_SOCKET',
  },
  {
    id: 'projeto-soap-dsd',
    name: 'Serviço Distribuído SOAP',
    description:
      'Implementação prática de comunicação entre serviços distribuídos via protocolo SOAP com interoperabilidade entre JavaScript e Python.',
    stack: ['JavaScript', 'Python', 'SOAP'],
    origin: 'training',
    purpose: 'labs',
    visibility: 'public',
    theme: THEMES.violet,
    github: 'https://github.com/josevilanir/ProjetoSoapDSD',
  },
]

export interface ProjectFilterCriteria {
  origin: ProjectOrigin | 'all'
  purpose: ProjectPurpose | 'all'
  stack: string | 'all'
}

export interface StackOption {
  name: string
  count: number
}

export function filterProjects(
  projects: readonly Project[],
  criteria: ProjectFilterCriteria,
): Project[] {
  return projects.filter((project) => {
    const matchesOrigin =
      criteria.origin === 'all' || project.origin === criteria.origin
    const matchesPurpose =
      criteria.purpose === 'all' || project.purpose === criteria.purpose
    const matchesStack =
      criteria.stack === 'all' || project.stack.includes(criteria.stack)
    return matchesOrigin && matchesPurpose && matchesStack
  })
}

export function getOriginCounts(
  projects: readonly Project[],
): Record<ProjectOrigin | 'all', number> {
  const counts: Record<ProjectOrigin | 'all', number> = {
    all: projects.length,
    client: 0,
    personal: 0,
    training: 0,
  }
  for (const project of projects) {
    counts[project.origin] += 1
  }
  return counts
}

export function getPurposeCounts(
  projects: readonly Project[],
): Record<ProjectPurpose | 'all', number> {
  const counts: Record<ProjectPurpose | 'all', number> = {
    all: projects.length,
    management: 0,
    landing: 0,
    apps: 0,
    mobile: 0,
    tooling: 0,
    labs: 0,
  }
  for (const project of projects) {
    counts[project.purpose] += 1
  }
  return counts
}

export function getAvailableStacks(projects: readonly Project[]): StackOption[] {
  const freq = new Map<string, number>()
  for (const project of projects) {
    for (const tech of project.stack) {
      freq.set(tech, (freq.get(tech) ?? 0) + 1)
    }
  }
  return Array.from(freq.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))
}

export type DeployedProject = Project & { demo: string }

export function getDeployedProjects(projects: readonly Project[] = PROJECTS): DeployedProject[] {
  return projects.filter((project): project is DeployedProject => Boolean(project.demo))
}
