'use client'

import { ArrowUpRight, Check, ChevronDown } from 'lucide-react'
import type { ExperienceEntry } from '@/constants/experience'
import type { Lang } from '@/store/useLanguageStore'
import { CollapsibleSection } from '@/components/ui/CollapsibleSection'

interface ExperienceTimelineItemProps {
  entry: ExperienceEntry
  stepIndex: number
  isActive: boolean
  isPassed: boolean
  isRevealed: boolean
  isExpanded: boolean
  lang: Lang
  onSelectStep: (index: number) => void
  onToggleExpand: () => void
  onOpenProjects: () => void
}

const COMPACT_STACK_LIMIT = 3

export function ExperienceTimelineItem({
  entry,
  stepIndex,
  isActive,
  isPassed,
  isRevealed,
  isExpanded,
  lang,
  onSelectStep,
  onToggleExpand,
  onOpenProjects,
}: ExperienceTimelineItemProps) {

  const isLeft = stepIndex % 2 === 0
  const stepNumber = stepIndex + 1
  const headingId = `experience-heading-${entry.id}`
  const detailsId = `experience-details-${entry.id}`

  const visibleStack = isExpanded
    ? entry.stack
    : entry.stack.slice(0, COMPACT_STACK_LIMIT)
  const hiddenStackCount = entry.stack.length - COMPACT_STACK_LIMIT

  const hiddenShift = isLeft
    ? 'opacity-0 translate-y-5 @md:-translate-x-3'
    : 'opacity-0 translate-y-5 @md:translate-x-3'

  return (
    <div
      data-step-index={stepIndex}
      className="relative grid grid-cols-1 @md:grid-cols-[1fr_48px_1fr] items-start gap-y-2"
    >
      {/* Opposite-side quiet date & location anchor (desktop) */}
      <div
        className={`hidden @md:flex flex-col pt-2 px-4 transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-none ${
          isLeft
            ? 'order-3 items-start text-left'
            : 'order-1 items-end text-right'
        } ${isRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}
      >
        <span
          className={`text-xs tabular-nums transition-[color,transform] duration-300 motion-reduce:transition-none ${
            isActive
              ? 'text-white font-semibold'
              : 'text-white/55 font-medium'
          }`}
        >
          {entry.period[lang].split(' (')[0]}
        </span>
        <span
          className={`text-[11px] mt-0.5 transition-colors duration-300 ${
            isActive ? 'text-white/75' : 'text-white/50'
          }`}
        >
          {entry.location[lang]}
        </span>
      </div>

      {/* Minimalist center node on the 1px vertical spine (40x40 hit area) */}
      <div className="absolute left-0 top-0 @md:static @md:order-2 flex items-center justify-center z-10">
        <button
          type="button"
          onClick={() => onSelectStep(stepIndex)}
          aria-current={isActive ? 'step' : undefined}
          aria-label={
            lang === 'pt'
              ? `Etapa ${stepNumber}: ${entry.company[lang]}`
              : `Step ${stepNumber}: ${entry.company[lang]}`
          }
          className="group w-10 h-10 flex items-center justify-center rounded-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
        >
          <span
            className={`relative w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-semibold border transition-[transform,background-color,color,border-color,box-shadow] duration-250 ease-out group-active:scale-95 motion-reduce:transition-none motion-reduce:group-active:scale-100 ${
              isActive
                ? 'bg-white text-[#111022] border-white scale-115 shadow-[0_0_0_5px_rgba(255,255,255,0.12)]'
                : isPassed
                  ? 'bg-[#1c1a33] text-white/90 border-white/30 group-hover:border-white/55'
                  : 'bg-[#131226] text-white/65 border-white/18 group-hover:border-white/40 group-hover:text-white'
            }`}
          >
            {isPassed ? (
              <Check size={13} strokeWidth={2.25} aria-hidden="true" />
            ) : (
              <span className="tabular-nums" aria-hidden="true">
                {stepNumber}
              </span>
            )}
            {entry.isCurrent && (
              <span
                aria-hidden="true"
                className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-[#131226]"
              />
            )}
          </span>
        </button>
      </div>

      {/* Clean, compact experience card */}
      <div
        className={`pl-12 @md:pl-0 relative ${
          isLeft ? '@md:order-1 @md:pr-5' : '@md:order-3 @md:pl-5'
        }`}
      >
        {/* Subtle hairline connector from spine to card */}
        <span
          aria-hidden="true"
          className={`hidden @md:block absolute top-5 w-5 transition-[background-color,height] duration-300 motion-reduce:transition-none ${
            isLeft ? 'right-0' : 'left-0'
          } ${isActive ? 'h-[2px] bg-white/75' : 'h-px bg-white/12'}`}
        />

        <section
          id={`experience-step-${entry.id}`}
          tabIndex={-1}
          aria-labelledby={headingId}
          className={`relative rounded-2xl border p-4 sm:p-5 flex flex-col gap-3 transition-[transform,opacity,border-color,background-color,box-shadow] duration-300 ease-out motion-reduce:transition-none focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80 ${
            isRevealed
              ? isActive
                ? 'opacity-100 translate-y-[-2px] translate-x-0 @md:scale-[1.025]'
                : 'opacity-100 translate-y-0 translate-x-0 scale-100'
              : hiddenShift
          } ${
            isActive
              ? 'border-white/40 bg-[#1d1c3a] ring-1 ring-white/15 shadow-[0_22px_48px_-14px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.18)]'
              : 'border-white/[0.08] bg-[#131224]/70 hover:border-white/18'
          }`}
        >
          {/* Meta line */}
          <div className="flex items-center justify-between gap-2 text-[11px]">
            <span
              className={`font-medium transition-colors duration-300 ${
                isActive ? 'text-white/80' : 'text-white/55'
              }`}
            >
              {entry.employmentType[lang]}
            </span>

            <div className="flex items-center gap-2">
              <span className="@md:hidden text-white/60 tabular-nums">
                {entry.period[lang].split(' (')[0]}
              </span>
              {entry.isCurrent && (
                <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/12 text-emerald-300 border border-emerald-400/25">
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 rounded-full bg-emerald-400"
                  />
                  {lang === 'pt' ? 'Atual' : 'Current'}
                </span>
              )}
            </div>
          </div>

          {/* Company & Role */}
          <div className="flex flex-col gap-0.5">
            <h2
              id={headingId}
              className={`text-[16px] font-semibold tracking-tight leading-snug text-balance transition-colors duration-300 ${
                isActive ? 'text-white' : 'text-white/80'
              }`}
            >
              {entry.company[lang]}
            </h2>
            <p
              className={`text-xs leading-snug text-pretty transition-colors duration-300 ${
                isActive ? 'text-white/80' : 'text-white/65'
              }`}
            >
              {entry.role[lang]}
            </p>
          </div>

          {/* Summary — compact 3 lines when collapsed, full when expanded */}
          <p
            className={`text-[13px] leading-relaxed text-pretty transition-colors duration-300 ${
              isActive ? 'text-white/90' : 'text-white/70'
            } ${isExpanded ? '' : 'line-clamp-3'}`}
          >
            {entry.summary[lang]}
          </p>

          {/* Expandable details ("Ver mais") */}
          <CollapsibleSection id={detailsId} isOpen={isExpanded}>
            <div className="flex flex-col gap-3 pt-2.5 border-t border-white/[0.08]">
              <ul className="flex flex-col gap-2">
                {entry.highlights[lang].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[12.5px] text-white/75 leading-relaxed text-pretty"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 w-1 h-1 rounded-full bg-white/45 shrink-0"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {entry.relatedProjects && entry.relatedProjects.length > 0 && (
                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/[0.06]">
                  <span className="text-[11px] text-white/60 truncate">
                    {entry.relatedProjects.slice(0, 3).join(' · ')}
                    {entry.relatedProjects.length > 3 ? '…' : ''}
                  </span>
                  <button
                    type="button"
                    onClick={onOpenProjects}
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-white/85 hover:text-white underline underline-offset-4 decoration-white/25 hover:decoration-white/60 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 rounded"
                  >
                    <span>
                      {lang === 'pt' ? 'Abrir em Projetos' : 'Open in Projects'}
                    </span>
                    <ArrowUpRight size={12} aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          </CollapsibleSection>

          {/* Compact footer: stack tags + Ver mais toggle */}
          <div className="flex items-end justify-between gap-3 pt-1">
            <div className="flex flex-wrap gap-1.5">
              {visibleStack.map((tech) => (
                <span
                  key={tech}
                  className="text-[11px] px-2 py-0.5 rounded-md bg-white/[0.05] border border-white/10 text-white/75"
                >
                  {tech}
                </span>
              ))}
              {!isExpanded && hiddenStackCount > 0 && (
                <span className="text-[11px] px-1.5 py-0.5 text-white/55 tabular-nums">
                  +{hiddenStackCount}
                </span>
              )}
            </div>

            <button
              type="button"
              aria-expanded={isExpanded}
              aria-controls={detailsId}
              onClick={onToggleExpand}
              className="shrink-0 inline-flex items-center gap-1 text-[11px] font-medium text-white/75 hover:text-white px-2 py-1 rounded-md hover:bg-white/[0.07] transition-[background-color,color,transform] duration-150 active:scale-[0.97] motion-reduce:transition-none motion-reduce:active:scale-100 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
            >
              <span>
                {isExpanded
                  ? lang === 'pt'
                    ? 'Ver menos'
                    : 'Show less'
                  : lang === 'pt'
                    ? 'Ver mais'
                    : 'Show more'}
              </span>
              <ChevronDown
                size={12}
                aria-hidden="true"
                className={`transition-transform duration-200 motion-reduce:transition-none ${
                  isExpanded ? 'rotate-180' : ''
                }`}
              />
            </button>
          </div>
        </section>
      </div>
    </div>
  )
}
