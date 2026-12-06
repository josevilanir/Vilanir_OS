'use client'

import { useEffect, useRef, useState } from 'react'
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
import { useWindowStore } from '@/store/useWindowStore'
import { ProjectFilters } from './projects/ProjectFilters'
import { ProjectCard } from './projects/ProjectCard'
import { ProjectDetail } from './projects/ProjectDetail'

const ORIGIN_COUNTS = getOriginCounts(PROJECTS)
const DETAIL_CLOSE_FALLBACK_MS = 180

function resolveInitialProjectsState() {
  const intent = useWindowStore.getState().projectsIntent
  if (!intent) {
    return { selected: null as Project | null, stack: 'all' as string | 'all', filterOpen: false }
  }
  if (intent.kind === 'project') {
    const target = PROJECTS.find((p) => p.id === intent.projectId) ?? null
    return { selected: target, stack: 'all' as string | 'all', filterOpen: false }
  }
  return { selected: null as Project | null, stack: intent.stack, filterOpen: true }
}

export default function Projects() {
  const [initialState] = useState(resolveInitialProjectsState)
  const [selected, setSelected] = useState<Project | null>(initialState.selected)
  const [isClosingDetail, setIsClosingDetail] = useState(false)
  const [activeOrigin, setActiveOrigin] = useState<ProjectOrigin | 'all'>('all')
  const [activePurpose, setActivePurpose] = useState<ProjectPurpose | 'all'>('all')
  const [activeStack, setActiveStack] = useState<string | 'all'>(initialState.stack)
  const [isFilterOpen, setIsFilterOpen] = useState(initialState.filterOpen)

  const closeTimerRef = useRef<number | null>(null)

  useEffect(() => {
    if (useWindowStore.getState().projectsIntent) {
      useWindowStore.getState().clearProjectsIntent()
    }

    const unsubscribe = useWindowStore.subscribe((state, prevState) => {
      const intent = state.projectsIntent
      if (!intent || intent === prevState.projectsIntent) return

      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current)
        closeTimerRef.current = null
      }
      setIsClosingDetail(false)

      if (intent.kind === 'project') {
        const target = PROJECTS.find((p) => p.id === intent.projectId) ?? null
        if (target) {
          setSelected(target)
        }
      } else {
        setSelected(null)
        setActiveOrigin('all')
        setActivePurpose('all')
        setActiveStack(intent.stack)
        setIsFilterOpen(true)
      }

      useWindowStore.getState().clearProjectsIntent()
    })

    return () => {
      unsubscribe()
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current)
      }
    }
  }, [])

  function finishCloseDetail() {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
    setIsClosingDetail(false)
    setSelected(null)
  }

  function handleBackFromDetail() {
    if (isClosingDetail) return
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      finishCloseDetail()
      return
    }

    setIsClosingDetail(true)
    closeTimerRef.current = window.setTimeout(
      finishCloseDetail,
      DETAIL_CLOSE_FALLBACK_MS,
    )
  }

  if (selected) {
    return (
      <div
        className={`h-full w-full ${isClosingDetail ? 'os-card-close pointer-events-none' : 'os-card-open'}`}
        onAnimationEnd={(e) => {
          if (e.target === e.currentTarget && isClosingDetail) {
            finishCloseDetail()
          }
        }}
      >
        <ProjectDetail
          key={selected.id}
          project={selected}
          onBack={handleBackFromDetail}
        />
      </div>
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
          <div className="flex flex-col items-center justify-center gap-3 py-16 px-4 rounded-2xl border border-white/10 bg-white/4 text-center os-card-enter">
            <FolderSearch size={28} aria-hidden="true" className="text-white/30" />
            <p className="text-sm text-white/60">
              Nenhum projeto encontrado para essa combinação de filtros.
            </p>
            <button
              type="button"
              onClick={handleClearSubFilters}
              className="px-3.5 py-1.5 rounded-xl text-xs font-medium bg-white/10 hover:bg-white/18 text-white border border-white/15 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            >
              Limpar filtros
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredProjects.map((project, index) => (
              <div
                key={project.id}
                className="os-card-enter"
                style={{ animationDelay: `${Math.min(index * 22, 220)}ms` }}
              >
                <ProjectCard project={project} onSelect={setSelected} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
