import { EXPERIENCES, type ExperienceEntry, type ExperienceStepId } from '@/constants/experience'
import { PROJECTS, type Project } from '@/constants/projects'

export type SkillCategoryId = 'frontend' | 'mobile' | 'backend' | 'data' | 'devops'

export interface SkillDefinition {
  readonly id: string
  readonly name: string
  readonly stackAliases?: readonly string[]
  readonly projectIds?: readonly string[]
  readonly projectsFilterStack?: string
  readonly experienceIds?: readonly ExperienceStepId[]
}

export interface SkillCategory {
  readonly id: SkillCategoryId
  readonly label: string
  readonly accent: string
  readonly border: string
  readonly activeBorder: string
  readonly glow: string
  readonly badgeBg: string
  readonly skills: readonly SkillDefinition[]
}

export const SKILL_CATEGORIES: readonly SkillCategory[] = [
  {
    id: 'frontend',
    label: 'Frontend',
    accent: 'text-cyan-400',
    border: 'border-cyan-500/25',
    activeBorder: 'border-cyan-400/60',
    glow: 'shadow-cyan-500/15',
    badgeBg: 'bg-cyan-500/15 text-cyan-200 border-cyan-400/30',
    skills: [
      { id: 'nextjs', name: 'Next.js', stackAliases: ['Next.js'], projectsFilterStack: 'Next.js' },
      { id: 'react', name: 'React', stackAliases: ['React'], projectsFilterStack: 'React' },
      { id: 'angular', name: 'Angular', stackAliases: ['Angular'], projectsFilterStack: 'Angular' },
      { id: 'typescript', name: 'TypeScript', stackAliases: ['TypeScript'], projectsFilterStack: 'TypeScript' },
      { id: 'tailwind', name: 'Tailwind CSS', stackAliases: ['Tailwind'], projectsFilterStack: 'Tailwind' },
      { id: 'framer-motion', name: 'Framer Motion', stackAliases: ['Framer Motion'], projectsFilterStack: 'Framer Motion' },
      { id: 'primeng', name: 'PrimeNG', stackAliases: ['PrimeNG'], projectsFilterStack: 'PrimeNG' },
    ],
  },
  {
    id: 'mobile',
    label: 'Mobile',
    accent: 'text-pink-400',
    border: 'border-pink-500/25',
    activeBorder: 'border-pink-400/60',
    glow: 'shadow-pink-500/15',
    badgeBg: 'bg-pink-500/15 text-pink-200 border-pink-400/30',
    skills: [
      { id: 'flutter', name: 'Flutter', stackAliases: ['Flutter'], projectsFilterStack: 'Flutter' },
      { id: 'dart', name: 'Dart', stackAliases: ['Dart'], projectsFilterStack: 'Dart' },
      { id: 'sqlite', name: 'SQLite', stackAliases: ['SQLite'], projectsFilterStack: 'SQLite' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    accent: 'text-emerald-400',
    border: 'border-emerald-500/25',
    activeBorder: 'border-emerald-400/60',
    glow: 'shadow-emerald-500/15',
    badgeBg: 'bg-emerald-500/15 text-emerald-200 border-emerald-400/30',
    skills: [
      { id: 'nodejs', name: 'Node.js', stackAliases: ['Node.js'], projectsFilterStack: 'Node.js' },
      { id: 'express', name: 'Express', stackAliases: ['Express'], projectsFilterStack: 'Express' },
      {
        id: 'csharp-dotnet',
        name: 'C# / .NET',
        stackAliases: ['C#', '.NET'],
        projectsFilterStack: 'C#',
        experienceIds: ['log-tecnologia'],
      },
      {
        id: 'aspnet',
        name: 'ASP.NET',
        stackAliases: ['ASP.NET'],
        projectsFilterStack: 'ASP.NET',
        experienceIds: ['log-tecnologia'],
      },
      {
        id: 'python',
        name: 'Python',
        stackAliases: ['Python'],
        projectsFilterStack: 'Python',
        experienceIds: ['dataprev'],
      },
      { id: 'flask', name: 'Flask', stackAliases: ['Flask'], projectsFilterStack: 'Flask' },
      { id: 'ruby', name: 'Ruby', stackAliases: ['Ruby', 'Ruby on Rails'], projectsFilterStack: 'Ruby' },
      { id: 'rails', name: 'Ruby on Rails', stackAliases: ['Ruby on Rails'], projectsFilterStack: 'Ruby on Rails' },
      {
        id: 'rest-apis',
        name: 'REST APIs',
        projectIds: [
          'double-hub',
          'olimpiadas-ibb',
          'nota-swift-submit',
          'vilevy',
          'log-tecnologia-api',
          'codeminer42',
        ],
        experienceIds: ['double', 'log-tecnologia'],
      },
      { id: 'websocket', name: 'WebSocket', stackAliases: ['WebSocket'], projectsFilterStack: 'WebSocket' },
      { id: 'rabbitmq', name: 'RabbitMQ', stackAliases: ['RabbitMQ'], projectsFilterStack: 'RabbitMQ' },
    ],
  },
  {
    id: 'data',
    label: 'Data',
    accent: 'text-violet-400',
    border: 'border-violet-500/25',
    activeBorder: 'border-violet-400/60',
    glow: 'shadow-violet-500/15',
    badgeBg: 'bg-violet-500/15 text-violet-200 border-violet-400/30',
    skills: [
      { id: 'postgresql', name: 'PostgreSQL', stackAliases: ['PostgreSQL'], projectsFilterStack: 'PostgreSQL' },
      {
        id: 'sql-server',
        name: 'SQL Server (T-SQL)',
        stackAliases: ['SQL Server'],
        projectsFilterStack: 'SQL Server',
        experienceIds: ['log-tecnologia'],
      },
      { id: 'supabase', name: 'Supabase', stackAliases: ['Supabase'], projectsFilterStack: 'Supabase' },
      { id: 'redis', name: 'Redis', stackAliases: ['Redis'], projectsFilterStack: 'Redis' },
      { id: 'oracle-sql', name: 'Oracle SQL', experienceIds: ['dataprev'] },
      { id: 'apache-spark', name: 'Apache Spark', experienceIds: ['dataprev'] },
      { id: 'hadoop', name: 'Hadoop', experienceIds: ['dataprev'] },
      { id: 'apache-hive', name: 'Apache Hive', experienceIds: ['dataprev'] },
      { id: 'etl', name: 'ETL', experienceIds: ['dataprev'] },
    ],
  },
  {
    id: 'devops',
    label: 'DevOps',
    accent: 'text-orange-400',
    border: 'border-orange-500/25',
    activeBorder: 'border-orange-400/60',
    glow: 'shadow-orange-500/15',
    badgeBg: 'bg-orange-500/15 text-orange-200 border-orange-400/30',
    skills: [
      { id: 'docker', name: 'Docker', stackAliases: ['Docker'], projectsFilterStack: 'Docker' },
      {
        id: 'git-github',
        name: 'Git / GitHub',
        projectIds: ['vilanir-os', 'claude-kit', 'tormenta20', 'olimpiadas-ibb', 'jukebox'],
        experienceIds: ['dataprev', 'log-tecnologia'],
      },
      { id: 'prisma', name: 'Prisma ORM', stackAliases: ['Prisma'], projectsFilterStack: 'Prisma' },
      { id: 'zod', name: 'Zod', stackAliases: ['Zod'], projectsFilterStack: 'Zod' },
      {
        id: 'vitest',
        name: 'Vitest',
        stackAliases: ['Vitest'],
        projectIds: ['double-hub', 'vilanir-os'],
        projectsFilterStack: 'Vitest',
      },
      { id: 'bullmq', name: 'BullMQ', stackAliases: ['BullMQ'], projectsFilterStack: 'BullMQ' },
      {
        id: 'tdd',
        name: 'TDD',
        projectIds: ['double-hub', 'adalberto-page', 'braz-page', 'vilanir-os'],
        experienceIds: ['double'],
      },
    ],
  },
]

export function getProjectsForSkill(
  skill: SkillDefinition,
  projects: readonly Project[] = PROJECTS,
): readonly Project[] {
  const aliases = skill.stackAliases ?? []
  const explicitIds = new Set(skill.projectIds ?? [])
  if (aliases.length === 0 && explicitIds.size === 0) return []

  return projects.filter((project) => {
    if (explicitIds.has(project.id)) return true
    if (aliases.length === 0) return false
    return aliases.some((alias) => project.stack.includes(alias))
  })
}

export function getExperiencesForSkill(
  skill: SkillDefinition,
  experiences: readonly ExperienceEntry[] = EXPERIENCES,
): readonly ExperienceEntry[] {
  if (!skill.experienceIds || skill.experienceIds.length === 0) return []
  const ids = new Set(skill.experienceIds)
  return experiences.filter((exp) => ids.has(exp.id))
}
