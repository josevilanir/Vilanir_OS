import { create } from 'zustand'
import type { ExperienceStepId } from '@/constants/experience'

export type AppId =
  | 'about'
  | 'experience'
  | 'terminal'
  | 'projects'
  | 'skills'
  | 'contact'
  | 'browser'

export type WindowTransitionOrigin = 'open' | 'restore'

export interface WindowInstance {
  readonly id: AppId
  readonly title: string
  readonly isActive: boolean
  readonly isMinimized: boolean
  readonly isMaximized: boolean
  readonly zIndex: number
  readonly lastTransition: WindowTransitionOrigin
}

export type ProjectsNavigationIntent =
  | { readonly kind: 'project'; readonly projectId: string; readonly nonce: number }
  | { readonly kind: 'stack'; readonly stack: string; readonly nonce: number }

export interface ExperienceNavigationIntent {
  readonly stepId: ExperienceStepId
  readonly nonce: number
}

export interface WindowStore {
  readonly windows: readonly WindowInstance[]
  readonly topZIndex: number
  readonly projectsIntent: ProjectsNavigationIntent | null
  readonly experienceIntent: ExperienceNavigationIntent | null
  readonly intentNonce: number
  openWindow: (id: AppId) => void
  closeWindow: (id: AppId) => void
  focusWindow: (id: AppId) => void
  minimizeWindow: (id: AppId) => void
  toggleMaximize: (id: AppId) => void
  openProject: (projectId: string) => void
  openProjectsWithStack: (stack: string) => void
  clearProjectsIntent: () => void
  openExperienceStep: (stepId: ExperienceStepId) => void
  clearExperienceIntent: () => void
}

const INITIAL_Z_INDEX = 100

export const APP_DEFAULTS: Readonly<Record<AppId, { readonly title: string }>> = {
  about: { title: 'Sobre Mim — José Vilanir' },
  experience: { title: 'Experiência — Trajetória' },
  terminal: { title: 'Terminal' },
  projects: { title: 'Projetos' },
  skills: { title: 'Skills & Stack' },
  contact: { title: 'Contato' },
  browser: { title: 'Projetos ao Vivo' },
}

function isKnownAppId(id: string): id is AppId {
  return Object.hasOwn(APP_DEFAULTS, id)
}

function activateHighestVisible(
  windows: readonly WindowInstance[],
): WindowInstance[] {
  let highestId: AppId | null = null
  let highestZ = Number.NEGATIVE_INFINITY

  for (const w of windows) {
    if (!w.isMinimized && w.zIndex > highestZ) {
      highestZ = w.zIndex
      highestId = w.id
    }
  }

  return windows.map((w) => {
    const shouldBeActive = w.id === highestId
    return w.isActive === shouldBeActive ? w : { ...w, isActive: shouldBeActive }
  })
}

function upsertOpenedWindow(
  state: Pick<WindowStore, 'windows' | 'topZIndex'>,
  id: AppId,
): Pick<WindowStore, 'windows' | 'topZIndex'> | null {
  if (!isKnownAppId(id)) return null
  const config = APP_DEFAULTS[id]

  const existing = state.windows.find((w) => w.id === id)
  if (existing) {
    if (existing.isActive && !existing.isMinimized) {
      return { windows: state.windows, topZIndex: state.topZIndex }
    }
    const nextZ = state.topZIndex + 1
    const transition: WindowTransitionOrigin = existing.isMinimized
      ? 'restore'
      : existing.lastTransition
    return {
      windows: state.windows.map((w) => {
        if (w.id === id) {
          return {
            ...w,
            isMinimized: false,
            isActive: true,
            zIndex: nextZ,
            lastTransition: transition,
          }
        }
        return w.isActive ? { ...w, isActive: false } : w
      }),
      topZIndex: nextZ,
    }
  }

  const nextZ = state.topZIndex + 1
  const newWindow: WindowInstance = {
    id,
    title: config.title,
    isActive: true,
    isMinimized: false,
    isMaximized: false,
    zIndex: nextZ,
    lastTransition: 'open',
  }
  return {
    windows: [
      ...state.windows.map((w) => (w.isActive ? { ...w, isActive: false } : w)),
      newWindow,
    ],
    topZIndex: nextZ,
  }
}

