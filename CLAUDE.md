# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Context

- Owner: Jaswanth Mithireddy
- Purpose: Personal portfolio website
- Target roles: Data Scientist, Data Engineer, AI Engineer
- Tech stack: React + Vite + Tailwind CSS
- Hosting: GitHub Pages (repo name `jaswanth-portfolio`)

## Commands

```bash
npm install       # install deps
npm run dev       # dev server (Vite, host 0.0.0.0)
npm run build     # production build to dist/ — required before finalizing app changes
npm run preview   # preview production build
```

No lint or test scripts/configs exist in this repo (no ESLint/Prettier config, no test runner). Don't assume `npm run lint` or `npm test` exist.

## Architecture

Single-page app, no router. `src/App.jsx` composes one page from stacked `<Section>`s (`Header`, `Hero`, then `AboutSection`, `SkillsSection`, `CertificationsSection`, `ExperienceSection`, `ProjectsSection`, `EducationSection`, `ResumeSection`, `ContactSection`), each keyed to an `id` used for in-page nav anchors (`#about`, `#skills`, ...). Nav items list lives in `App.jsx` as `navItems`.

All copy and structured content (roles, about text, skills, certifications, experience, projects, education, honors, resume metadata, contact links) lives in `src/data/portfolio.js` as a single `portfolio` object — components read from it, they don't hardcode content. When asked to update site content, edit `portfolio.js`, not the components.

`src/components/*` are presentational, mostly stateless, one component per repeated card/pattern (`ProjectCard`, `ExperienceItem`, `CertificationCard`, `MetricCard`, `SkillGroup`, `ContactCard`, `Pill`, `Section`). `Section` is the shared wrapper (id, eyebrow, title, className) used by every page section.

`Header` is the one stateful piece of note: tracks active nav section via scroll position (`IntersectionObserver`-style rAF scroll listener) plus a manual override window (`manualActiveUntil`) so clicking a nav link doesn't get immediately overridden by the scroll handler.

Resume file is a static asset at `public/Jaswanth_Mithireddy.pdf`, referenced via `import.meta.env.BASE_URL` + filename from `portfolio.resume`, not a hardcoded path (must respect the `/jaswanth-portfolio/` base path).

Deploy: `.github/workflows/deploy.yml` builds and publishes `dist/` to GitHub Pages on push to `main`/`master`.

## Core Rules

- Do not build the website until explicitly asked.
- Prefer small, focused changes that are easy to review.
- Keep implementation details consistent with React, Vite, and Tailwind CSS conventions.
- Use reusable React components for repeated UI patterns instead of duplicating markup.
- Store portfolio content in `src/data/portfolio.js` so content can be updated separately from presentation logic.
- Keep components presentational when possible, and keep data transformation logic close to the data layer.

## GitHub Pages Deployment

- Vite `base` is `/jaswanth-portfolio/` (`vite.config.js`) — do not change unless the repo is renamed.
- Before finalizing any code changes that affect the app, run `npm run build`. Treat a successful build as the minimum verification step before handing off website changes.

## Documentation Maintenance

After major changes, update:

- `CHANGELOG.md`
- `PROJECT_STATUS.md`
- `NEXT_STEPS.md`

Keep these files current enough that a new contributor can quickly understand what changed, what works, and what should happen next.

## Context Handoff

- When the working context becomes long, compress the important project state into `HANDOFF.md`.
- Include current goals, completed work, pending decisions, known issues, and verification status.
- Keep `HANDOFF.md` practical and concise so another agent can continue without rereading the entire conversation.
