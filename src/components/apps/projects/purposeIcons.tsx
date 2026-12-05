import {
  BadgeCheck,
  BriefcaseBusiness,
  FlaskConical,
  Globe,
  GraduationCap,
  Layout,
  Smartphone,
  Terminal,
  User,
} from 'lucide-react'
import type { ProjectOrigin, ProjectPurpose } from '@/constants/projects'

export function OriginIcon({
  origin,
  size = 13,
}: {
  origin: ProjectOrigin
  size?: number
}) {
  switch (origin) {
    case 'client':
      return <BadgeCheck size={size} />
    case 'personal':
      return <User size={size} />
    case 'training':
      return <GraduationCap size={size} />
  }
}

export function PurposeIcon({
  purpose,
  size = 13,
}: {
  purpose: ProjectPurpose
  size?: number
}) {
  switch (purpose) {
    case 'management':
      return <BriefcaseBusiness size={size} />
    case 'landing':
      return <Layout size={size} />
    case 'apps':
      return <Globe size={size} />
    case 'mobile':
      return <Smartphone size={size} />
    case 'tooling':
      return <Terminal size={size} />
    case 'labs':
      return <FlaskConical size={size} />
  }
}
