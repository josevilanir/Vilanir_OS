# Portfolio Updates

## Completed — Projects Catalog & Filter Drawer (`1b38434`)
- [x] Unified 30-project catalog in `src/constants/projects.ts` with origin tabs (`Clientes / PRD`, `Pessoais`, `Treinamento`), collapsible purpose/stack filter drawer, `BrowserApp` sync, `Skills` update, and Vitest setup.

## Completed — Experience Vertical Scroll Timeline Wizard
- [x] Bilingual experience timeline data (`src/constants/experience.ts`) with authentic, grounded descriptions (DATAPREV → Freelances → Agência Double → Log — Tecnologia e Sistemas as Desenvolvedor de Sistemas Júnior since 07/07/2026).
- [x] Vertical scroll-synced wizard (`Experience.tsx`, `ExperienceStepper.tsx`, `ExperienceStepCard.tsx`) with `IntersectionObserver` full entry map, `scrollTo` + `scrollend` unlock, `@container` responsiveness, and WCAG 2.2 AA accessibility (`frontend-a11y`).
- [x] OS registration (`public/icons/experience.svg`, `apps.ts` discriminated union, `useWindowStore.ts` guarded functional updates, `Desktop.tsx` v2 icon storage key, `Dock.tsx`, `TerminalApp.tsx` synced `exp`).
- [x] Reviewed by `react-reviewer` and `typescript-reviewer`; all HIGH and key MEDIUM/LOW findings resolved and verified (`13/13` Vitest tests, `tsc`, `eslint`, `next build`).

## Completed — Skills Project Links, OS Animations & Bilingual Resume PDFs
- [x] Skills-to-projects/experiences catalog (`src/constants/skills.ts`) + expandable `SkillCard` (`src/components/apps/skills/SkillCard.tsx`) with direct Demo/GitHub hyperlinks and cross-app OS navigation (`openProject`, `openProjectsWithStack`, `openExperienceStep`) via discriminated intents in `useWindowStore.ts`.
- [x] OS window open/close/minimize/restore animations (`globals.css`, `WindowFrame.tsx`) and smooth card open/close/collapse transitions (`CollapsibleSection.tsx`, `Projects.tsx`, `ProjectFilters.tsx`, `ExperienceTimelineItem.tsx`) with `prefers-reduced-motion` support and WCAG 2.2 AA accessibility fixes from `react-reviewer` & `typescript-reviewer`.
- [x] Regenerated PT (`public/Curriculo_Vilanir.pdf`) and added EN (`public/Resume_Vilanir_EN.pdf`) resumes with all 4 experiences (`Log — Tecnologia e Sistemas`, `Agência Double`, `Freelances`, `DATAPREV`), proper Portuguese accents, and clickable links; wired language-aware download (`getDownloadForLang`) on desktop and mobile in `apps.ts` and `Desktop.tsx`.
- [x] Verified with `24/24` Vitest tests (`skills.test.ts`, `os.test.ts`, `experience.test.ts`, `projects.test.ts`), `tsc --noEmit` (0 errors), targeted `eslint` (0 errors/warnings), and `next build` (exit 0).
