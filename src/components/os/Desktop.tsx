'use client'

import dynamic from 'next/dynamic'
import { useState, useCallback, useRef, useSyncExternalStore } from 'react'
import { Rnd } from 'react-rnd'
import { useWindowStore } from '@/store/useWindowStore'
import { useLanguageStore } from '@/store/useLanguageStore'
import TopBar from './TopBar'
import Dock from './Dock'
import WindowFrame from './WindowFrame'
import TitleUpdater from './TitleUpdater'

import {
  ALL_APPS,
  DESKTOP_APP_IDS,
  getDownloadForLang,
  type AppConfig,
} from '@/constants/apps'

// Lazy load apps
const AboutMe = dynamic(() => import('@/components/apps/AboutMe'))
const Experience = dynamic(() => import('@/components/apps/Experience'))
const TerminalApp = dynamic(() => import('@/components/apps/TerminalApp'))
const Projects = dynamic(() => import('@/components/apps/Projects'))
const Skills = dynamic(() => import('@/components/apps/Skills'))
const Contact = dynamic(() => import('@/components/apps/Contact'))
const BrowserApp = dynamic(() => import('@/components/apps/BrowserApp'))

const APP_COMPONENTS = {
  about: AboutMe,
  experience: Experience,
  terminal: TerminalApp,
  projects: Projects,
  skills: Skills,
  contact: Contact,
  browser: BrowserApp,
}

const APP_SIZES: Record<string, { w: number; h: number }> = {
  about: { w: 820, h: 640 },
  experience: { w: 940, h: 650 },
  terminal: { w: 800, h: 600 },
  projects: { w: 820, h: 600 },
  skills: { w: 820, h: 600 },
  contact: { w: 600, h: 500 },
  browser: { w: 940, h: 620 },
}

function subscribeMobile(cb: () => void) {
  const mq = window.matchMedia('(max-width: 767px)')
  mq.addEventListener('change', cb)
  return () => mq.removeEventListener('change', cb)
}
const getMobileSnapshot = () => window.matchMedia('(max-width: 767px)').matches
const getMobileServerSnapshot = () => false

const DESKTOP_ICONS = ALL_APPS.filter((app) => DESKTOP_APP_IDS.includes(app.id))

type IconPositions = Record<string, { x: number; y: number }>

const DEFAULT_ICON_POSITIONS: IconPositions = {
  about:      { x: 16, y: 16 },
  experience: { x: 16, y: 104 },
  projects:   { x: 16, y: 192 },
  skills:     { x: 16, y: 280 },
  terminal:   { x: 16, y: 368 },
  resume:     { x: 104, y: 16 },
}

const ICON_POSITIONS_STORAGE_KEY = 'vilanir-icon-positions-v2'
const iconPositionListeners = new Set<() => void>()
let cachedIconPositionsRaw: string | null | undefined
let cachedIconPositions: IconPositions = DEFAULT_ICON_POSITIONS

function subscribeIconPositions(cb: () => void) {
  iconPositionListeners.add(cb)
  const onStorage = (e: StorageEvent) => {
    if (e.key === ICON_POSITIONS_STORAGE_KEY) cb()
  }
  window.addEventListener('storage', onStorage)
  return () => {
    iconPositionListeners.delete(cb)
    window.removeEventListener('storage', onStorage)
  }
}

function getIconPositionsSnapshot(): IconPositions {
  try {
    const raw = localStorage.getItem(ICON_POSITIONS_STORAGE_KEY)
    if (raw === cachedIconPositionsRaw) return cachedIconPositions
    cachedIconPositionsRaw = raw
    cachedIconPositions = raw
      ? { ...DEFAULT_ICON_POSITIONS, ...JSON.parse(raw) }
      : DEFAULT_ICON_POSITIONS
    return cachedIconPositions
  } catch {
    return DEFAULT_ICON_POSITIONS
  }
}

const getIconPositionsServerSnapshot = () => DEFAULT_ICON_POSITIONS

function saveIconPosition(id: string, x: number, y: number) {
  const next: IconPositions = { ...getIconPositionsSnapshot(), [id]: { x, y } }
  const raw = JSON.stringify(next)
  cachedIconPositionsRaw = raw
  cachedIconPositions = next
  try {
    localStorage.setItem(ICON_POSITIONS_STORAGE_KEY, raw)
  } catch {
    // Ignore storage quota or private mode failures
  }
  iconPositionListeners.forEach((cb) => cb())
}

