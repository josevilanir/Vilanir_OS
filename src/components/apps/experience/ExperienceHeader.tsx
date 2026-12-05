'use client'

import type { ExperienceEntry } from '@/constants/experience'
import type { Lang } from '@/store/useLanguageStore'

interface ExperienceHeaderProps {
  steps: readonly ExperienceEntry[]
  activeIndex: number
  lang: Lang
  onSelectStep: (index: number) => void
}

export function ExperienceHeader({
  steps,
  activeIndex,
  lang,
  onSelectStep,
}: ExperienceHeaderProps) {
  const activeStep = steps[activeIndex]

  return (
    <header className="shrink-0 px-5 py-2.5 border-b border-white/[0.08] bg-[#111022]/85 backdrop-blur-md z-20">
      <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="text-xs text-white/55 font-mono tracking-tight">
            ~/experience
          </span>
          <span
            role="status"
            aria-live="polite"
            aria-atomic="true"
            className="text-[11px] text-white/65 tabular-nums"
          >
            {activeIndex + 1} / {steps.length}
            {activeStep && (
              <span className="sr-only">
                {` — ${activeStep.shortLabel[lang]}`}
              </span>
            )}
          </span>
        </div>

        <nav
          aria-label={
            lang === 'pt' ? 'Ir para etapa da trajetória' : 'Jump to career step'
          }
          className="flex items-center gap-1 overflow-x-auto scrollbar-none"
        >
          {steps.map((step, index) => {
            const isActive = index === activeIndex
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => onSelectStep(index)}
                aria-current={isActive ? 'step' : undefined}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium whitespace-nowrap border transition-[background-color,color,border-color,transform] duration-150 ease-out active:scale-[0.97] motion-reduce:transition-none motion-reduce:active:scale-100 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 ${
                  isActive
                    ? 'bg-white/12 text-white border-white/20'
                    : 'bg-transparent text-white/60 border-transparent hover:bg-white/[0.06] hover:text-white/90'
                }`}
              >
                <span className="tabular-nums text-white/45">{index + 1}.</span>
                <span>{step.shortLabel[lang]}</span>
                {step.isCurrent && (
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 rounded-full bg-emerald-400"
                  />
                )}
              </button>
            )
          })}
        </nav>
      </div>
    </header>
  )
}