export const useWindowStore = create<WindowStore>((set) => ({
  windows: [],
  topZIndex: INITIAL_Z_INDEX,
  projectsIntent: null,
  experienceIntent: null,
  intentNonce: 0,

  openWindow: (id) => {
    set((state) => {
      const next = upsertOpenedWindow(state, id)
      if (!next) return state
      if (next.windows === state.windows && next.topZIndex === state.topZIndex) {
        return state
      }
      return next
    })
  },

  closeWindow: (id) => {
    set((state) => {
      const remaining = state.windows.filter((w) => w.id !== id)
      if (remaining.length === state.windows.length) return state
      return {
        windows: activateHighestVisible(remaining),
        topZIndex: remaining.length === 0 ? INITIAL_Z_INDEX : state.topZIndex,
        projectsIntent: id === 'projects' ? null : state.projectsIntent,
        experienceIntent: id === 'experience' ? null : state.experienceIntent,
      }
    })
  },

  focusWindow: (id) => {
    set((state) => {
      const target = state.windows.find((w) => w.id === id)
      if (!target || target.isMinimized || target.isActive) {
        return state
      }
      const nextZ = state.topZIndex + 1
      return {
        windows: state.windows.map((w) => {
          if (w.id === id) return { ...w, isActive: true, zIndex: nextZ }
          return w.isActive ? { ...w, isActive: false } : w
        }),
        topZIndex: nextZ,
      }
    })
  },

  minimizeWindow: (id) => {
    set((state) => {
      const target = state.windows.find((w) => w.id === id)
      if (!target || target.isMinimized) return state
      const updated = state.windows.map((w) =>
        w.id === id ? { ...w, isMinimized: true, isActive: false } : w,
      )
      return {
        windows: activateHighestVisible(updated),
      }
    })
  },

  toggleMaximize: (id) => {
    set((state) => {
      const target = state.windows.find((w) => w.id === id)
      if (!target || target.isMinimized) return state
      return {
        windows: state.windows.map((w) =>
          w.id === id ? { ...w, isMaximized: !w.isMaximized } : w,
        ),
      }
    })
  },

  openProject: (projectId) => {
    const trimmed = projectId.trim()
    if (!trimmed) return
    set((state) => {
      const nextWin = upsertOpenedWindow(state, 'projects')
      if (!nextWin) return state
      const nextNonce = state.intentNonce + 1
      return {
        ...nextWin,
        projectsIntent: { kind: 'project', projectId: trimmed, nonce: nextNonce },
        intentNonce: nextNonce,
      }
    })
  },

  openProjectsWithStack: (stack) => {
    const trimmed = stack.trim()
    if (!trimmed) return
    set((state) => {
      const nextWin = upsertOpenedWindow(state, 'projects')
      if (!nextWin) return state
      const nextNonce = state.intentNonce + 1
      return {
        ...nextWin,
        projectsIntent: { kind: 'stack', stack: trimmed, nonce: nextNonce },
        intentNonce: nextNonce,
      }
    })
  },

  clearProjectsIntent: () => {
    set((state) => (state.projectsIntent ? { projectsIntent: null } : state))
  },

  openExperienceStep: (stepId) => {
    set((state) => {
      const nextWin = upsertOpenedWindow(state, 'experience')
      if (!nextWin) return state
      const nextNonce = state.intentNonce + 1
      return {
        ...nextWin,
        experienceIntent: { stepId, nonce: nextNonce },
        intentNonce: nextNonce,
      }
    })
  },

  clearExperienceIntent: () => {
    set((state) => (state.experienceIntent ? { experienceIntent: null } : state))
  },
}))
