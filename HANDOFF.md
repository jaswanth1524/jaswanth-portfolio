# Handoff

## Active work — Lakehouse Console redesign (2026-07-28)

**Branch:** `feat/lakehouse-console`, cut from `main` @ `7d61bea`. Uncommitted; working tree holds the whole redesign.

**Source of truth:** `~/Downloads/Advanced_Portfolio_UI_Concepts/` — `Handoff - Lakehouse Console.dc.html` is the written spec, `Portfolio - Lakehouse Console.dc.html` the interactive reference. The design was built against a byte-identical snapshot of `src/`, so it already accounts for Vox Terminal and DocRAG.

**Decisions made:**

- Console is scripted with suggestion buttons only — no free-text input, because the site is static and a text field would imply live inference.
- Theme defaults to **light** and persists the choice; `.dark` is the override class. (The reference design is dark-first; this is a deliberate divergence.)
- `DataSystemVisual`, `Pill`, `TiltCard`, `RotatingText` deleted. `TechMarquee`, `ScrollProgress`, `BackToTop`, `AvailabilityBadge`, `AnimatedNumber` kept and restyled.
- No case-study pages and no router.

**Corrections to the handoff, verified against source — do not re-apply these "fixes":**

- §8 claims the résumé link points at a bare filename. It already used `import.meta.env.BASE_URL` (`App.jsx`). Untouched.
- §8 asks for a new hero-headline field. `portfolio.headline` already existed; its value changed.
- §6 flags a missing mobile nav. The repo already had a hamburger + drawer; the *reference design* is what lacks one. Kept and restyled.
- The reference's `4 domains · 43 columns` counter is wrong — the real total is 33. All counters are now derived from the data.

**Known deliberate divergences from the reference:**

- Light-theme `clay` and `muted3` are darker than the reference specifies, so small text clears 4.5:1 on the `linen` sections. The reference values fail at 4.05:1 and 4.32:1.
- All four console suggestions are clickable; the reference only exposes the first three, leaving pair 4 reachable by rotation alone.
- `kind: "resume"` in the palette index is unaccented; the reference's `"résumé"` never matches a typed "resume".

**Content changes beyond the handoff's three additions:** `headline` value replaced; the résumé summary moved from the hero to the About lead (hero uses the new `heroSub`), keeping its original wording; console answer 1 reworded from "Three." to "Three, across projects and engagements" because one of its three items is an engagement bullet rather than a project entry.

**Verification status:** production build clean; 37/37 ephemeral Playwright checks green (console typing and restart, palette keyboard a11y, theme persistence, reduced motion, no horizontal overflow at 1280/1180/1040/700/390, mobile drawer, zero console errors); 18/18 contrast samples ≥ 4.5:1 across both themes; `assertConsoleCitations()` exercised on a dev build with a negative control (silent on real data, fires on a deliberately broken `ref`). Screenshots inspected at desktop and mobile in both themes. All test artifacts were ephemeral and deleted; no test infrastructure exists in the repo.

**Open:** commit + PR; confirm light-by-default is wanted; run Lighthouse.

## Current Goal

Build and enrich Jaswanth Mithireddy's personal portfolio website using React, Vite, Tailwind CSS, and profile-based content.

## Completed

- Added `AGENTS.md`.
- Added `CHANGELOG.md`.
- Added `PROJECT_STATUS.md`.
- Added `NEXT_STEPS.md`.
- Added `HANDOFF.md`.
- Added `README.md`.
- Built the React + Vite + Tailwind CSS app.
- Added portfolio sections: Hero, About, Technical Skills, Certifications, Work Experience, Projects, Education, Resume Download, and Contact.
- Added editable content in `src/data/portfolio.js`.
- Added reusable components in `src/components/`.
- Added GitHub Pages workflow at `.github/workflows/deploy.yml`.
- Configured Vite base path as `/jaswanth-portfolio/`.
- Updated README with local run and deployment steps.
- Extracted profile details from `/Users/jaswanth/Downloads/Profile-5.pdf`.
- Updated the active resume download to `public/Jaswanth_Mithireddy.pdf`.
- Updated `src/data/portfolio.js` with real email, LinkedIn, education, certifications, experience, projects, quantified outcomes, and Deloitte SPOT Award details.
- Updated GitHub contact to `https://github.com/jaswanth1524`.
- Updated experience cards to display company names, dates, and locations.
- Added honors display in the Education section.
- Expanded certifications with issued dates, expiration dates, credential IDs, skills, and future credential-link support.
- Added Databricks Certified Data Engineer Professional and Coursera Machine Learning Specialization certifications.
- Added credential URLs for all seven certifications.

## Important Project Rules

- Use React + Vite + Tailwind CSS for app changes.
- Configure Vite for GitHub Pages with the base path `/jaswanth-portfolio/`.
- Store portfolio content in `src/data/portfolio.js`.
- Use reusable React components for repeated UI patterns.
- Run `npm run build` before finalizing app changes.
- Update `CHANGELOG.md`, `PROJECT_STATUS.md`, and `NEXT_STEPS.md` after major changes.

## Verification

- Ran `npm install`.
- Ran `npm run build` successfully.
- Updated Vite and the React plugin after audit review.
- `npm install` currently reports 0 vulnerabilities.
- Re-ran `npm run build` after profile content updates.
- Re-ran `npm run build` after certification updates.
- Re-ran `npm run build` after adding certification credential links.
- Re-ran `npm run build` after updating GitHub and resume download links.

## Pending

- Review the site visually across mobile and desktop widths.
- Verify the deployed GitHub Pages site after pushing to GitHub.
