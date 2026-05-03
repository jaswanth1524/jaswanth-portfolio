# Next Steps

## Immediate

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
