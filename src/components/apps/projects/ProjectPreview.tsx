'use client'

import { Monitor } from 'lucide-react'

interface ProjectPreviewProps {
  name: string
  demoUrl: string
  hasError: boolean
  onError: () => void
}

export function ProjectPreview({
  name,
  demoUrl,
  hasError,
  onError,
}: ProjectPreviewProps) {
  return (
    <div className="flex-1 relative overflow-hidden rounded-2xl mx-6 sm:mx-10 mb-8 max-w-4xl self-center w-full shadow-2xl">
      {hasError ? (
        <div className="h-full flex flex-col items-center justify-center gap-4 bg-white/4 rounded-xl border border-white/10 p-6">
          <Monitor size={32} className="text-white/25" />
          <p className="text-sm text-white/55 text-center max-w-xs leading-relaxed">
            Este site não permite ser exibido em iframe.
            <br />
            <a
              href={demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-400/80 hover:text-cyan-300 underline underline-offset-2 transition-colors"
            >
              Abrir em nova aba
            </a>
          </p>
        </div>
      ) : (
        <iframe
          src={demoUrl}
          className="w-full h-full rounded-xl border border-white/10"
          style={{ background: '#000' }}
          onError={onError}
          title={`${name} preview`}
        />
      )}
    </div>
  )
}
