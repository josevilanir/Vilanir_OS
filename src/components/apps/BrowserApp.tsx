'use client'

import { useState, useRef } from 'react'
import { RotateCcw, ExternalLink, Lock } from 'lucide-react'
import { getDeployedProjects } from '@/constants/projects'
import { PurposeIcon } from './projects/purposeIcons'

const DEPLOYED_PROJECTS = getDeployedProjects()

export default function BrowserApp() {
  const [activeId, setActiveId] = useState(DEPLOYED_PROJECTS[0]?.id ?? '')
  const [isLoading, setIsLoading] = useState(true)
  const iframeRef = useRef<HTMLIFrameElement>(null)

  const active =
    DEPLOYED_PROJECTS.find((p) => p.id === activeId) ?? DEPLOYED_PROJECTS[0]

  if (!active) {
    return (
      <div className="h-full flex items-center justify-center text-white/50 text-sm">
        Nenhum projeto com deploy disponível.
      </div>
    )
  }

  const handleTabChange = (id: string) => {
    if (id === activeId) return
    setActiveId(id)
    setIsLoading(true)
  }

  const handleRefresh = () => {
    setIsLoading(true)
    if (iframeRef.current) {
      iframeRef.current.src = active.demo
    }
  }

  return (
    <div className="flex flex-col h-full overflow-hidden" style={{ background: '#12102a' }}>
      {/* Tab Bar */}
      <div
        className="flex items-end gap-px px-2 pt-2 overflow-x-auto scrollbar-none shrink-0"
        style={{ background: 'rgba(0,0,0,0.3)' }}
      >
        {DEPLOYED_PROJECTS.map((project) => (
          <button
            key={project.id}
            type="button"
            onClick={() => handleTabChange(project.id)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-t-lg text-xs font-medium whitespace-nowrap transition-all duration-150 border-t border-x cursor-pointer ${
              active.id === project.id
                ? 'bg-white/10 text-white border-white/20'
                : 'text-white/45 hover:text-white/75 hover:bg-white/5 border-transparent'
            }`}
          >
            <span className={project.theme.folderColor}>
              <PurposeIcon purpose={project.purpose} size={12} />
            </span>
            <span>{project.name}</span>
          </button>
        ))}
      </div>

      {/* URL / Toolbar */}
      <div
        className="flex items-center gap-2 px-3 py-1.5 shrink-0 border-b"
        style={{ background: 'rgba(0,0,0,0.25)', borderColor: 'rgba(255,255,255,0.08)' }}
      >
        <button
          type="button"
          onClick={handleRefresh}
          title="Recarregar"
          aria-label="Recarregar página"
          className="text-white/45 hover:text-white/85 transition-colors p-1 rounded cursor-pointer"
        >
          <RotateCcw size={12} className={isLoading ? 'animate-spin' : ''} />
        </button>

        <div
          className="flex-1 flex items-center gap-2 rounded-md px-3 py-[5px] border min-w-0"
          style={{ background: 'rgba(255,255,255,0.06)', borderColor: 'rgba(255,255,255,0.10)' }}
        >
          <Lock size={10} className="text-emerald-400/80 shrink-0" />
          <span className="text-white/55 text-[11px] truncate">{active.demo}</span>
        </div>

        <a
          href={active.demo}
          target="_blank"
          rel="noopener noreferrer"
          title="Abrir em nova aba"
          aria-label={`Abrir ${active.name} em nova aba`}
          className="text-white/45 hover:text-white/85 transition-colors p-1 rounded"
        >
          <ExternalLink size={12} />
        </a>
      </div>

      {/* Iframe area */}
      <div className="relative flex-1 overflow-hidden">
        {isLoading && (
          <div
            className="absolute inset-0 flex flex-col items-center justify-center gap-3 z-10"
            style={{ background: '#12102a' }}
          >
            <div className="w-7 h-7 rounded-full border-2 border-white/10 border-t-white/60 animate-spin" />
            <span className="text-white/45 text-xs">Carregando {active.name}…</span>
          </div>
        )}

        <iframe
          ref={iframeRef}
          key={active.id}
          src={active.demo}
          title={active.name}
          className="w-full h-full border-none block"
          onLoad={() => setIsLoading(false)}
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
        />

        {/* Persistent open-in-tab hint */}
        <a
          href={active.demo}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute bottom-3 right-3 flex items-center gap-1.5 text-[11px] text-white/55
            hover:text-white bg-black/50 hover:bg-black/70 backdrop-blur-sm
            border border-white/10 hover:border-white/25 px-2.5 py-1.5 rounded-full
            transition-all duration-150 z-20"
          title="Se o projeto não carregar, abra em nova aba"
        >
          <ExternalLink size={11} />
          Abrir em nova aba
        </a>
      </div>
    </div>
  )
}
