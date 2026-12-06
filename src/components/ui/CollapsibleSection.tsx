import type { ReactNode } from 'react'

interface CollapsibleSectionProps {
  id?: string
  isOpen: boolean
  children: ReactNode
  className?: string
}

export function CollapsibleSection({
  id,
  isOpen,
  children,
  className = '',
}: CollapsibleSectionProps) {
  return (
    <div
      id={id}
      aria-hidden={!isOpen || undefined}
      inert={!isOpen}
      className={`grid transition-[grid-template-rows,opacity] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
      } ${className}`}
    >
      <div className="overflow-hidden min-h-0">
        <div
          className={`transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
            isOpen ? 'translate-y-0' : '-translate-y-1.5'
          }`}
        >
          {children}
        </div>
      </div>
    </div>
  )
}
