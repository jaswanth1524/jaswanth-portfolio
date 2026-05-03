# AGENTS.md

Guidance for AI agents and contributors working on this portfolio project.

## Project Context

- Owner: Jaswanth Mithireddy
- Purpose: Personal portfolio website
- Target roles: Data Scientist, Data Engineer, AI Engineer
- Tech stack: React + Vite + Tailwind CSS
- Hosting: GitHub Pages
- Repository name: `jaswanth-portfolio`

## Core Rules

- Do not build the website until explicitly asked.
- Prefer small, focused changes that are easy to review.
- Keep implementation details consistent with React, Vite, and Tailwind CSS conventions.
- Use reusable React components for repeated UI patterns instead of duplicating markup.
- Store portfolio content in `src/data/portfolio.js` so content can be updated separately from presentation logic.
- Keep components presentational when possible, and keep data transformation logic close to the data layer.

## GitHub Pages Deployment

- This project is intended to deploy to GitHub Pages.
- Configure Vite with the base path `/jaswanth-portfolio/`.
- Before finalizing any code changes that affect the app, run:

```bash
npm run build
```

- Treat a successful build as the minimum verification step before handing off website changes.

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

