'use client'

import { Layers, Tag, X } from 'lucide-react'
import {
  PROJECT_PURPOSES,
  type ProjectPurpose,
  type StackOption,
} from '@/constants/projects'
import { PurposeIcon } from './purposeIcons'

interface FilterDrawerProps {
  activePurpose: ProjectPurpose | 'all'
  activeStack: string | 'all'
  purposeCounts: Record<ProjectPurpose | 'all', number>
  stackOptions: StackOption[]
  onSelectPurpose: (purpose: ProjectPurpose | 'all') => void
  onSelectStack: (stack: string | 'all') => void
  onClearSubFilters: () => void
}

export function FilterDrawer({
  activePurpose,
  activeStack,
  purposeCounts,
  stackOptions,
  onSelectPurpose,
  onSelectStack,
  onClearSubFilters,
}: FilterDrawerProps) {
  const hasSubFilter = activePurpose !== 'all' || activeStack !== 'all'

  return (
    <div
      id="projects-filter-panel"
      className="rounded-2xl border border-white/10 bg-white/4 backdrop-blur-md p-4 flex flex-col gap-4"
    >
      {/* Propósito */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-[11px] font-medium text-white/50">
            <Tag size={12} />
            Propósito
          </span>
          {hasSubFilter && (
            <button
              type="button"
              onClick={onClearSubFilters}
              className="flex items-center gap-1 text-[11px] text-white/55 hover:text-white transition-colors cursor-pointer"
            >
              <X size={11} />
              Limpar filtros
            </button>
          )}
        </div>

        <div
          role="group"
          aria-label="Filtrar por propósito"
          className="flex flex-wrap gap-1.5"
        >
          <button
            type="button"
            aria-pressed={activePurpose === 'all'}
            onClick={() => onSelectPurpose('all')}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-all cursor-pointer ${
              activePurpose === 'all'
                ? 'bg-white/15 text-white border-white/25'
                : 'bg-white/5 text-white/60 border-white/8 hover:bg-white/10 hover:text-white/85'
            }`}
          >
            <span>Todos</span>
            <span className="text-[10px] text-white/45 tabular-nums">
              {purposeCounts.all}
            </span>
          </button>

          {PROJECT_PURPOSES.filter((p) => purposeCounts[p.id] > 0).map(
            (purpose) => {
              const isActive = activePurpose === purpose.id
              return (
                <button
                  key={purpose.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() =>
                    onSelectPurpose(isActive ? 'all' : purpose.id)
                  }
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-all cursor-pointer ${
                    isActive
                      ? 'bg-white/15 text-white border-white/25'
                      : 'bg-white/5 text-white/60 border-white/8 hover:bg-white/10 hover:text-white/85'
                  }`}
                >
                  <PurposeIcon purpose={purpose.id} size={11} />
                  <span>{purpose.label}</span>
                  <span className="text-[10px] text-white/45 tabular-nums">
                    {purposeCounts[purpose.id]}
                  </span>
                </button>
              )
            },
          )}
        </div>
      </div>

      {/* Stack */}
      <div className="flex flex-col gap-2 pt-3 border-t border-white/8">
        <span className="flex items-center gap-1.5 text-[11px] font-medium text-white/50">
          <Layers size={12} />
          Stack
        </span>

        <div
          role="group"
          aria-label="Filtrar por stack"
          className="flex flex-wrap gap-1.5"
        >
          <button
            type="button"
            aria-pressed={activeStack === 'all'}
            onClick={() => onSelectStack('all')}
            className={`px-2.5 py-1 rounded-full text-[11px] font-medium border transition-all cursor-pointer ${
              activeStack === 'all'
                ? 'bg-cyan-500/20 text-cyan-200 border-cyan-400/40'
                : 'bg-white/5 text-white/55 border-white/8 hover:bg-white/10 hover:text-white/85'
            }`}
          >
            Todas
          </button>

          {stackOptions.map((option) => {
            const isActive = activeStack === option.name
            return (
              <button
                key={option.name}
                type="button"
                aria-pressed={isActive}
                onClick={() => onSelectStack(isActive ? 'all' : option.name)}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium border transition-all cursor-pointer ${
                  isActive
                    ? 'bg-cyan-500/20 text-cyan-200 border-cyan-400/40'
                    : 'bg-white/5 text-white/60 border-white/8 hover:bg-white/10 hover:text-white/85'
                }`}
              >
                <span>{option.name}</span>
                <span className="text-[10px] text-white/40 tabular-nums">
                  {option.count}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