export default function Desktop() {
  const windows = useWindowStore((s) => s.windows)
  const openWindow = useWindowStore((s) => s.openWindow)
  const lang = useLanguageStore((s) => s.lang)
  const isMobile = useSyncExternalStore(
    subscribeMobile,
    getMobileSnapshot,
    getMobileServerSnapshot,
  )
  const iconPositions = useSyncExternalStore(
    subscribeIconPositions,
    getIconPositionsSnapshot,
    getIconPositionsServerSnapshot,
  )

  const [selectedIcon, setSelectedIcon] = useState<string | null>(null)
  const isDraggingRef = useRef(false)

  const handleIconDragStop = useCallback((id: string, x: number, y: number) => {
    saveIconPosition(id, x, y)
    window.requestAnimationFrame(() => {
      isDraggingRef.current = false
    })
  }, [])

  const triggerDownload = useCallback((href: string, filename: string) => {
    const a = document.createElement('a')
    a.href = href
    a.download = filename
    a.rel = 'noopener noreferrer'
    document.body.appendChild(a)
    a.click()
    a.remove()
  }, [])

  const handleIconClick = useCallback((icon: AppConfig) => {
    if (isDraggingRef.current) return
    setSelectedIcon(icon.id)

    if (icon.type === 'download') {
      const asset = getDownloadForLang(icon, lang)
      triggerDownload(asset.href, asset.filename)
    } else {
      openWindow(icon.id)
    }
  }, [lang, openWindow, triggerDownload])

  const visibleWindows = windows.filter((w) => !w.isMinimized)

  return (
    <div
      className="relative w-screen h-screen overflow-hidden select-none"
      style={{
        background: 'linear-gradient(135deg, #0f0c29 0%, #302b63 40%, #24243e 70%, #0f0c29 100%)',
      }}
    >
      {/* Animated background blobs */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-blue-600/20 blur-[120px] animate-pulse motion-reduce:animate-none"
          style={{ animationDuration: '6s' }}
        />
        <div
          className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full bg-purple-600/15 blur-[100px] animate-pulse motion-reduce:animate-none"
          style={{ animationDuration: '8s', animationDelay: '2s' }}
        />
        <div
          className="absolute top-1/2 right-1/3 w-64 h-64 rounded-full bg-cyan-500/10 blur-[80px] animate-pulse motion-reduce:animate-none"
          style={{ animationDuration: '10s', animationDelay: '4s' }}
        />
      </div>

      <TitleUpdater />
      <TopBar />

      {/* Desktop area (between TopBar and Dock) */}
      <div
        className="absolute inset-0 top-7 bottom-20"
        onClick={() => setSelectedIcon(null)}
      >
        {/* Mobile: centered icon grid with single-tap to open */}
        {isMobile ? (
          <div className="flex items-center justify-center h-full">
            <div className="flex flex-wrap justify-center gap-6 px-8 max-w-xs">
              {DESKTOP_ICONS.map((icon) => (
                <button
                  key={icon.id}
                  type="button"
                  className="flex flex-col items-center gap-2 group active:scale-95 transition-transform duration-100 motion-reduce:transition-none motion-reduce:active:scale-100 rounded-xl p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                  onClick={(e) => {
                    e.stopPropagation()
                    if (icon.type === 'download') {
                      const asset = getDownloadForLang(icon, lang)
                      triggerDownload(asset.href, asset.filename)
                    } else {
                      openWindow(icon.id)
                    }
                  }}
                >
                  <div className="w-16 h-16 flex items-center justify-center drop-shadow-lg">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={icon.icon} alt="" className="w-full h-full object-contain" />
                  </div>
                  <span className="text-white text-[11px] font-medium text-center leading-tight drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]">
                    {lang === 'pt' ? icon.labelPt : icon.labelEn}
                  </span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          /* Desktop: draggable icons */
          DESKTOP_ICONS.map((icon) => {
            const pos = iconPositions[icon.id] ?? DEFAULT_ICON_POSITIONS[icon.id]
            const isSelected = selectedIcon === icon.id
            return (
              <Rnd
                key={icon.id}
                position={pos}
                size={{ width: 72, height: 88 }}
                enableResizing={false}
                dragAxis="both"
                bounds="parent"
                onDragStart={() => { isDraggingRef.current = false }}
                onDrag={() => { isDraggingRef.current = true }}
                onDragStop={(_e, d) => handleIconDragStop(icon.id, d.x, d.y)}
                style={{ zIndex: 10 }}
                className="cursor-default"
              >
                <button
                  type="button"
                  className="flex flex-col items-center gap-1 w-full h-full group rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                  onClick={(e) => { e.stopPropagation(); handleIconClick(icon) }}
                >
                  <div
                    className={`w-14 h-14 flex items-center justify-center transition-all duration-150 motion-reduce:transition-none ${
                      isSelected ? 'brightness-75' : 'group-hover:drop-shadow-xl'
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={icon.icon}
                      alt=""
                      className={`w-full h-full object-contain transition-transform duration-150 motion-reduce:transition-none ${
                        isSelected ? 'scale-95' : 'group-hover:scale-105'
                      }`}
                    />
                  </div>
                  <span
                    className={`text-white text-[11px] font-medium text-center leading-tight px-1 rounded shadow-sm ${
                      isSelected ? 'bg-blue-500/60' : 'drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]'
                    }`}
                  >
                    {lang === 'pt' ? icon.labelPt : icon.labelEn}
                  </span>
                </button>
              </Rnd>
            )
          })
        )}

        {/* Windows */}
        {visibleWindows.map((win) => {
          const AppComponent = APP_COMPONENTS[win.id]
          const size = APP_SIZES[win.id]
          return (
            <WindowFrame
              key={win.id}
              id={win.id}
              title={win.title}
              isActive={win.isActive}
              isMaximized={win.isMaximized}
              zIndex={win.zIndex}
              lastTransition={win.lastTransition}
              defaultWidth={size.w}
              defaultHeight={size.h}
            >
              <AppComponent />
            </WindowFrame>
          )
        })}
      </div>

      <Dock />
    </div>
  )
}
