# Next Steps

## Immediate — Lakehouse Console branch

- Review `feat/lakehouse-console` in a browser, then commit and open a PR. Nothing on the branch has been committed yet.
- Decide whether light should stay the default. The design is dark-first and light is its derived theme, so first-time visitors currently see the derived side. Flipping it is a one-line change in `index.html`'s pre-paint script plus the matching fallback in `Header`.
- Re-check the four console answers in `portfolio.consoleMeta`/`portfolio.console` whenever a metric in `portfolio.js` changes. The dev-only `assertConsoleCitations()` guard catches renamed or deleted entities, but nothing validates the numbers inside the answer prose.
- Run Lighthouse against the production build and compare with the pre-redesign score. The JS bundle is 335 kB (107 kB gzipped), dominated by framer-motion.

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
