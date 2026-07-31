# Changelog

All notable changes to this portfolio project will be documented here.

## 2026-07-30

### Changed — resume refresh (branch `feat/resume-2026-refresh`)

- Replaced `public/Jaswanth_Mithireddy.pdf` with the July 2026 resume. The filename is unchanged, so `portfolio.resume.fileName` and the `import.meta.env.BASE_URL` join needed no edit. Served PDF verified byte-identical to the source (sha256 `4bf0642f…f516b`).
- Rewrote `portfolio.summary` around the new professional summary: the Context Engineering initiative, 60% manual research cut, 40% forecast accuracy lift, and self-service access for 500+ users.
- Expanded the current role (`experience[0]`) from 3 bullets to 6, adding the Context Engineering ontology layer (timeline, entity resolver, MCP tools, 500+ users on Power BI), the demand forecasting model (+40% accuracy), and the executive-facing agentic agents on Databricks Metric Views.
- Swapped the third About metric tile from "60% manual research reduction" to "500+ users given governed self-service access". The 60% figure is still surfaced by the hero tiles, so nothing was lost.
- Rewrote console answer 4 ("what has he built on databricks specifically?") to lead with the ontology layer and 500+ users, and added a citation chip pointing at the new Context Ontology Layer project. The other three answers were re-checked against the new resume and every number still holds, so they are unchanged.
- Corrected "Marvell Technologies" to "Marvell Technology" in the two places it appeared. The current role's company heading deliberately stays `Palni Inc` with Marvell named as the engagement in the description — the downloadable PDF lists Marvell directly, which is a known and accepted difference.
- Extended `skills` with `Deep learning`, `Fine-tuning`, `MLOps`, `Context engineering`, `MCP tools`, `Entity resolution`, `R`, `Java`, `Hadoop`, `Git`, `Power BI`, and `Excel` (33 → 45 columns). `HTML`, `CSS`, `JavaScript`, and `SAS` are on the resume but were deliberately left off as noise for the target roles.
- Added `MCP` and `Power BI` to the marquee tech stack.

### Added

- Two project cards: **Context Ontology Layer** (Data and AI Platform) and **Demand Forecasting Model** (Data Science). Both reuse existing categories, so the `categoryAccent` map in `ProjectCard` needed no change. Projects went 8 → 10, and the stack filter gained three chips (`MCP`, `Power BI`, `Forecasting`).

### Removed

- Deleted `public/Jaswanth_Mithireddy_Profile.pdf`, an orphan from May 2026 that no code referenced.

## 2026-07-28

### Added — Lakehouse Console redesign (branch `feat/lakehouse-console`)

- Rebuilt the hero around `ConsoleHero`, a scripted analytics console: a question types itself, an agent answers with real portfolio facts, and each answer carries citation chips that anchor to the section proving it. Four question/answer pairs cycle; all four are also clickable. There is deliberately no free-text input — the site is static, so a text field would imply inference that never happens.
- Added `CommandPalette` (⌘K / Ctrl+K), searching a flat index built from `portfolio.js` — every project, role, certification, skill group and education entry, plus email / résumé / GitHub actions. Includes arrow-key navigation, Enter to activate, focus trap, focus restore, body scroll lock, and `role="dialog"` + `aria-modal`.
- Added `MonoChip` and `FilterChip`, splitting the old dual-purpose `Pill` into a static chip and an `aria-pressed` filter button.
- Added `src/lib/consoleIndex.js`: the palette search index plus `assertConsoleCitations()`, a dev-only guard warning when a console citation's `ref` stops resolving against the data file.
- Added JetBrains Mono as the third typeface (system-telemetry voice: eyebrows, counters, chips, metadata) and loaded Inter, which was declared in `fontFamily.sans` but had never actually been fetched.
- Added a pre-paint theme script in `index.html`, removing the flash of light theme for visitors who chose dark.

### Changed

