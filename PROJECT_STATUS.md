# Project Status

## Overview

- Owner: Jaswanth Mithireddy
- Purpose: Personal portfolio website
- Target roles: Data Scientist, Data Engineer, AI Engineer
- Tech stack: React + Vite + Tailwind CSS
- Hosting: GitHub Pages
- Repository name: `jaswanth-portfolio`

## Current State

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

## Verification

- Dependencies were installed with:

```bash
npm install
```

- Production build passed with:

```bash
npm run build
```

## Known Constraints

- Vite must use the GitHub Pages base path `/jaswanth-portfolio/`.
- Portfolio content should live in `src/data/portfolio.js`.
- Repeated UI patterns should be implemented as reusable React components.
- `npm install` currently reports 0 vulnerabilities.
