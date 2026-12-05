import { describe, it, expect, beforeEach } from 'vitest'
import {
  EXPERIENCES,
  formatExperienceForTerminal,
} from '@/constants/experience'
import { ALL_APPS, DESKTOP_APP_IDS, DOCK_APP_IDS } from '@/constants/apps'
import { APP_DEFAULTS, useWindowStore } from '@/store/useWindowStore'

describe('EXPERIENCES timeline data', () => {
  it('contains 4 chronological steps ending at the current role', () => {
    expect(EXPERIENCES).toHaveLength(4)
    expect(EXPERIENCES.map((e) => e.id)).toEqual([
      'dataprev',
      'freelance',
      'double',
      'log-tecnologia',
    ])

    const currentSteps = EXPERIENCES.filter((e) => e.isCurrent)
    expect(currentSteps).toHaveLength(1)
    expect(currentSteps[0].id).toBe('log-tecnologia')
  })

  it('has complete, unique bilingual PT and EN content for every step', () => {
    for (const exp of EXPERIENCES) {
      for (const lang of ['pt', 'en'] as const) {
        expect(exp.company[lang].trim().length).toBeGreaterThan(0)
        expect(exp.shortLabel[lang].trim().length).toBeGreaterThan(0)
        expect(exp.role[lang].trim().length).toBeGreaterThan(0)
        expect(exp.employmentType[lang].trim().length).toBeGreaterThan(0)
        expect(exp.period[lang].trim().length).toBeGreaterThan(0)
        expect(exp.location[lang].trim().length).toBeGreaterThan(0)
        expect(exp.summary[lang].trim().length).toBeGreaterThan(0)

        const highlights = exp.highlights[lang]
        expect(highlights.length).toBeGreaterThanOrEqual(3)
        expect(new Set(highlights).size).toBe(highlights.length)
        for (const item of highlights) {
          expect(item.trim().length).toBeGreaterThan(0)
        }
      }

      expect(exp.highlights.en).toHaveLength(exp.highlights.pt.length)
      expect(exp.stack.length).toBeGreaterThan(0)
      expect(new Set(exp.stack).size).toBe(exp.stack.length)

      if (exp.relatedProjects) {
        expect(new Set(exp.relatedProjects).size).toBe(exp.relatedProjects.length)
      }
    }
  })

  it('formats terminal output in exact reverse chronological order without mutating source', () => {
    const originalOrder = EXPERIENCES.map((e) => e.id)
    const ptLines = formatExperienceForTerminal('pt')
    const enLines = formatExperienceForTerminal('en')

    expect(EXPERIENCES.map((e) => e.id)).toEqual(originalOrder)
    expect(ptLines[ptLines.length - 1]).not.toBe('')
    expect(enLines[enLines.length - 1]).not.toBe('')

    const ptHeaders = ptLines.filter((line) => line !== '' && !line.startsWith('  '))
    expect(ptHeaders).toHaveLength(4)
    expect(ptHeaders[0]).toContain('Log — Tecnologia e Sistemas')
    expect(ptHeaders[0]).toContain('[ATUAL]')
    expect(ptHeaders[1]).toContain('Agência Double')
    expect(ptHeaders[2]).toContain('Freelances')
    expect(ptHeaders[3]).toContain('DATAPREV')
    expect(ptHeaders.slice(1).every((h) => !h.includes('[ATUAL]'))).toBe(true)

    const enHeaders = enLines.filter((line) => line !== '' && !line.startsWith('  '))
    expect(enHeaders[0]).toContain('[CURRENT]')
    expect(enHeaders[1]).toContain('Double Agency')
    expect(enHeaders[2]).toContain('Freelance')
    expect(formatExperienceForTerminal('pt', [])).toEqual([])
  })
})

describe('OS apps & window store integration', () => {
  beforeEach(() => {
    useWindowStore.setState({ windows: [], topZIndex: 100 })
  })

  it('registers valid dock and desktop app ids against ALL_APPS and APP_DEFAULTS', () => {
    const allIds = new Set(ALL_APPS.map((a) => a.id))
    for (const id of DOCK_APP_IDS) {
      expect(allIds.has(id)).toBe(true)
      expect(APP_DEFAULTS[id]).toBeDefined()
    }
    for (const id of DESKTOP_APP_IDS) {
      expect(allIds.has(id)).toBe(true)
    }
    expect(DOCK_APP_IDS).toContain('experience')
    expect(DESKTOP_APP_IDS).toContain('experience')
  })

  it('handles open, focus, minimize, and close without leaking zIndex or leaving active state broken', () => {
    const store = useWindowStore.getState()
    store.openWindow('experience')
    store.openWindow('projects')

    expect(useWindowStore.getState().windows).toHaveLength(2)
    expect(useWindowStore.getState().topZIndex).toBe(102)

    // Focusing an already-active window is a no-op
    store.focusWindow('projects')
    expect(useWindowStore.getState().topZIndex).toBe(102)

    // Minimizing active window promotes the remaining visible window
    store.minimizeWindow('projects')
    const afterMinimize = useWindowStore.getState().windows
    expect(afterMinimize.find((w) => w.id === 'projects')?.isMinimized).toBe(true)
    expect(afterMinimize.find((w) => w.id === 'experience')?.isActive).toBe(true)

    // Focusing a minimized window is a no-op until reopened
    const zBefore = useWindowStore.getState().topZIndex
    store.focusWindow('projects')
    expect(useWindowStore.getState().topZIndex).toBe(zBefore)

    // Closing active window cleans up cleanly
    store.closeWindow('experience')
    expect(useWindowStore.getState().windows).toHaveLength(1)
  })
})
