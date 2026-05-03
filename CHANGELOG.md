# Changelog

All notable changes to this portfolio project will be documented here.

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
