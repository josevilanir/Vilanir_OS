import { readFileSync, existsSync } from 'node:fs'
import { resolve, sep } from 'node:path'
import { describe, it, expect, beforeEach } from 'vitest'
import {
  ALL_APPS,
  DESKTOP_APP_IDS,
  DOCK_APP_IDS,
  getDownloadForLang,
  type DownloadAppConfig,
} from '@/constants/apps'
import { useWindowStore } from '@/store/useWindowStore'

function requireResumeApp(): DownloadAppConfig {
  const found = ALL_APPS.find(
    (app): app is DownloadAppConfig => app.type === 'download' && app.id === 'resume',
  )
  if (!found) {
    throw new Error('Expected download app "resume" to exist in ALL_APPS')
  }
  return found
}

describe('Localized resume downloads', () => {
  const resumeApp = requireResumeApp()

  it('resolves distinct, safe PT and EN PDF paths and filenames', () => {
    const pt = getDownloadForLang(resumeApp, 'pt')
    const en = getDownloadForLang(resumeApp, 'en')

    expect(pt).toEqual({
      href: '/Curriculo_Vilanir.pdf',
      filename: 'Curriculo_Vilanir.pdf',
    })
    expect(en).toEqual({
      href: '/Resume_Vilanir_EN.pdf',
      filename: 'Resume_Vilanir_EN.pdf',
    })
    expect(pt.href).not.toBe(en.href)

    for (const asset of [pt, en]) {
      expect(asset.href).toMatch(/^\/[^/\\][^?#]*\.pdf$/)
      expect(asset.href).not.toContain('..')
      expect(asset.filename).toMatch(/^[^/\\]+\.pdf$/)
      expect(asset.filename).not.toContain('..')
    }
  })

  it('ships valid PDF binaries inside public/ for both languages', () => {
    const publicDir = resolve(process.cwd(), 'public')
    for (const lang of ['pt', 'en'] as const) {
      const asset = getDownloadForLang(resumeApp, lang)
      const filePath = resolve(publicDir, asset.href.replace(/^\//, ''))
      expect(filePath.startsWith(`${publicDir}${sep}`)).toBe(true)
      expect(existsSync(filePath)).toBe(true)

      const buffer = readFileSync(filePath)
      expect(buffer.byteLength).toBeGreaterThan(1000)
      expect(buffer.subarray(0, 5).toString('ascii')).toBe('%PDF-')
    }
  })

  it('keeps ALL_APPS, DOCK_APP_IDS, and DESKTOP_APP_IDS consistent with unique ids', () => {
    const appIds = ALL_APPS.map((a) => a.id)
    expect(new Set(appIds).size).toBe(appIds.length)
    const idSet = new Set(appIds)
    for (const id of [...DOCK_APP_IDS, ...DESKTOP_APP_IDS]) {
      expect(idSet.has(id)).toBe(true)
    }
  })
})

describe('Window transitions and cross-app navigation intents', () => {
  beforeEach(() => {
    useWindowStore.setState({
      windows: [],
      topZIndex: 100,
      projectsIntent: null,
      experienceIntent: null,
      intentNonce: 0,
    })
  })

  it('tracks open vs restore transition origins across minimize/reopen', () => {
    const store = useWindowStore.getState()
    store.openWindow('skills')
    expect(useWindowStore.getState().windows[0]?.lastTransition).toBe('open')

    store.minimizeWindow('skills')
    expect(useWindowStore.getState().windows[0]?.isMinimized).toBe(true)

    store.openWindow('skills')
    const restored = useWindowStore.getState().windows[0]
    expect(restored?.isMinimized).toBe(false)
    expect(restored?.isActive).toBe(true)
    expect(restored?.lastTransition).toBe('restore')
  })

  it('guards toggleMaximize on missing or minimized windows and resets topZIndex when all close', () => {
    const store = useWindowStore.getState()
    store.openWindow('skills')
    store.toggleMaximize('skills')
    expect(useWindowStore.getState().windows[0]?.isMaximized).toBe(true)

    store.minimizeWindow('skills')
    store.toggleMaximize('skills')
    expect(useWindowStore.getState().windows[0]?.isMaximized).toBe(true)

    store.closeWindow('skills')
    expect(useWindowStore.getState().windows).toHaveLength(0)
    expect(useWindowStore.getState().topZIndex).toBe(100)
  })

  it('opens Projects with discriminated project/stack intents and clears stale intent on close', () => {
    const store = useWindowStore.getState()
    store.openProject('double-hub')

    let state = useWindowStore.getState()
    expect(state.windows.some((w) => w.id === 'projects' && w.isActive)).toBe(true)
    expect(state.projectsIntent).toEqual({
      kind: 'project',
      projectId: 'double-hub',
      nonce: 1,
    })

    // Closing before consumer mounts clears stale intent
    store.closeWindow('projects')
    expect(useWindowStore.getState().projectsIntent).toBeNull()

    store.openProjectsWithStack('TypeScript')
    state = useWindowStore.getState()
    expect(state.projectsIntent).toEqual({
      kind: 'stack',
      stack: 'TypeScript',
      nonce: 2,
    })

    store.clearProjectsIntent()
    expect(useWindowStore.getState().projectsIntent).toBeNull()
  })

  it('opens Experience directly on a target step and clears stale intent on close', () => {
    const store = useWindowStore.getState()
    store.openExperienceStep('dataprev')

    const state = useWindowStore.getState()
    expect(state.windows.some((w) => w.id === 'experience' && w.isActive)).toBe(true)
    expect(state.experienceIntent).toEqual({ stepId: 'dataprev', nonce: 1 })

    store.closeWindow('experience')
    expect(useWindowStore.getState().experienceIntent).toBeNull()
  })
})
