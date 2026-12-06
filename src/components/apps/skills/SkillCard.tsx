'use client'

import {
  ArrowUpRight,
  Briefcase,
  ChevronDown,
  ExternalLink,
  FolderOpen,
  GitBranch,
  Lock,
} from 'lucide-react'
import type { ExperienceEntry, ExperienceStepId } from '@/constants/experience'
import type { Project } from '@/constants/projects'
import type { SkillCategory, SkillDefinition } from '@/constants/skills'
import type { Lang } from '@/store/useLanguageStore'
import { CollapsibleSection } from '@/components/ui/CollapsibleSection'

interface SkillCardProps {
  skill: SkillDefinition
  category: SkillCategory
  projects: readonly Project[]
  experiences: readonly ExperienceEntry[]
  isExpanded: boolean
  index: number
  lang: Lang
  onToggle: () => void
  onOpenProject: (projectId: string) => void
  onFilterStack: (stack: string) => void
  onOpenExperience: (stepId: ExperienceStepId) => void
}

const MAX_INLINE_PROJECTS = 6

export function SkillCard({
  skill,
  category,
  projects,
  experiences,
  isExpanded,
  index,
  lang,
  onToggle,
  onOpenProject,
  onFilterStack,
  onOpenExperience,
}: SkillCardProps) {
  const panelId = `skill-projects-${skill.id}`
  const visibleProjects = projects.slice(0, MAX_INLINE_PROJECTS)
  const remainingCount = projects.length - visibleProjects.length

  const summaryBadge =
    projects.length > 0
      ? lang === 'pt'
        ? `${projects.length} ${projects.length === 1 ? 'projeto' : 'projetos'}`
        : `${projects.length} ${projects.length === 1 ? 'project' : 'projects'}`
      : experiences[0]?.shortLabel[lang] ?? ''

  return (
    <div
      className={`rounded-xl border backdrop-blur-md shadow-lg ${category.glow} transition-[border-color,background-color,box-shadow,transform] duration-200 motion-reduce:transition-none os-card-enter ${
        isExpanded
          ? `${category.activeBorder} bg-white/[0.09]`
          : `${category.border} bg-white/[0.05] hover:bg-white/[0.08]`
      }`}
      style={{ animationDelay: `${index * 28}ms` }}
    >
      <h2 className="m-0">
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isExpanded}
          aria-controls={panelId}
          className="w-full flex items-center justify-between gap-3 px-4 py-3.5 text-left cursor-pointer rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 active:scale-[0.99] transition-transform duration-150 motion-reduce:transition-none motion-reduce:active:scale-100"
        >
          <div className="flex items-center gap-3 min-w-0">
            <span
              aria-hidden="true"
              className={`h-2 w-2 rounded-full bg-current shrink-0 ${category.accent} shadow-[0_0_8px_currentColor]`}
            />
            <span className="text-[13.5px] font-semibold text-white/92 leading-tight tracking-wide truncate">
              {skill.name}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {summaryBadge && (
              <span
                className={`text-[10px] font-medium px-2 py-0.5 rounded-full border tabular-nums ${category.badgeBg}`}
              >
                {summaryBadge}
              </span>
            )}
            <ChevronDown
              size={14}
              aria-hidden="true"
              className={`text-white/45 transition-transform duration-200 motion-reduce:transition-none ${
                isExpanded ? 'rotate-180 text-white/80' : ''
              }`}
            />
          </div>
        </button>
      </h2>

      <CollapsibleSection id={panelId} isOpen={isExpanded}>
        <div className="px-4 pb-3.5 pt-2 border-t border-white/10 flex flex-col gap-2">
          {visibleProjects.length > 0 && (
            <ul
              className="flex flex-col gap-1.5"
              aria-label={
                lang === 'pt'
                  ? `Projetos com ${skill.name}`
                  : `Projects using ${skill.name}`
              }
            >
              {visibleProjects.map((project) => (
                <li
                  key={project.id}
                  className="flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 bg-black/25 border border-white/[0.07] hover:border-white/18 transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => onOpenProject(project.id)}
                    className="flex items-center gap-2 min-w-0 min-h-6 text-left text-xs font-medium text-white/85 hover:text-white transition-colors cursor-pointer rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                    title={
                      lang === 'pt'
                        ? `Abrir ${project.name} em Projetos`
                        : `Open ${project.name} in Projects`
                    }
                  >
                    <FolderOpen
                      size={12}
                      aria-hidden="true"
                      className={`${project.theme.folderColor} shrink-0`}
                    />
                    <span className="truncate">{project.name}</span>
                  </button>

                  <div className="flex items-center gap-1.5 shrink-0">
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 min-h-6 px-2 py-0.5 rounded text-[10px] font-medium text-white/75 hover:text-white bg-white/[0.06] hover:bg-white/15 border border-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                        title={
                          lang === 'pt'
                            ? `Abrir demo de ${project.name}`
                            : `Open ${project.name} live demo`
                        }
                        aria-label={`Demo — ${project.name}`}
                      >
                        <ExternalLink size={10} aria-hidden="true" />
                        <span>Demo</span>
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 min-h-6 px-2 py-0.5 rounded text-[10px] font-medium text-white/75 hover:text-white bg-white/[0.06] hover:bg-white/15 border border-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                        title={
                          lang === 'pt'
                            ? `Abrir repositório de ${project.name} no GitHub`
                            : `Open ${project.name} GitHub repository`
                        }
                        aria-label={`GitHub — ${project.name}`}
                      >
                        <GitBranch size={10} aria-hidden="true" />
                        <span>GitHub</span>
                      </a>
                    )}
                    {!project.demo &&
                      !project.github &&
                      project.visibility === 'private' && (
                        <span
                          className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] text-white/45"
                          title={
                            lang === 'pt'
                              ? 'Repositório privado — clique no nome para ver detalhes'
                              : 'Private repository — click name for details'
                          }
                        >
                          <Lock size={9} aria-hidden="true" />
                          <span className="sr-only">
                            {lang === 'pt'
                              ? 'Repositório privado'
                              : 'Private repository'}
                          </span>
                        </span>
                      )}
                  </div>
                </li>
              ))}
            </ul>
          )}

          {remainingCount > 0 && skill.projectsFilterStack && (
            <button
              type="button"
              onClick={() => onFilterStack(skill.projectsFilterStack!)}
              className="inline-flex items-center justify-between gap-2 min-h-7 px-2.5 py-1.5 rounded-lg text-[11px] font-medium text-white/80 hover:text-white bg-white/[0.06] hover:bg-white/12 border border-white/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            >
              <span>
                {lang === 'pt'
                  ? `Ver todos os ${projects.length} projetos com ${skill.name}`
                  : `View all ${projects.length} ${skill.name} projects`}
              </span>
              <ArrowUpRight size={12} aria-hidden="true" />
            </button>
          )}

          {experiences.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {experiences.map((exp) => (
                <button
                  key={exp.id}
                  type="button"
                  onClick={() => onOpenExperience(exp.id)}
                  className="inline-flex items-center gap-1.5 min-h-7 px-2.5 py-1 rounded-lg text-[11px] font-medium text-white/75 hover:text-white bg-white/[0.05] hover:bg-white/12 border border-white/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                >
                  <Briefcase size={11} aria-hidden="true" className={category.accent} />
                  <span>{exp.shortLabel[lang]}</span>
                  <ArrowUpRight size={11} aria-hidden="true" className="text-white/45" />
                </button>
              ))}
            </div>
          )}
        </div>
      </CollapsibleSection>
    </div>
  )
}
