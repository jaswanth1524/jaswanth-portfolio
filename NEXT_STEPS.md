# Next Steps

## Immediate

- Review the site visually across mobile and desktop widths.

## Portfolio Content

- Add live project links or repository links for each project.
- Refine project copy with more specific business outcomes.

## Website Structure

- Add optional accessibility and SEO polish such as social preview metadata.
- Consider adding project detail pages only if each project has enough depth.

## Deployment

- Confirm GitHub Pages is enabled for GitHub Actions in repository settings.
- Push to `main` or `master` to trigger `.github/workflows/deploy.yml`.
- Confirm production build output before deployment with:

```bash
npm run build
```

- Verify deployed routing and assets under `/jaswanth-portfolio/`.
