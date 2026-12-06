'use client'

import { useState, useRef, useEffect, useCallback, useSyncExternalStore } from 'react'
import { Rnd } from 'react-rnd'
import { X, Minus, Maximize2, Minimize2 } from 'lucide-react'
import { useLanguageStore } from '@/store/useLanguageStore'
import {
  useWindowStore,
  type AppId,
  type WindowTransitionOrigin,
} from '@/store/useWindowStore'

interface WindowFrameProps {
  id: AppId
  title: string
  isActive: boolean
  isMaximized: boolean
  zIndex: number
  lastTransition: WindowTransitionOrigin
  children: React.ReactNode
  defaultWidth?: number
  defaultHeight?: number
}

type ExitMode = 'closing' | 'minimizing' | null

const CLOSE_FALLBACK_MS = 210
const MINIMIZE_FALLBACK_MS = 250

function subscribeMobile(cb: () => void) {
  const mq = window.matchMedia('(max-width: 767px)')
  mq.addEventListener('change', cb)
  return () => mq.removeEventListener('change', cb)
}
const getMobileSnapshot = () => window.matchMedia('(max-width: 767px)').matches
const getMobileServerSnapshot = () => false

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

export default function WindowFrame({
  id,
  title,
  isActive,
  isMaximized,
  zIndex,
  lastTransition,
  children,
  defaultWidth = 680,
  defaultHeight = 480,
}: WindowFrameProps) {
  const lang = useLanguageStore((s) => s.lang)
  const closeWindow = useWindowStore((s) => s.closeWindow)
  const focusWindow = useWindowStore((s) => s.focusWindow)
  const minimizeWindow = useWindowStore((s) => s.minimizeWindow)
  const toggleMaximize = useWindowStore((s) => s.toggleMaximize)

  const [defaultPos] = useState(() => ({
    x: Math.random() * 80 + 60,
    y: Math.random() * 80 + 60,
  }))
  const [exitMode, setExitMode] = useState<ExitMode>(null)
  const exitTimerRef = useRef<number | null>(null)
  const exitCommittedRef = useRef(false)

  const isMobile = useSyncExternalStore(
    subscribeMobile,
    getMobileSnapshot,
    getMobileServerSnapshot,
  )
  const forceFullscreen = isMaximized

  const clearExitTimer = useCallback(() => {
    if (exitTimerRef.current !== null) {
      window.clearTimeout(exitTimerRef.current)
      exitTimerRef.current = null
    }
  }, [])

  useEffect(() => clearExitTimer, [clearExitTimer])

  const commitExit = useCallback(
    (mode: Exclude<ExitMode, null>) => {
      if (exitCommittedRef.current) return
      exitCommittedRef.current = true
      clearExitTimer()
      if (mode === 'closing') {
        closeWindow(id)
      } else {
        minimizeWindow(id)
      }
    },
    [clearExitTimer, closeWindow, id, minimizeWindow],
  )

  const startExit = useCallback(
    (mode: Exclude<ExitMode, null>) => {
      if (exitMode !== null) return
      if (prefersReducedMotion()) {
        commitExit(mode)
        return
      }
      setExitMode(mode)
      const fallbackMs =
        mode === 'closing' ? CLOSE_FALLBACK_MS : MINIMIZE_FALLBACK_MS
      exitTimerRef.current = window.setTimeout(() => commitExit(mode), fallbackMs)
    },
    [commitExit, exitMode],
  )

  const handleShellAnimationEnd = useCallback(
    (e: React.AnimationEvent<HTMLDivElement>) => {
      if (e.target !== e.currentTarget) return
      if (exitMode === 'closing' || exitMode === 'minimizing') {
        commitExit(exitMode)
      }
    },
    [commitExit, exitMode],
  )

  // Mobile drag state
  const [mobilePos, setMobilePos] = useState({ x: 0, y: 28 })
  const dragRef = useRef<{
    startX: number
    startY: number
    origX: number
    origY: number
  } | null>(null)

  function onTitleTouchStart(e: React.TouchEvent) {
    focusWindow(id)
    const t = e.touches[0]
    dragRef.current = {
      startX: t.clientX,
      startY: t.clientY,
      origX: mobilePos.x,
      origY: mobilePos.y,
    }
  }

  function onTitleTouchMove(e: React.TouchEvent) {
    if (!dragRef.current) return
    const t = e.touches[0]
    const dx = t.clientX - dragRef.current.startX
    const dy = t.clientY - dragRef.current.startY
    const newX = dragRef.current.origX + dx
    const newY = Math.max(28, dragRef.current.origY + dy)
    setMobilePos({ x: newX, y: newY })
  }

  function onTitleTouchEnd() {
    dragRef.current = null
  }

  const closeLabel = lang === 'pt' ? 'Fechar' : 'Close'
  const minimizeLabel = lang === 'pt' ? 'Minimizar' : 'Minimize'
  const maximizeLabel = forceFullscreen
    ? lang === 'pt'
      ? 'Restaurar'
      : 'Restore'
    : lang === 'pt'
      ? 'Maximizar'
      : 'Maximize'

  const motionClass =
    exitMode === 'closing'
      ? 'os-window-close pointer-events-none origin-center'
      : exitMode === 'minimizing'
        ? 'os-window-minimize pointer-events-none origin-bottom'
        : lastTransition === 'restore'
          ? 'os-window-restore origin-bottom'
          : 'os-window-open origin-center'

  const windowShell = (mobileMode: boolean) => (
    <div
      role="region"
      aria-label={title}
      onAnimationEnd={handleShellAnimationEnd}
      className={`flex flex-col h-full overflow-hidden transition-[box-shadow,border-radius,border-color] duration-200 motion-reduce:transition-none ${
        forceFullscreen && !mobileMode ? 'rounded-none' : 'rounded-xl'
      } ${motionClass} ${
        isActive
          ? 'shadow-[0_24px_80px_rgba(0,0,0,0.55)] ring-1 ring-white/20'
          : 'shadow-[0_8px_32px_rgba(0,0,0,0.4)] ring-1 ring-white/10'
      } bg-white/10 backdrop-blur-2xl border border-white/20`}
    >
      {/* Title bar */}
      <div
        className={`${mobileMode ? '' : 'window-drag-handle'} flex items-center gap-2 px-2.5 h-10 shrink-0 select-none ${
          isActive ? 'bg-white/10' : 'bg-white/5'
        } border-b border-white/10 ${
          mobileMode ? 'cursor-grab active:cursor-grabbing' : 'cursor-move'
        }`}
        onDoubleClick={mobileMode ? undefined : () => toggleMaximize(id)}
        onTouchStart={mobileMode ? onTitleTouchStart : undefined}
        onTouchMove={mobileMode ? onTitleTouchMove : undefined}
        onTouchEnd={mobileMode ? onTitleTouchEnd : undefined}
      >
        <div className="flex items-center group">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              startExit('closing')
            }}
            className="w-6 h-6 rounded-full flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
            title={closeLabel}
            aria-label={closeLabel}
          >
            <span className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-400 active:scale-90 transition-[background-color,transform] motion-reduce:transition-none motion-reduce:active:scale-100 flex items-center justify-center">
              <X
                size={7}
                aria-hidden="true"
                className="text-red-950 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100"
              />
            </span>
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              startExit('minimizing')
            }}
            className="w-6 h-6 rounded-full flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
            title={minimizeLabel}
            aria-label={minimizeLabel}
          >
            <span className="w-3 h-3 rounded-full bg-yellow-400 hover:bg-yellow-300 active:scale-90 transition-[background-color,transform] motion-reduce:transition-none motion-reduce:active:scale-100 flex items-center justify-center">
              <Minus
                size={7}
                aria-hidden="true"
                className="text-yellow-950 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100"
              />
            </span>
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              toggleMaximize(id)
            }}
            className="w-6 h-6 rounded-full flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
            title={maximizeLabel}
            aria-label={maximizeLabel}
          >
            <span className="w-3 h-3 rounded-full bg-green-500 hover:bg-green-400 active:scale-90 transition-[background-color,transform] motion-reduce:transition-none motion-reduce:active:scale-100 flex items-center justify-center">
              {forceFullscreen ? (
                <Minimize2
                  size={7}
                  aria-hidden="true"
                  className="text-green-950 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100"
                />
              ) : (
                <Maximize2
                  size={7}
                  aria-hidden="true"
                  className="text-green-950 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100"
                />
              )}
            </span>
          </button>
        </div>
        <span className="flex-1 text-center text-xs font-medium text-white/70 truncate pr-16">
          {title}
        </span>
      </div>

      {/* Content */}
      <div className="flex-1 min-h-0 overflow-y-auto" style={{ touchAction: 'pan-y' }}>
        {children}
      </div>
    </div>
  )

  if (isMobile) {
    return (
      <div
        className="fixed"
        style={{
          left: `${mobilePos.x}px`,
          top: `${mobilePos.y}px`,
          width: '100vw',
          height: forceFullscreen ? 'calc(100dvh - 108px)' : '50dvh',
          zIndex,
        }}
        onMouseDown={() => focusWindow(id)}
        onFocusCapture={() => focusWindow(id)}
      >
        {windowShell(true)}
      </div>
    )
  }

  return (
    <Rnd
      default={{
        x: defaultPos.x,
        y: defaultPos.y,
        width: defaultWidth,
        height: defaultHeight,
      }}
      {...(forceFullscreen
        ? {
            position: { x: 0, y: 0 },
            size: { width: '100%', height: 'calc(100% - 0px)' },
            disableDragging: true,
            enableResizing: false,
          }
        : {
            disableDragging: false,
            enableResizing: true,
          })}
      minWidth={340}
      minHeight={240}
      dragHandleClassName="window-drag-handle"
      style={{ zIndex }}
      onMouseDown={() => focusWindow(id)}
      onFocusCapture={() => focusWindow(id)}
      className="absolute"
      bounds="parent"
    >
      {windowShell(false)}
    </Rnd>
  )
}
