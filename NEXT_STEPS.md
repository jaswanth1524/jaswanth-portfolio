# Next Steps

## Immediate — resume refresh branch

- `feat/resume-2026-refresh` is committed and pushed. Open a PR when ready: `gh pr create --base main --head feat/resume-2026-refresh`.
- Decide whether the current role's company heading should stay `Palni Inc`. The site says Palni Inc with Marvell Technology named as the engagement; the downloadable PDF header says Marvell Technology directly. A visitor who reads both will notice. Changing it is a one-field edit in `experience[0].company`, but the console citation with `ref: "Palni Inc"` must change with it or `assertConsoleCitations()` will warn.
- **The project stack filter has outgrown mobile.** 35 chips (was 32) wrap to three rows at 1280px, which is fine, but to roughly ten rows at 390px — a measured 422px block on an 844px viewport, so half a phone screen of filter chips sits above the first project card. Options: filter by `category` (7 values) instead of `stack`, cap the list to the N most common tags, or collapse it behind a "Filter" disclosure below `narrow`. The chips derive from `[...new Set(projects.flatMap(p => p.stack))].sort()` in `ProjectsSection` (`src/App.jsx`).

## Known issues

- **5px horizontal overflow at 375px.** The header's right-hand action group (`Ask anything` / ⌘K / theme toggle / `Get in touch`) pushes `scrollWidth` to 380 on a 375px viewport. Pre-existing — reproduces identically on `main` at `b5a3404`, so it predates the resume refresh. Fix is in `Header` in `src/App.jsx`: hide the "Get in touch" button or the ⌘K trigger below `narrow` (700px), which already hides the "Ask anything" label.

## Standing maintenance

- Re-check the four console answers in `portfolio.console` whenever a metric in `portfolio.js` changes. The dev-only `assertConsoleCitations()` guard catches renamed or deleted entities, but nothing validates the numbers inside the answer prose. Last full re-check: 2026-07-30 against the July 2026 resume.
- Whenever the resume PDF is replaced, verify the served copy matches the source: `shasum -a 256 public/Jaswanth_Mithireddy.pdf` should equal the hash of the file you dropped in.
- Decide whether light should stay the default. The design is dark-first and light is its derived theme, so first-time visitors currently see the derived side. Flipping it is a one-line change in `index.html`'s pre-paint script plus the matching fallback in `Header`.
- Run Lighthouse against the production build and compare with the pre-redesign score. The JS bundle is 337 kB (107 kB gzipped), dominated by framer-motion.

## Deferred design questions

- Whether the console should ever run for real against a hosted endpoint. Currently scripted and suggestion-only, which is honest for a static host; a live version needs a backend outside GitHub Pages.
- Whether projects deserve dedicated case-study pages. The app has no router, so this is a separate project.

## Original backlog

- Do a final visual QA pass in the browser across mobile, tablet, and desktop widths.
- Click through each navigation item once to confirm the active highlight changes immediately.

## Portfolio Content

- Add live project links or repository links for each project.
- Refine project copy with more specific business outcomes.

## Website Structure

- Add optional accessibility and SEO polish such as social preview metadata.
- Consider adding project detail pages only if each project has enough depth.
- Add screenshots or visual regression checks if the portfolio begins changing frequently.

## Deployment

- Confirm GitHub Pages is enabled for GitHub Actions in repository settings.
- Push to `main` or `master` to trigger `.github/workflows/deploy.yml`.
- Confirm production build output before deployment with:

```bash
npm run build
```

- Verify deployed routing and assets under `/jaswanth-portfolio/`.
