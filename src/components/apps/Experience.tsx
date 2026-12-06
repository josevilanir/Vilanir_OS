'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { FolderOpen } from 'lucide-react'
import { EXPERIENCES, type ExperienceStepId } from '@/constants/experience'
import { useLanguageStore } from '@/store/useLanguageStore'
import { useWindowStore } from '@/store/useWindowStore'
import { ExperienceHeader } from './experience/ExperienceHeader'
import { ExperienceTimelineItem } from './experience/ExperienceTimelineItem'

const SCROLL_TOP_OFFSET_PX = 28
const SCROLL_FALLBACK_UNLOCK_MS = 900

export default function Experience() {
  const lang = useLanguageStore((s) => s.lang)
  const openWindow = useWindowStore((s) => s.openWindow)
  const [activeIndex, setActiveIndex] = useState(0)
  const [expandedIds, setExpandedIds] = useState<ReadonlySet<ExperienceStepId>>(() => {
    const initialStep = useWindowStore.getState().experienceIntent?.stepId
    return initialStep ? new Set([initialStep]) : new Set()
  })
  const [revealed, setRevealed] = useState<ReadonlySet<number>>(
    () => new Set([0]),
  )

  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const progressBarRef = useRef<HTMLDivElement>(null)
  const rafRef = useRef<number | null>(null)
  const intentRafRef = useRef<number | null>(null)
  const programmaticScrollTimerRef = useRef<number | null>(null)
  const isProgrammaticScrollRef = useRef(false)

  const unlockProgrammaticScroll = useCallback(() => {
    isProgrammaticScrollRef.current = false
    if (programmaticScrollTimerRef.current !== null) {
      window.clearTimeout(programmaticScrollTimerRef.current)
      programmaticScrollTimerRef.current = null
    }
  }, [])

  const syncScrollState = useCallback(() => {
    const container = scrollContainerRef.current
    if (!container) return

    const maxScroll = Math.max(0, container.scrollHeight - container.clientHeight)
    const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, container.scrollTop / maxScroll)) : 0

    if (progressBarRef.current) {
      const visualPercent = 12 + ratio * 88
      progressBarRef.current.style.height = `${visualPercent.toFixed(1)}%`
    }

    if (isProgrammaticScrollRef.current) return

    const items = container.querySelectorAll<HTMLElement>('[data-step-index]')
    if (items.length === 0) return

    const containerRect = container.getBoundingClientRect()
    // Sweeps focus line smoothly from upper viewport (top) to lower viewport (bottom)
    const focusY = containerRect.top + container.clientHeight * (0.18 + ratio * 0.64)

    let bestIdx = 0
    let bestDistance = Number.POSITIVE_INFINITY

    items.forEach((el) => {
      const stepAttr = el.getAttribute('data-step-index')
      const idx = stepAttr !== null ? Number(stepAttr) : Number.NaN
      if (Number.isNaN(idx)) return

      const rect = el.getBoundingClientRect()
      const itemCenter = rect.top + rect.height / 2
      const distance = Math.abs(itemCenter - focusY)
      if (distance < bestDistance) {
        bestDistance = distance
        bestIdx = idx
      }
    })

    setActiveIndex(bestIdx)
  }, [])

  const scrollToStep = useCallback((index: number) => {
    setActiveIndex(index)
    setRevealed((prev) => {
      if (prev.has(index)) return prev
      const next = new Set(prev)
      next.add(index)
      return next
    })

    const container = scrollContainerRef.current
    if (!container) return

    const targetRow = container.querySelector<HTMLElement>(
      `[data-step-index="${index}"]`,
    )
    if (!targetRow) return

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    unlockProgrammaticScroll()

    const containerRect = container.getBoundingClientRect()
    const targetRect = targetRow.getBoundingClientRect()
    const targetTop = Math.max(
      0,
      container.scrollTop + (targetRect.top - containerRect.top) - SCROLL_TOP_OFFSET_PX,
    )

    if (!prefersReduced) {
      isProgrammaticScrollRef.current = true
      programmaticScrollTimerRef.current = window.setTimeout(
        unlockProgrammaticScroll,
        SCROLL_FALLBACK_UNLOCK_MS,
      )
    }

    container.scrollTo({
      top: targetTop,
      behavior: prefersReduced ? 'instant' : 'smooth',
    })

    const section = targetRow.querySelector<HTMLElement>('section')
    section?.focus({ preventScroll: true })
  }, [unlockProgrammaticScroll])

  const scheduleStepScroll = useCallback(
    (stepId: ExperienceStepId) => {
      const targetIndex = EXPERIENCES.findIndex((exp) => exp.id === stepId)
      if (targetIndex < 0) return
      if (intentRafRef.current !== null) {
        window.cancelAnimationFrame(intentRafRef.current)
      }
      intentRafRef.current = window.requestAnimationFrame(() => {
        intentRafRef.current = null
        scrollToStep(targetIndex)
      })
    },
    [scrollToStep],
  )

  useEffect(() => {
    const initialIntent = useWindowStore.getState().experienceIntent
    if (initialIntent) {
      scheduleStepScroll(initialIntent.stepId)
      useWindowStore.getState().clearExperienceIntent()
    }

    const unsubscribe = useWindowStore.subscribe((state, prevState) => {
      const intent = state.experienceIntent
      if (!intent || intent === prevState.experienceIntent) return
      setExpandedIds((prev) => {
        if (prev.has(intent.stepId)) return prev
        const next = new Set(prev)
        next.add(intent.stepId)
        return next
      })
      scheduleStepScroll(intent.stepId)
      useWindowStore.getState().clearExperienceIntent()
    })

    return () => {
      unsubscribe()
      if (intentRafRef.current !== null) {
        window.cancelAnimationFrame(intentRafRef.current)
        intentRafRef.current = null
      }
    }
  }, [scheduleStepScroll])

  useEffect(() => {
    const container = scrollContainerRef.current
    if (!container) return

    const items = Array.from(
      container.querySelectorAll<HTMLElement>('[data-step-index]'),
    )

    const revealObserver = new IntersectionObserver(
      (entries) => {
        const newlyRevealed: number[] = []
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const stepAttr = entry.target.getAttribute('data-step-index')
          const idx = stepAttr !== null ? Number(stepAttr) : Number.NaN
          if (!Number.isNaN(idx)) {
            newlyRevealed.push(idx)
          }
        }

        if (newlyRevealed.length > 0) {
          setRevealed((prev) => {
            if (newlyRevealed.every((i) => prev.has(i))) return prev
            const next = new Set(prev)
            for (const i of newlyRevealed) next.add(i)
            return next
          })
        }
      },
      {
        root: container,
        rootMargin: '0px 0px -6% 0px',
        threshold: 0.08,
      },
    )

    for (const el of items) {
      revealObserver.observe(el)
    }

    const handleScrollEnd = () => unlockProgrammaticScroll()
    container.addEventListener('scrollend', handleScrollEnd)
    container.addEventListener('wheel', handleScrollEnd, { passive: true })
    container.addEventListener('touchstart', handleScrollEnd, { passive: true })
    container.addEventListener('pointerdown', handleScrollEnd, { passive: true })

    return () => {
      revealObserver.disconnect()
      container.removeEventListener('scrollend', handleScrollEnd)
      container.removeEventListener('wheel', handleScrollEnd)
      container.removeEventListener('touchstart', handleScrollEnd)
      container.removeEventListener('pointerdown', handleScrollEnd)
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current)
        rafRef.current = null
      }
      unlockProgrammaticScroll()
    }
  }, [unlockProgrammaticScroll])

  function handleScroll() {
    if (rafRef.current !== null) return
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = null
      syncScrollState()
    })
  }

  function handleToggleExpand(stepId: ExperienceStepId) {
    setExpandedIds((prev) => {
      const next = new Set(prev)
      if (next.has(stepId)) {
        next.delete(stepId)
      } else {
        next.add(stepId)
      }
      return next
    })
  }

  return (
    <div className="@container h-full flex flex-col text-white overflow-hidden">
      <h1 className="sr-only">
        {lang === 'pt'
          ? 'Experiência Profissional — José Vilanir'
          : 'Professional Experience — José Vilanir'}
      </h1>

      <ExperienceHeader
        steps={EXPERIENCES}
        activeIndex={activeIndex}
        lang={lang}
        onSelectStep={scrollToStep}
      />

      <div
        ref={scrollContainerRef}
        role="region"
        tabIndex={0}
        aria-label={
          lang === 'pt'
            ? 'Linha do tempo de experiências profissionais'
            : 'Professional experience timeline'
        }
        onScroll={handleScroll}
        className="flex-1 overflow-y-auto px-5 sm:px-7 py-8 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/80"
      >
        <div className="relative max-w-4xl mx-auto">
          {/* Clean 1px centered vertical hairline spine */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-5 bottom-16 left-[19px] @md:left-1/2 @md:-translate-x-1/2 w-px bg-white/12 overflow-hidden"
          >
            <div
              ref={progressBarRef}
              className="w-full bg-white/75 transition-[height] duration-150 ease-out motion-reduce:transition-none"
              style={{ height: '12%' }}
            />
          </div>

          {/* Alternating timeline milestones */}
          <div className="flex flex-col gap-8 pb-8">
            {EXPERIENCES.map((entry, index) => (
              <ExperienceTimelineItem
                key={entry.id}
                entry={entry}
                stepIndex={index}
                isActive={index === activeIndex}
                isPassed={index < activeIndex}
                isRevealed={revealed.has(index)}
                isExpanded={expandedIds.has(entry.id)}
                lang={lang}
                onSelectStep={scrollToStep}
                onToggleExpand={() => handleToggleExpand(entry.id)}
                onOpenProjects={() => openWindow('projects')}
              />
            ))}
          </div>

          {/* Bottom cap CTA */}
          <div className="relative z-10 flex justify-center pt-3 pb-6">
            <button
              type="button"
              onClick={() => openWindow('projects')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium bg-[#17162e] hover:bg-white/12 text-white/85 hover:text-white border border-white/15 transition-[background-color,color,border-color,transform] duration-150 active:scale-[0.97] motion-reduce:transition-none motion-reduce:active:scale-100 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
            >
              <FolderOpen size={13} aria-hidden="true" />
              <span>
                {lang === 'pt'
                  ? 'Ver todos os projetos'
                  : 'View all projects'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
