import { create } from 'zustand'

export type AppId =
  | 'about'
  | 'experience'
  | 'terminal'
  | 'projects'
  | 'skills'
  | 'contact'
  | 'browser'

export interface WindowInstance {
  readonly id: AppId
  readonly title: string
  readonly isActive: boolean
  readonly isMinimized: boolean
  readonly isMaximized: boolean
  readonly zIndex: number
}

export interface WindowStore {
  readonly windows: readonly WindowInstance[]
  readonly topZIndex: number
  openWindow: (id: AppId) => void
  closeWindow: (id: AppId) => void
  focusWindow: (id: AppId) => void
  minimizeWindow: (id: AppId) => void
  toggleMaximize: (id: AppId) => void
}

export const APP_DEFAULTS: Readonly<Record<AppId, { readonly title: string }>> = {
  about: { title: 'Sobre Mim — José Vilanir' },
  experience: { title: 'Experiência — Trajetória' },
  terminal: { title: 'Terminal' },
  projects: { title: 'Projetos' },
  skills: { title: 'Skills & Stack' },
  contact: { title: 'Contato' },
  browser: { title: 'Projetos ao Vivo' },
}

function activateHighestVisible(
  windows: readonly WindowInstance[],
): WindowInstance[] {
  let highestId: AppId | null = null
  let highestZ = -1

  for (const w of windows) {
    if (!w.isMinimized && w.zIndex > highestZ) {
      highestZ = w.zIndex
      highestId = w.id
    }
  }

  return windows.map((w) => ({
    ...w,
    isActive: w.id === highestId,
  }))
}

export const useWindowStore = create<WindowStore>((set) => ({
  windows: [],
  topZIndex: 100,

  openWindow: (id) => {
    const config = APP_DEFAULTS[id]
    if (!config) return

    set((state) => {
      const existing = state.windows.find((w) => w.id === id)
      if (existing) {
        if (existing.isActive && !existing.isMinimized) {
          return state
        }
        const nextZ = state.topZIndex + 1
        return {
          windows: state.windows.map((w) =>
            w.id === id
              ? { ...w, isMinimized: false, isActive: true, zIndex: nextZ }
              : { ...w, isActive: false },
          ),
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
      }
      return {
        windows: [
          ...state.windows.map((w) => ({ ...w, isActive: false })),
          newWindow,
        ],
        topZIndex: nextZ,
      }
    })
  },

  closeWindow: (id) => {
    set((state) => {
      const remaining = state.windows.filter((w) => w.id !== id)
      if (remaining.length === state.windows.length) return state
      return {
        windows: activateHighestVisible(remaining),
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
        windows: state.windows.map((w) =>
          w.id === id
            ? { ...w, isActive: true, zIndex: nextZ }
            : { ...w, isActive: false },
        ),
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
    set((state) => ({
      windows: state.windows.map((w) =>
        w.id === id ? { ...w, isMaximized: !w.isMaximized } : w,
      ),
    }))
  },
}))
