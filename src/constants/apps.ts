import type { AppId } from '@/store/useWindowStore'

export type DownloadAppId = 'resume'
export type DesktopItemId = AppId | DownloadAppId

interface BaseAppConfig {
  readonly labelPt: string
  readonly labelEn: string
  readonly icon: string
}

export interface WindowAppConfig extends BaseAppConfig {
  readonly id: AppId
  readonly type: 'app'
}

export interface DownloadAppConfig extends BaseAppConfig {
  readonly id: DownloadAppId
  readonly type: 'download'
  readonly href: string
}

export type AppConfig = WindowAppConfig | DownloadAppConfig

export const ALL_APPS: readonly AppConfig[] = [
  {
    id: 'about',
    labelPt: 'Sobre Mim',
    labelEn: 'About Me',
    icon: '/icons/about.svg',
    type: 'app',
  },
  {
    id: 'experience',
    labelPt: 'Experiência',
    labelEn: 'Experience',
    icon: '/icons/experience.svg',
    type: 'app',
  },
  {
    id: 'projects',
    labelPt: 'Projetos',
    labelEn: 'Projects',
    icon: '/icons/projects.svg',
    type: 'app',
  },
  {
    id: 'terminal',
    labelPt: 'Terminal',
    labelEn: 'Terminal',
    icon: '/icons/terminal.svg',
    type: 'app',
  },
  {
    id: 'skills',
    labelPt: 'Skills',
    labelEn: 'Skills',
    icon: '/icons/skills.svg',
    type: 'app',
  },
  {
    id: 'contact',
    labelPt: 'Contato',
    labelEn: 'Contact',
    icon: '/icons/contact.svg',
    type: 'app',
  },
  {
    id: 'resume',
    labelPt: 'Currículo',
    labelEn: 'Resume',
    icon: '/icons/resume.svg',
    type: 'download',
    href: '/Curriculo_Vilanir.pdf',
  },
  {
    id: 'browser',
    labelPt: 'Browser',
    labelEn: 'Browser',
    icon: '/icons/browser.svg',
    type: 'app',
  },
]

export const DOCK_APP_IDS: readonly AppId[] = [
  'about',
  'experience',
  'projects',
  'terminal',
  'skills',
  'contact',
]

export const DESKTOP_APP_IDS: readonly DesktopItemId[] = [
  'about',
  'experience',
  'projects',
  'skills',
  'terminal',
  'resume',
]
