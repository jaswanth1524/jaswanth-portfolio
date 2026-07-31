# Project Status

## Overview

- Owner: Jaswanth Mithireddy
- Purpose: Personal portfolio website
- Target roles: Data Scientist, Data Engineer, AI Engineer
- Tech stack: React + Vite + Tailwind CSS
- Hosting: GitHub Pages
- Repository name: `jaswanth-portfolio`

## Current State

### Resume refresh — branch `feat/resume-2026-refresh` (2026-07-30)

- The site's content layer now matches the July 2026 resume. `src/data/portfolio.js` is the only source file that changed; no component was touched.
- The served resume PDF is the new one. `public/Jaswanth_Mithireddy.pdf` and the built `dist/` copy both hash to `4bf0642f663d0f6bbc7422046f47c283a204cc623c2060609dcb43745f6f516b`, matching the source file. The orphan `public/Jaswanth_Mithireddy_Profile.pdf` was deleted.
- New material on the site: the Context Engineering ontology layer (timeline, entity resolver, MCP tools, 500+ users on Power BI), a demand forecasting model (+40% accuracy), and executive-facing agentic agents on Databricks Metric Views. These appear as six bullets on the current role and two new project cards.
- Content decisions, confirmed with the owner: all 7 certifications stay (the resume lists 3 because it is page-limited; the other 4 have live credential URLs); the ADEPT NLP Intern and Coding Ninjas roles stay even though the resume dropped them; the current role's company heading stays `Palni Inc` with Marvell Technology named as the engagement.
- Counters all re-derive correctly: 4 domains · 45 columns, 6 runs, 10 rows returned, 7 verified.
- Verified with an ephemeral Playwright probe: 31/33 checks green. The two failures were a probe bug (CSS `text-transform: uppercase` makes `innerText` return `● RUNNING`, not `● running`) and a pre-existing 5px header overflow at 375px that reproduces identically on `main`.

### Lakehouse Console redesign — branch `feat/lakehouse-console` (2026-07-28) — merged

- The approved design handoff in `~/Downloads/Advanced_Portfolio_UI_Concepts/` has been ported in full. The site now opens on a scripted analytics console instead of a static hero; skills read as a capability schema, experience as a run log, projects as a result set with a `WHERE stack ⊇` filter.
- All copy still lives in `src/data/portfolio.js`, which gained `console`, `consoleMeta`, `heroMetrics`, `heroEyebrow`, `headlineAccent`, `heroSub`, and a `tier` field on each certification.
- Two content changes beyond those additions: `headline` now reads "I ship data systems that answer back." (was a descriptive sentence), and the résumé summary moved out of the hero — the hero shows the design's shorter `heroSub` line, while `summary` keeps its original wording and now leads the About section. No copy was deleted.
- Section order changed to match the design: hero, marquee, about, skills, experience, projects, certifications, education, résumé, contact.
- Theme defaults to light and persists the visitor's choice under the existing `theme` localStorage key; dark is a fully tokenized override.
- Verified with an ephemeral Playwright probe: 37/37 behavioural checks and a 18-sample WCAG contrast sweep, all green. See "Verification" below.
- Merged to `main` via PR #6 (`b5a3404`).

### Baseline

- Repository has been initialized.
- Initial setup documentation has been created.
- The initial personal portfolio website has been built.
- React, Vite, and Tailwind CSS are scaffolded and configured.
- Portfolio content is stored in `src/data/portfolio.js`.
- Reusable React components live in `src/components/`.
- GitHub Pages deployment workflow is available at `.github/workflows/deploy.yml`.
- Vite is configured with `base: "/jaswanth-portfolio/"`.
- Portfolio content has been updated from `Profile-5.pdf`.
- The active downloadable resume PDF is available at `public/Jaswanth_Mithireddy.pdf`.
- Email, LinkedIn, education, certifications, experience, projects, and honors are populated from the profile PDF.
- Certifications include issued dates, expiration dates, credential IDs, skills, and credential URLs.
- GitHub contact points to `https://github.com/jaswanth1524`.
- UI polish on branch `ui-changes` improved the hero section, navigation treatment, responsive spacing, skill cards, metric cards, and project cards.
- Top navigation now highlights the clicked/current section with the clay/orange treatment.
- Navigation highlight behavior now updates immediately on click and uses a faster scroll-position tracker.
- Tablet and mobile responsiveness has been improved across nav, hero, certifications, experience, projects, and contact sections.

## Verification

- Dependencies were installed with:

```bash
npm install
```

- Production build passed with:

```bash
npm run build
```

- Latest production build passed after improving nav highlight responsiveness.

## Known Constraints

- Vite must use the GitHub Pages base path `/jaswanth-portfolio/`.
- Portfolio content should live in `src/data/portfolio.js`.
- Repeated UI patterns should be implemented as reusable React components.
- `npm install` currently reports 0 vulnerabilities.
