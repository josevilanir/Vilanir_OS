import type { Lang } from '@/store/useLanguageStore'

export type ExperienceStepId =
  | 'dataprev'
  | 'freelance'
  | 'double'
  | 'log-tecnologia'

export type ExperienceLocalizedText = Readonly<Record<Lang, string>>
export type ExperienceLocalizedList = Readonly<Record<Lang, readonly string[]>>

export interface ExperienceEntry {
  readonly id: ExperienceStepId
  readonly company: ExperienceLocalizedText
  readonly shortLabel: ExperienceLocalizedText
  readonly role: ExperienceLocalizedText
  readonly employmentType: ExperienceLocalizedText
  readonly period: ExperienceLocalizedText
  readonly location: ExperienceLocalizedText
  readonly isCurrent?: boolean
  readonly summary: ExperienceLocalizedText
  readonly highlights: ExperienceLocalizedList
  readonly stack: readonly string[]
  readonly relatedProjects?: readonly string[]
}

const TERMINAL_CURRENT_MARKER: ExperienceLocalizedText = {
  pt: ' [ATUAL]',
  en: ' [CURRENT]',
}

export const TERMINAL_MAX_STACK_ITEMS = 6

export const EXPERIENCES: readonly ExperienceEntry[] = [
  {
    id: 'dataprev',
    company: {
      pt: 'DATAPREV',
      en: 'DATAPREV',
    },
    shortLabel: {
      pt: 'DATAPREV',
      en: 'DATAPREV',
    },
    role: {
      pt: 'Estagiário de Desenvolvimento — Time de Ingestão de Dados',
      en: 'Software Development Intern — Data Ingestion Team',
    },
    employmentType: {
      pt: 'Estágio · 2 anos',
      en: 'Internship · 2 years',
    },
    period: {
      pt: 'Out 2023 – Out 2025',
      en: 'Oct 2023 – Oct 2025',
    },
    location: {
      pt: 'Natal, RN',
      en: 'Natal, RN · Brazil',
    },
    summary: {
      pt: 'Durante dois anos no time de Ingestão de Dados da DATAPREV, tive meu primeiro contato prático com engenharia de dados em ambiente real. A rotina envolvia acompanhar cargas diárias, tratar arquivos de entrada e garantir que os dados chegassem íntegros ao Data Lake corporativo, além de aprender na prática como trabalhar em equipe com versionamento, documentação e rituais ágeis.',
      en: 'For two years on DATAPREV’s Data Ingestion team, I got hands-on experience with real-world data engineering. Day-to-day work involved keeping scheduled loads healthy, handling incoming files, and making sure data landed reliably in the corporate Data Lake, while learning team workflows with Git, documentation, and agile routines.',
    },
    highlights: {
      pt: [
        'Desenvolvimento e manutenção de rotinas de ingestão de dados para o Data Lake usando Apache Spark e Hadoop.',
        'Leitura, transformação e validação de arquivos XML com scripts em Python executados via cron jobs agendados.',
        'Consultas e conferência de cargas em grandes volumes de dados utilizando Apache Hive e banco relacional Oracle.',
        'Apoio na documentação técnica e na correção de falhas recorrentes nos pipelines junto ao time em sprints ágeis.',
      ],
      en: [
        'Built and maintained data ingestion jobs into the corporate Data Lake using Apache Spark and Hadoop.',
        'Parsed, transformed, and validated XML files through Python scripts running on scheduled cron jobs.',
        'Ran queries and verified large dataset loads across Apache Hive and Oracle relational databases.',
        'Helped document pipelines and troubleshoot recurring load issues alongside the team in agile sprints.',
      ],
    },
    stack: ['Apache Spark', 'Hadoop', 'Python', 'Apache Hive', 'Oracle SQL', 'ETL', 'XML', 'Git'],
  },
  {
    id: 'freelance',
    company: {
      pt: 'Freelances — Landing Pages & Sistemas',
      en: 'Freelance — Landing Pages & Systems',
    },
    shortLabel: {
      pt: 'Freelas',
      en: 'Freelance',
    },
    role: {
      pt: 'Desenvolvedor Full Stack Freelancer',
      en: 'Freelance Full Stack Developer',
    },
    employmentType: {
      pt: 'Freelance · Projetos em PRD',
      en: 'Freelance · Production',
    },
    period: {
      pt: '2025 – 2026',
      en: '2025 – 2026',
    },
    location: {
      pt: 'Remoto · Natal, RN',
      en: 'Remote · Natal, RN',
    },
    summary: {
      pt: 'Em paralelo aos estudos e projetos próprios, passei a pegar trabalhos como freelancer para negócios locais, médicos e eventos. Foi uma fase muito boa para lidar direto com quem usa o sistema: ouvir o problema, propor uma solução simples, ajustar layout e fluxo conforme o retorno do cliente e colocar no ar com domínio e deploy configurados.',
      en: 'Alongside my studies and personal work, I started taking on freelance projects for local businesses, doctors, and community events. Working directly with clients taught me how to listen to practical needs, keep interfaces straightforward, iterate quickly on feedback, and handle domains and deployments end-to-end.',
    },
    highlights: {
      pt: [
        'Sistema de inscrições das Olimpíadas IBB (Igreja Batista Bereana), com formulário personalizado, painel administrativo para conferência e geração de comprovantes em PDF.',
        'Criação de landing pages institucionais e médicas em Next.js com foco em clareza, responsividade e boa velocidade de carregamento (Dr. Adalberto Interaminense, Dr. Antonio Braz, RunForce Team e Evilly Brownies).',
        'Fluxo web de submissão de notas fiscais com validação de campos via Zod e envio automático por e-mail em Express + Nodemailer (Nota Swift Submit).',
        'Cuidado com detalhes práticos de entrega: adaptação para celular, formulários com validação, configuração de DNS/deploy na Vercel e testes básicos com Vitest.',
      ],
      en: [
        'Built the Olimpíadas IBB registration system with custom forms, an admin panel for organizers, and automated PDF receipts.',
        'Created responsive institutional and medical landing pages in Next.js focused on clarity and loading speed (Dr. Adalberto Interaminense, Dr. Antonio Braz, RunForce Team, and Evilly Brownies).',
        'Developed an invoice submission workflow with Zod validation and automated email delivery using Express and Nodemailer (Nota Swift Submit).',
        'Handled practical delivery details including mobile responsiveness, DNS/Vercel deployment, and baseline Vitest coverage.',
      ],
    },
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Node.js', 'PostgreSQL', 'Prisma', 'Zod'],
    relatedProjects: ['Olimpíadas IBB', 'RunForce Team', 'Dr. Adalberto Interaminense', 'Dr. Antonio Braz', 'Evilly Brownies'],
  },
  {
    id: 'double',
    company: {
      pt: 'Agência Double',
      en: 'Double Agency',
    },
    shortLabel: {
      pt: 'Double Hub',
      en: 'Double Hub',
    },
    role: {
      pt: 'Desenvolvedor Full Stack — Sistema Double Hub',
      en: 'Full Stack Developer — Double Hub System',
    },
    employmentType: {
      pt: 'Projeto Sob Medida · PRD',
      en: 'Custom System · Production',
    },
    period: {
      pt: '2026',
      en: '2026',
    },
    location: {
      pt: 'Remoto · Natal, RN',
      en: 'Remote · Natal, RN',
    },
    summary: {
      pt: 'Desenvolvi sob medida o Double Hub, um sistema interno criado para tirar a rotina da agência de marketing de planilhas e mensagens soltas. O projeto foi crescendo aos poucos conforme o uso real da equipe, reunindo acompanhamento de clientes, produção semanal de conteúdo, aprovação externa e controle financeiro em uma única aplicação web.',
      en: 'Built Double Hub from scratch to replace scattered spreadsheets and chat threads in a marketing agency’s daily routine. The system evolved iteratively around the team’s real workflow, bringing client tracking, weekly content production, external approvals, and financial management into one internal web app.',
    },
    highlights: {
      pt: [
        'Carteira de clientes com indicadores automáticos de acompanhamento (termômetro de saúde) e formulário de onboarding via link tokenizado.',
        'Módulo de produção (Flow) combinando quadro Kanban e calendário editorial semanal, com link público para o cliente final aprovar peças sem precisar criar conta.',
        'Controle financeiro com receitas, despesas, cálculo de comissões por entrega da equipe, exportação de relatórios em PDF/XLSX e integração com Google Calendar/Meet.',
        'Estrutura em monorepo TypeScript (React + Vite no front; Express, Prisma, PostgreSQL e BullMQ/Redis no back) organizada em camadas e acompanhada por suíte de testes automatizados.',
      ],
      en: [
        'Client portfolio with automated health indicators and a tokenized onboarding briefing form.',
        'Flow production module combining a weekly Kanban board and editorial calendar, plus public links so end clients can approve content without logging in.',
        'Financial tracking covering revenue, expenses, per-delivery team commissions, PDF/XLSX exports, and Google Calendar/Meet sync.',
        'Structured as a layered TypeScript monorepo (React + Vite frontend; Express, Prisma, PostgreSQL, and BullMQ/Redis backend) supported by an automated test suite.',
      ],
    },
    stack: ['React', 'Vite', 'TypeScript', 'Node.js', 'Express', 'Prisma', 'PostgreSQL', 'BullMQ', 'Redis', 'Zod', 'Vitest'],
    relatedProjects: ['Double Hub'],
  },
  {
    id: 'log-tecnologia',
    company: {
      pt: 'Log — Tecnologia e Sistemas',
      en: 'Log — Tecnologia e Sistemas',
    },
    shortLabel: {
      pt: 'Log Tecnologia',
      en: 'Log Tecnologia',
    },
    role: {
      pt: 'Desenvolvedor de Sistemas Júnior',
      en: 'Junior Systems Developer',
    },
    employmentType: {
      pt: 'Posição Atual · RN',
      en: 'Current Role · RN',
    },
    period: {
      pt: 'Jul 2026 – Atual (desde 07/07)',
      en: 'Jul 2026 – Present (since Jul 7)',
    },
    location: {
      pt: 'Rio Grande do Norte',
      en: 'Rio Grande do Norte · Brazil',
    },
    isCurrent: true,
    summary: {
      pt: 'Em 7 de julho de 2026 fui contratado como Desenvolvedor de Sistemas Júnior na Log — Tecnologia e Sistemas, aqui no Rio Grande do Norte. Depois do período inicial de imersão e treinamento na stack da empresa, venho atuando no dia a dia com sistemas corporativos, APIs e rotinas de banco de dados no ecossistema C# / .NET e SQL Server.',
      en: 'On July 7, 2026, I joined Log — Tecnologia e Sistemas in Rio Grande do Norte as a Junior Systems Developer. After onboarding through internal training on the company’s stack, I have been working daily on corporate web systems, APIs, and database routines within the C# / .NET and SQL Server ecosystem.',
    },
    highlights: {
      pt: [
        'Desenvolvimento e manutenção de telas, regras de negócio e APIs em C#, .NET e ASP.NET.',
        'Trabalho com arquitetura em camadas (Application, Infrastructure e Web), mantendo responsabilidades bem separadas entre interface, serviço e acesso a dados.',
        'Escrita e ajuste de consultas T-SQL e stored procedures em SQL Server para suportar cadastros e relatórios do negócio.',
        'Implementação e manutenção de fluxos de autenticação, permissões de operadores e telas administrativas junto ao time.',
      ],
      en: [
        'Developing and maintaining screens, business rules, and APIs using C#, .NET, and ASP.NET.',
        'Working with layered architecture (Application, Infrastructure, Web) to keep UI, business logic, and data access cleanly separated.',
        'Writing and adjusting T-SQL queries and stored procedures in SQL Server to support operational workflows and reports.',
        'Implementing and maintaining authentication flows, operator permissions, and admin modules alongside the engineering team.',
      ],
    },
    stack: ['C#', '.NET', 'ASP.NET', 'SQL Server (T-SQL)', 'Stored Procedures', 'Clean Architecture'],
  },
]

export function formatExperienceForTerminal(
  lang: Lang,
  entries: readonly ExperienceEntry[] = EXPERIENCES,
): string[] {
  const lines: string[] = []
  const ordered = [...entries].reverse()

  ordered.forEach((exp, index) => {
    const marker = exp.isCurrent ? TERMINAL_CURRENT_MARKER[lang] : ''
    lines.push(`${exp.company[lang]} — ${exp.role[lang]}${marker}`)
    lines.push(`  ${exp.period[lang]} · ${exp.location[lang]}`)
    lines.push(
      `  Stack: ${exp.stack.slice(0, TERMINAL_MAX_STACK_ITEMS).join(' · ')}`,
    )
    if (index < ordered.length - 1) {
      lines.push('')
    }
  })

  return lines
}
