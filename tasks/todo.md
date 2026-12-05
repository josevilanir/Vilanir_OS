# Portfolio Updates

## Completed — Projects Catalog & Filter Drawer (`1b38434`)
- [x] Unified 30-project catalog in `src/constants/projects.ts` with origin tabs (`Clientes / PRD`, `Pessoais`, `Treinamento`), collapsible purpose/stack filter drawer, `BrowserApp` sync, `Skills` update, and Vitest setup.

## Completed — Experience Vertical Scroll Timeline Wizard
- [x] Bilingual experience timeline data (`src/constants/experience.ts`) with authentic, grounded descriptions (DATAPREV → Freelances → Agência Double → Log — Tecnologia e Sistemas as Desenvolvedor de Sistemas Júnior since 07/07/2026).
- [x] Vertical scroll-synced wizard (`Experience.tsx`, `ExperienceStepper.tsx`, `ExperienceStepCard.tsx`) with `IntersectionObserver` full entry map, `scrollTo` + `scrollend` unlock, `@container` responsiveness, and WCAG 2.2 AA accessibility (`frontend-a11y`).
- [x] OS registration (`public/icons/experience.svg`, `apps.ts` discriminated union, `useWindowStore.ts` guarded functional updates, `Desktop.tsx` v2 icon storage key, `Dock.tsx`, `TerminalApp.tsx` synced `exp`).
- [x] Reviewed by `react-reviewer` and `typescript-reviewer`; all HIGH and key MEDIUM/LOW findings resolved and verified (`13/13` Vitest tests, `tsc`, `eslint`, `next build`).