- Expanded the colour token set in `src/index.css` — muted text ramp, `panel2`, `accent2`, `on-accent`, `warm`, `overlay` and `live` — all in the existing space-separated RGB channel format so `rgb(var(--color-x) / <alpha-value>)` keeps working. Six of the eight original tokens already matched the design exactly; only the three dark backgrounds were retuned.
- Promoted shadows to themed CSS variables. `boxShadow.soft` was a hardcoded rgba that did not adapt in dark mode; it now resolves through a token.
- Rebuilt the header: nav pill with a filled active item, ⌘K trigger, theme toggle, and the existing mobile drawer restyled and kept (the reference design has no mobile navigation at all below 1180px).
- Restyled every card with a 3px category-coloured top edge, a 4px hover lift, and mono metadata rows. Experience became a two-column "run log" with a status rail.
- Section headers gained `// NN · label` eyebrows and derived counters. All counters compute from the data — the reference design hardcoded `43 columns` where the real total is 33.
- Reordered sections to match the design: hero, marquee, about, skills, experience, projects, certifications, education, résumé, contact.
- Changed `portfolio.headline` to "I ship data systems that answer back." The hero now shows the design's shorter `heroSub` line; the original résumé summary keeps its wording in `portfolio.summary` and leads the About section rather than the hero. No existing copy was deleted.
- The console's live region now announces only pairs the visitor explicitly picks. Announcing every auto-rotated pair would interrupt a screen reader roughly every ten seconds indefinitely.
- Reworded console answer 1 from "Three." to "Three, across projects and engagements" — one of the three items is an engagement bullet, not a project entry, and its citation chip already pointed at `#experience`.
- Theme now defaults to light and remembers the visitor's choice; `.dark` remains the override class.
- Darkened light-theme `clay` and `muted3` so all sampled text clears 4.5:1 in both themes, including on the `linen` alternating sections.
- Fixed a duplicate React key in the experience list (two roles share the title "Associate Data Scientist") and a Rules-of-Hooks violation in `AvailabilityBadge` where `useReducedMotion()` was called after an early return.

### Removed

- Deleted `DataSystemVisual`, `Pill`, `TiltCard`, and `RotatingText`; the redesign has no consumer for any of them.

## 2026-05-03

### Added

- Added active navigation highlighting with the clay/orange UI treatment for clicked and currently visible sections.
- Made navigation highlighting respond immediately on click and update faster while scrolling.
- Improved responsiveness for tablet/mobile navigation, hero highlight cards, hero metrics, certification metadata, experience cards, project grids, and contact cards.
- Improved the portfolio UI on branch `ui-changes` with a stronger hero hierarchy, polished navigation, cleaner responsive spacing, redesigned skill cards, and more scannable project cards.
- Updated portfolio content from `Profile-5.pdf`, including real LinkedIn, email, education, certifications, work experience, project outcomes, and honors.
- Expanded the certifications section with issued dates, expiration dates, credential IDs, skills, and future credential-link support.
- Added credential links for all seven certifications.
- Updated the GitHub contact link to `https://github.com/jaswanth1524`.
- Updated the active resume download to `public/Jaswanth_Mithireddy.pdf`.
- Added Databricks Certified Data Engineer Professional and Coursera Machine Learning Specialization certifications.
- Added downloadable profile PDF at `public/Jaswanth_Mithireddy_Profile.pdf`.
- Updated experience cards to show company names, dates, and locations.
- Added honors display for the Deloitte SPOT Award.
- Built the initial React + Vite + Tailwind CSS portfolio website.
- Added editable portfolio content in `src/data/portfolio.js`.
- Added reusable React components for sections, cards, skills, projects, experience, contact links, and resume download.
- Added GitHub Pages deployment workflow in `.github/workflows/deploy.yml`.
- Added `vite.config.js` with base path `/jaswanth-portfolio/`.
- Added local development and deployment instructions to `README.md`.
- Created initial project documentation scaffold.
- Added contributor and agent guidance in `AGENTS.md`.
- Added status, next steps, handoff, and README documentation files.

### Verified

- Ran `npm install`.
- Ran `npm run build` successfully.
- Updated Vite and the React plugin after audit review; `npm install` now reports 0 vulnerabilities.
- Re-ran `npm run build` after profile content updates.
- Re-ran `npm run build` after certification updates.
- Re-ran `npm run build` after adding certification credential links.
- Re-ran `npm run build` after updating GitHub and resume download links.
- Re-ran `npm run build` after the UI polish pass on branch `ui-changes`.
- Re-ran `npm run build` after active navigation and responsiveness updates.
- Re-ran `npm run build` after improving nav highlight responsiveness.
- Removed the old placeholder resume summary text file from `public/`.
