'use client'

import { useState } from 'react'
import { FolderSearch } from 'lucide-react'
import {
  PROJECTS,
  filterProjects,
  getAvailableStacks,
  getOriginCounts,
  getPurposeCounts,
  type Project,
  type ProjectOrigin,
  type ProjectPurpose,
} from '@/constants/projects'
import { ProjectFilters } from './projects/ProjectFilters'
import { ProjectCard } from './projects/ProjectCard'
import { ProjectDetail } from './projects/ProjectDetail'

const ORIGIN_COUNTS = getOriginCounts(PROJECTS)

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null)
  const [activeOrigin, setActiveOrigin] = useState<ProjectOrigin | 'all'>('all')
  const [activePurpose, setActivePurpose] = useState<ProjectPurpose | 'all'>('all')
  const [activeStack, setActiveStack] = useState<string | 'all'>('all')
  const [isFilterOpen, setIsFilterOpen] = useState(false)

  if (selected) {
    return (
      <ProjectDetail
        key={selected.id}
        project={selected}
        onBack={() => setSelected(null)}
      />
    )
  }

  const originScoped = filterProjects(PROJECTS, {
    origin: activeOrigin,
    purpose: 'all',
    stack: 'all',
  })
  const purposeCounts = getPurposeCounts(originScoped)

  const effectivePurpose =
    activePurpose === 'all' || purposeCounts[activePurpose] > 0
      ? activePurpose
      : 'all'

  const purposeScoped = filterProjects(originScoped, {
    origin: activeOrigin,
    purpose: effectivePurpose,
    stack: 'all',
  })
  const stackOptions = getAvailableStacks(purposeScoped)

  const effectiveStack =
    activeStack === 'all' || stackOptions.some((s) => s.name === activeStack)
      ? activeStack
      : 'all'

  const filteredProjects = filterProjects(PROJECTS, {
    origin: activeOrigin,
    purpose: effectivePurpose,
    stack: effectiveStack,
  })

  function handleSelectOrigin(origin: ProjectOrigin | 'all') {
    setActiveOrigin(origin)
    const nextOriginScoped = filterProjects(PROJECTS, {
      origin,
      purpose: 'all',
      stack: 'all',
    })
    const nextPurpose =
      activePurpose !== 'all' &&
      nextOriginScoped.some((p) => p.purpose === activePurpose)
        ? activePurpose
        : 'all'
    setActivePurpose(nextPurpose)

    if (activeStack !== 'all') {
      const nextScoped = filterProjects(nextOriginScoped, {
        origin,
        purpose: nextPurpose,
        stack: 'all',
      })
      if (!nextScoped.some((p) => p.stack.includes(activeStack))) {
        setActiveStack('all')
      }
    }
  }

  function handleSelectPurpose(purpose: ProjectPurpose | 'all') {
    setActivePurpose(purpose)
    if (activeStack !== 'all') {
      const nextScoped = filterProjects(originScoped, {
        origin: activeOrigin,
        purpose,
        stack: 'all',
      })
      if (!nextScoped.some((p) => p.stack.includes(activeStack))) {
        setActiveStack('all')
      }
    }
  }

  function handleClearSubFilters() {
    setActivePurpose('all')
    setActiveStack('all')
  }

  return (
    <div className="h-full text-white overflow-y-auto">
      <div className="px-6 pt-6 pb-8">
        <ProjectFilters
          activeOrigin={activeOrigin}
          activePurpose={effectivePurpose}
          activeStack={effectiveStack}
          isFilterOpen={isFilterOpen}
          originCounts={ORIGIN_COUNTS}
          purposeCounts={purposeCounts}
          stackOptions={stackOptions}
          filteredCount={filteredProjects.length}
          totalCount={PROJECTS.length}
          onSelectOrigin={handleSelectOrigin}
          onSelectPurpose={handleSelectPurpose}
          onSelectStack={setActiveStack}
          onToggleFilterPanel={() => setIsFilterOpen((prev) => !prev)}
          onClearSubFilters={handleClearSubFilters}
        />

        {filteredProjects.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-3 py-16 px-4 rounded-2xl border border-white/10 bg-white/4 text-center">
            <FolderSearch size={28} className="text-white/30" />
            <p className="text-sm text-white/60">
              Nenhum projeto encontrado para essa combinação de filtros.
            </p>
            <button
              type="button"
              onClick={handleClearSubFilters}
              className="px-3.5 py-1.5 rounded-xl text-xs font-medium bg-white/10 hover:bg-white/18 text-white border border-white/15 transition-colors cursor-pointer"
            >
              Limpar filtros
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={setSelected}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
