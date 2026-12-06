'use client'

import { ChevronDown, SlidersHorizontal, X } from 'lucide-react'
import {
  PROJECT_ORIGINS,
  PURPOSE_LABEL,
  type ProjectOrigin,
  type ProjectPurpose,
  type StackOption,
} from '@/constants/projects'
import { OriginIcon } from './purposeIcons'
import { FilterDrawer } from './FilterDrawer'
import { CollapsibleSection } from '@/components/ui/CollapsibleSection'

interface ProjectFiltersProps {
  activeOrigin: ProjectOrigin | 'all'
  activePurpose: ProjectPurpose | 'all'
  activeStack: string | 'all'
  isFilterOpen: boolean
  originCounts: Record<ProjectOrigin | 'all', number>
  purposeCounts: Record<ProjectPurpose | 'all', number>
  stackOptions: StackOption[]
  filteredCount: number
  totalCount: number
  onSelectOrigin: (origin: ProjectOrigin | 'all') => void
  onSelectPurpose: (purpose: ProjectPurpose | 'all') => void
  onSelectStack: (stack: string | 'all') => void
  onToggleFilterPanel: () => void
  onClearSubFilters: () => void
}

export function ProjectFilters({
  activeOrigin,
  activePurpose,
  activeStack,
  isFilterOpen,
  originCounts,
  purposeCounts,
  stackOptions,
  filteredCount,
  totalCount,
  onSelectOrigin,
  onSelectPurpose,
  onSelectStack,
  onToggleFilterPanel,
  onClearSubFilters,
}: ProjectFiltersProps) {
  const activeSubFilterCount =
    (activePurpose !== 'all' ? 1 : 0) + (activeStack !== 'all' ? 1 : 0)

  return (
    <div className="flex flex-col gap-3 pb-5">
      {/* Header row */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span className="text-sm text-white/45 font-light tracking-wide">
            ~/projects
          </span>
          <span
            role="status"
            aria-live="polite"
            className="text-xs text-white/40 tabular-nums"
          >
            {filteredCount} de {totalCount}
          </span>
        </div>

        <button
          type="button"
          aria-expanded={isFilterOpen}
          aria-controls="projects-filter-panel"
          onClick={onToggleFilterPanel}
          className={`flex items-center gap-1.5 min-h-7 px-3 py-1.5 rounded-xl text-xs font-medium border transition-[background-color,color,border-color] motion-reduce:transition-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 ${
            isFilterOpen || activeSubFilterCount > 0
              ? 'bg-cyan-500/15 text-cyan-200 border-cyan-400/35'
              : 'bg-white/6 text-white/70 border-white/10 hover:bg-white/12 hover:text-white'
          }`}
        >
          <SlidersHorizontal size={12} aria-hidden="true" />
          <span>Filtros</span>
          {activeSubFilterCount > 0 && (
            <span className="px-1.5 py-0.2 rounded-full text-[10px] font-semibold bg-cyan-400/25 text-cyan-100 tabular-nums">
              {activeSubFilterCount}
            </span>
          )}
          <ChevronDown
            size={12}
            aria-hidden="true"
            className={`transition-transform duration-200 motion-reduce:transition-none ${isFilterOpen ? 'rotate-180' : ''}`}
          />
        </button>
      </div>

      {/* Primary Origin Filter Group */}
      <div
        role="group"
        aria-label="Categoria de projetos"
        className="flex items-center gap-1 border-b border-white/8 overflow-x-auto scrollbar-none"
      >
        <button
          type="button"
          aria-pressed={activeOrigin === 'all'}
          onClick={() => onSelectOrigin('all')}
          className={`flex items-center gap-1.5 px-3 py-2 text-xs font-medium whitespace-nowrap border-b-2 transition-[color,background-color,border-color] motion-reduce:transition-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 ${
            activeOrigin === 'all'
              ? 'text-white border-cyan-400 bg-white/6 rounded-t-lg'
              : 'text-white/50 border-transparent hover:text-white/80 hover:bg-white/4 rounded-t-lg'
          }`}
        >
          <span>Todos</span>
          <span className="text-[10px] text-white/45 tabular-nums">
            {originCounts.all}
          </span>
        </button>

        {PROJECT_ORIGINS.map((origin) => {
          const isActive = activeOrigin === origin.id
          return (
            <button
              key={origin.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => onSelectOrigin(origin.id)}
              className={`flex items-center gap-1.5 px-3 py-2 text-xs font-medium whitespace-nowrap border-b-2 transition-[color,background-color,border-color] motion-reduce:transition-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 ${
                isActive
                  ? 'text-white border-cyan-400 bg-white/6 rounded-t-lg'
                  : 'text-white/50 border-transparent hover:text-white/80 hover:bg-white/4 rounded-t-lg'
              }`}
            >
              <OriginIcon origin={origin.id} size={13} />
              <span>{origin.label}</span>
              <span className="text-[10px] text-white/45 tabular-nums">
                {originCounts[origin.id]}
              </span>
            </button>
          )
        })}
      </div>

      {/* Active filter chips when drawer is collapsed */}
      {!isFilterOpen && activeSubFilterCount > 0 && (
        <div className="flex flex-wrap items-center gap-1.5">
          {activePurpose !== 'all' && (
            <button
              type="button"
              aria-label={`Remover filtro de propósito: ${PURPOSE_LABEL[activePurpose]}`}
              onClick={() => onSelectPurpose('all')}
              className="inline-flex items-center gap-1 min-h-6 px-2.5 py-1 rounded-full text-[11px] bg-white/10 text-white/80 border border-white/15 hover:bg-white/15 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            >
              <span>Propósito: {PURPOSE_LABEL[activePurpose]}</span>
              <X size={11} aria-hidden="true" />
            </button>
          )}
          {activeStack !== 'all' && (
            <button
              type="button"
              aria-label={`Remover filtro de stack: ${activeStack}`}
              onClick={() => onSelectStack('all')}
              className="inline-flex items-center gap-1 min-h-6 px-2.5 py-1 rounded-full text-[11px] bg-cyan-500/18 text-cyan-200 border border-cyan-400/35 hover:bg-cyan-500/25 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            >
              <span>Stack: {activeStack}</span>
              <X size={11} aria-hidden="true" />
            </button>
          )}
        </div>
      )}

      {/* Collapsible Filter Drawer */}
      <CollapsibleSection id="projects-filter-panel" isOpen={isFilterOpen}>
        <FilterDrawer
          activePurpose={activePurpose}
          activeStack={activeStack}
          purposeCounts={purposeCounts}
          stackOptions={stackOptions}
          onSelectPurpose={onSelectPurpose}
          onSelectStack={onSelectStack}
          onClearSubFilters={onClearSubFilters}
        />
      </CollapsibleSection>
    </div>
  )
}
