'use client'

import { BadgeCheck, ExternalLink, Folder, GitBranch, Lock } from 'lucide-react'
import { PURPOSE_LABEL, type Project } from '@/constants/projects'
import { PurposeIcon } from './purposeIcons'

interface ProjectCardProps {
  project: Project
  onSelect: (project: Project) => void
}

const MAX_VISIBLE_STACK = 3

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const extraStackCount = project.stack.length - MAX_VISIBLE_STACK

  return (
    <article
      className={`group relative h-full flex flex-col rounded-2xl border ${project.theme.borderColor} text-left transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5 active:scale-[0.99] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100 focus-within:ring-2 focus-within:ring-white/50`}
      style={{
        padding: '18px',
        gap: '12px',
        background: `linear-gradient(135deg, ${project.theme.glowBg} 0%, rgba(20,18,35,0.85) 100%)`,
        backdropFilter: 'blur(8px)',
        boxShadow: `${project.theme.shadowColor}, inset 0 1px 0 rgba(255,255,255,0.05)`,
      }}
    >
      {/* Top row: Folder + Status badges */}
      <div className="flex items-start justify-between gap-2">
        <Folder
          size={32}
          fill="currentColor"
          aria-hidden="true"
          className={`${project.theme.folderColor} transition-transform duration-200 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100 shrink-0`}
        />

        <div className="flex items-center gap-1.5 flex-wrap justify-end">
          {project.origin === 'client' && (
            <span className="inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-400/30">
              <BadgeCheck size={10} aria-hidden="true" />
              PRD
            </span>
          )}

          {project.visibility === 'private' && (
            <span className="inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-full bg-white/8 text-white/60 border border-white/10">
              <Lock size={10} aria-hidden="true" />
              Privado
            </span>
          )}

          {project.visibility === 'opensource' && (
            <span className="inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-300 border border-sky-400/30">
              <GitBranch size={10} aria-hidden="true" />
              Open Source
            </span>
          )}
        </div>
      </div>

      {/* Title & purpose — stretched button covers the card cleanly */}
      <div className="flex flex-col text-left gap-1">
        <h3 className="text-[15px] font-bold text-white leading-tight m-0">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="text-left cursor-pointer focus-visible:outline-none after:absolute after:inset-0 after:rounded-2xl"
          >
            {project.name}
          </button>
        </h3>
        <div className="flex items-center gap-1.5 text-white/50 text-xs m-0">
          <PurposeIcon purpose={project.purpose} size={12} />
          <span>{PURPOSE_LABEL[project.purpose]}</span>
        </div>
      </div>

      {/* Stack pills */}
      <div className="flex flex-wrap gap-1.5 mt-auto pt-1">
        {project.stack.slice(0, MAX_VISIBLE_STACK).map((tech) => (
          <span
            key={tech}
            className="text-[11px] rounded-full text-white/75 px-2.5 py-0.5"
            style={{ background: 'rgba(255,255,255,0.07)' }}
          >
            {tech}
          </span>
        ))}
        {extraStackCount > 0 && (
          <span
            className="text-[11px] rounded-full text-white/45 px-2 py-0.5"
            style={{ background: 'rgba(255,255,255,0.05)' }}
          >
            +{extraStackCount}
          </span>
        )}
      </div>

      {/* Quick demo link (sibling above stretched card button) */}
      {project.demo && (
        <a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Demo — ${project.name}`}
          className="relative z-10 inline-flex items-center gap-1.5 self-start min-h-6 text-[11px] px-3 py-1 rounded-lg border border-white/10 text-white/65 hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
          style={{ background: 'rgba(255,255,255,0.05)' }}
        >
          <ExternalLink size={11} aria-hidden="true" />
          Demo
        </a>
      )}
    </article>
  )
}
