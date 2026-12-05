'use client'

import { useState } from 'react'
import {
  ArrowLeft,
  ExternalLink,
  Folder,
  GitBranch,
  Info,
  Lock,
  Monitor,
} from 'lucide-react'
import {
  ORIGIN_LABEL,
  PURPOSE_LABEL,
  VISIBILITY_LABEL,
  type Project,
} from '@/constants/projects'
import { OriginIcon, PurposeIcon } from './purposeIcons'
import { ProjectPreview } from './ProjectPreview'

interface ProjectDetailProps {
  project: Project
  onBack: () => void
}

export function ProjectDetail({ project, onBack }: ProjectDetailProps) {
  const [tab, setTab] = useState<'info' | 'preview'>('info')
  const [iframeError, setIframeError] = useState(false)

  return (
    <div className="h-full w-full flex flex-col text-white overflow-hidden">
      {/* Top bar */}
      <div className="flex items-center justify-between px-8 pt-6 pb-4 shrink-0 max-w-3xl mx-auto w-full">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-1.5 text-xs text-white/55 hover:text-white transition-colors cursor-pointer"
        >
          <ArrowLeft size={13} />
          Voltar para projetos
        </button>

        <div className="flex items-center gap-1 bg-white/5 rounded-xl p-1 border border-white/10">
          <button
            type="button"
            onClick={() => setTab('info')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs transition-all cursor-pointer ${
              tab === 'info'
                ? 'bg-white/12 text-white'
                : 'text-white/50 hover:text-white/80'
            }`}
          >
            <Info size={12} /> Info
          </button>

          {project.demo && (
            <button
              type="button"
              onClick={() => {
                setTab('preview')
                setIframeError(false)
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs transition-all cursor-pointer ${
                tab === 'preview'
                  ? 'bg-white/12 text-white'
                  : 'text-white/50 hover:text-white/80'
              }`}
            >
              <Monitor size={12} /> Preview
            </button>
          )}
        </div>
      </div>

      {/* Tab: Info */}
      {tab === 'info' && (
        <div className="flex-1 overflow-y-auto overflow-x-hidden">
          <div className="max-w-3xl mx-auto w-full flex flex-col px-8 pb-16 gap-8 pt-4">
            <div
              className={`rounded-3xl p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center gap-6 border ${project.theme.borderColor} bg-black/20 backdrop-blur-sm`}
              style={{
                boxShadow: project.theme.shadowColor,
                background: `linear-gradient(135deg, ${project.theme.glowBg}, rgba(0,0,0,0.3))`,
              }}
            >
              <Folder
                size={46}
                fill="currentColor"
                className={`${project.theme.folderColor} shrink-0`}
              />
              <div className="flex flex-col gap-2">
                <h2 className="text-2xl sm:text-3xl font-bold leading-tight">
                  {project.name}
                </h2>
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border ${
                      project.origin === 'client'
                        ? 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30'
                        : 'bg-white/8 text-white/75 border-white/10'
                    }`}
                  >
                    <OriginIcon origin={project.origin} size={11} />
                    {ORIGIN_LABEL[project.origin]}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-white/65">
                    <PurposeIcon purpose={project.purpose} size={13} />
                    {PURPOSE_LABEL[project.purpose]}
                  </span>
                  <span className="text-white/25">•</span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/8 text-white/70 border border-white/10">
                    {project.visibility === 'private' && <Lock size={10} />}
                    {project.visibility === 'opensource' && <GitBranch size={10} />}
                    {VISIBILITY_LABEL[project.visibility]}
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-white/5 rounded-2xl p-6 sm:p-8 border border-white/10">
              <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                {project.description}
              </p>
            </div>

            <div className="px-1">
              <p className="text-xs text-white/45 uppercase tracking-widest mb-3">
                Stack utilizada
              </p>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs px-3 py-1 bg-white/8 border border-white/10 rounded-full text-white/80"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pb-4">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 bg-white/8 rounded-xl border border-white/12 text-sm text-white/80 hover:bg-white/15 hover:text-white transition-colors"
                >
                  <GitBranch size={14} /> GitHub
                </a>
              )}
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 bg-white/8 rounded-xl border border-white/12 text-sm text-white/80 hover:bg-white/15 hover:text-white transition-colors"
                >
                  <ExternalLink size={14} /> Abrir Demo
                </a>
              )}
              {project.visibility === 'private' && (
                <span className="inline-flex items-center gap-1.5 text-xs text-white/45 px-2">
                  <Lock size={12} />
                  Repositório privado no GitHub
                </span>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Tab: Preview */}
      {tab === 'preview' && project.demo && (
        <ProjectPreview
          name={project.name}
          demoUrl={project.demo}
          hasError={iframeError}
          onError={() => setIframeError(true)}
        />
      )}
    </div>
  )
}
