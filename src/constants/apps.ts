export type AppConfig = {
  id: string;
  labelPt: string;
  labelEn: string;
  icon: string;
  type: 'app' | 'download';
  href?: string;
};

export const ALL_APPS: AppConfig[] = [
  {
    id: 'about',
    labelPt: 'Sobre Mim',
    labelEn: 'About Me',
    icon: '/icons/about.svg',
    type: 'app'
  },
  {
    id: 'projects',
    labelPt: 'Projetos',
    labelEn: 'Projects',
    icon: '/icons/projects.svg',
    type: 'app'
  },
  {
    id: 'terminal',
    labelPt: 'Terminal',
    labelEn: 'Terminal',
    icon: '/icons/terminal.svg',
    type: 'app'
  },
  {
    id: 'skills',
    labelPt: 'Skills',
    labelEn: 'Skills',
    icon: '/icons/skills.svg',
    type: 'app'
  },
  {
    id: 'contact',
    labelPt: 'Contato',
    labelEn: 'Contact',
    icon: '/icons/contact.svg',
    type: 'app'
  },
  {
    id: 'resume',
    labelPt: 'Currículo',
    labelEn: 'Resume',
    icon: '/icons/resume.svg',
    type: 'download',
    href: '/Curriculo_Vilanir.pdf'
  },
  {
    id: 'browser',
    labelPt: 'Browser',
    labelEn: 'Browser',
    icon: '/icons/browser.svg',
    type: 'app'
  }
];

export const DOCK_APP_IDS = ['about', 'projects', 'terminal', 'skills', 'contact'];
export const DESKTOP_APP_IDS = ['about', 'projects', 'skills', 'terminal', 'resume'];
