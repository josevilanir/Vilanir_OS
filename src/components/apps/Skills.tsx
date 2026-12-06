'use client'

import { useRef, useState } from 'react'
import { Code2, Database, Server, Smartphone, Wrench } from 'lucide-react'
import {
  SKILL_CATEGORIES,
  getExperiencesForSkill,
  getProjectsForSkill,
  type SkillCategoryId,
} from '@/constants/skills'
import { useLanguageStore } from '@/store/useLanguageStore'
import { useWindowStore } from '@/store/useWindowStore'
import { SkillCard } from './skills/SkillCard'

const CATEGORY_ICONS: Readonly<Record<SkillCategoryId, React.ReactNode>> = {
  frontend: <Code2 size={13} aria-hidden="true" />,
  mobile: <Smartphone size={13} aria-hidden="true" />,
  backend: <Server size={13} aria-hidden="true" />,
  data: <Database size={13} aria-hidden="true" />,
  devops: <Wrench size={13} aria-hidden="true" />,
}

const SKILL_PROJECTS_MAP = new Map(
  SKILL_CATEGORIES.flatMap((c) =>
    c.skills.map((skill) => [skill.id, getProjectsForSkill(skill)] as const),
  ),
)

const SKILL_EXPERIENCES_MAP = new Map(
  SKILL_CATEGORIES.flatMap((c) =>
    c.skills.map((skill) => [skill.id, getExperiencesForSkill(skill)] as const),
  ),
)

export default function Skills() {
  const lang = useLanguageStore((s) => s.lang)
  const openProject = useWindowStore((s) => s.openProject)
  const openProjectsWithStack = useWindowStore((s) => s.openProjectsWithStack)
  const openExperienceStep = useWindowStore((s) => s.openExperienceStep)

  const [active, setActive] = useState(0)
  const [expandedSkillId, setExpandedSkillId] = useState<string | null>(
    SKILL_CATEGORIES[0]?.skills[0]?.id ?? null,
  )
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  const category = SKILL_CATEGORIES[active]

  function selectTab(index: number) {
    if (index === active) return
    setActive(index)
    setExpandedSkillId(null)
  }

  function handleTabKeyDown(e: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    const count = SKILL_CATEGORIES.length
    let nextIndex: number | null = null

    if (e.key === 'ArrowRight') nextIndex = (index + 1) % count
    else if (e.key === 'ArrowLeft') nextIndex = (index - 1 + count) % count
    else if (e.key === 'Home') nextIndex = 0
    else if (e.key === 'End') nextIndex = count - 1

    if (nextIndex !== null) {
      e.preventDefault()
      selectTab(nextIndex)
      tabRefs.current[nextIndex]?.focus()
    }
  }

  function toggleSkill(skillId: string) {
    setExpandedSkillId((prev) => (prev === skillId ? null : skillId))
  }

  return (
    <div className="h-full flex flex-col overflow-hidden text-white">
      <h1 className="sr-only">
        {lang === 'pt' ? 'Habilidades e Tecnologias' : 'Skills and Tech Stack'}
      </h1>

      {/* Category Tabs */}
      <div
        role="tablist"
        aria-label={lang === 'pt' ? 'Categorias de habilidades' : 'Skill categories'}
        className="flex items-center gap-1 px-4 pt-3 pb-0 shrink-0 border-b border-white/10 overflow-x-auto scrollbar-none"
      >
        {SKILL_CATEGORIES.map((c, i) => {
          const isSelected = i === active
          return (
            <button
              key={c.id}
              ref={(el) => {
                tabRefs.current[i] = el
              }}
              id={`skills-tab-${c.id}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`skills-panel-${c.id}`}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => selectTab(i)}
              onKeyDown={(e) => handleTabKeyDown(e, i)}
              className={[
                'flex items-center gap-1.5 min-h-8 px-3 py-1.5 rounded-t-md text-[11px] font-semibold tracking-wide transition-[color,background-color,border-color] duration-200 motion-reduce:transition-none select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60',
                isSelected
                  ? `${c.accent} bg-white/10 border-b-2 border-current`
                  : 'text-white/45 hover:text-white/75 hover:bg-white/5',
              ].join(' ')}
            >
              <span className={isSelected ? c.accent : ''}>
                {CATEGORY_ICONS[c.id]}
              </span>
              {c.label}
            </button>
          )
        })}
      </div>

      {/* Helper subtitle */}
      <div className="px-6 pt-3.5 pb-0 shrink-0 flex items-center justify-between gap-2 text-[11px] text-white/50">
        <span>
          {lang === 'pt'
            ? 'Clique em uma skill para acessar os projetos e experiências onde ela foi aplicada.'
            : 'Click any skill to jump directly to the projects and experiences where it was used.'}
        </span>
      </div>

      {/* Cards grid */}
      <div
        key={category.id}
        id={`skills-panel-${category.id}`}
        role="tabpanel"
        aria-labelledby={`skills-tab-${category.id}`}
        className="flex-1 overflow-auto grid grid-cols-1 sm:grid-cols-2 items-start content-start gap-3.5 px-6 pt-4 pb-6 os-tab-fade"
      >
        {category.skills.map((skill, index) => (
          <SkillCard
            key={skill.id}
            skill={skill}
            category={category}
            projects={SKILL_PROJECTS_MAP.get(skill.id) ?? []}
            experiences={SKILL_EXPERIENCES_MAP.get(skill.id) ?? []}
            isExpanded={expandedSkillId === skill.id}
            index={index}
            lang={lang}
            onToggle={() => toggleSkill(skill.id)}
            onOpenProject={openProject}
            onFilterStack={openProjectsWithStack}
            onOpenExperience={openExperienceStep}
          />
        ))}
      </div>
    </div>
  )
}
