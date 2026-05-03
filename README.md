# Jaswanth Portfolio

Personal portfolio website for Jaswanth Mithireddy, focused on Data Scientist, Data Engineer, and AI Engineer roles.

## Tech Stack

- React
- Vite
- Tailwind CSS
- GitHub Pages

## Project Structure

```text
src/
  components/          Reusable React UI components
  data/portfolio.js    Editable portfolio content
  App.jsx              Page composition
  index.css            Tailwind and global styles
```

Portfolio text, certifications, skills, projects, resume metadata, and contact links are stored in:

```text
src/data/portfolio.js
```

The current downloadable resume PDF is stored at:

```text
public/Jaswanth_Mithireddy.pdf
```

## Local Development

Install dependencies:

```bash
npm install
```

Start the local development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## GitHub Pages

This repository is named `jaswanth-portfolio`, so Vite is configured with:

```js
base: "/jaswanth-portfolio/"
```

The GitHub Pages deployment workflow lives at:

```text
.github/workflows/deploy.yml
```

The workflow runs on pushes to `main` or `master` and deploys the generated `dist` directory to GitHub Pages.

## Content Updates

To update the portfolio, edit:

```text
src/data/portfolio.js
```

Current editable content includes:

- Hero summary and target roles
- About copy
- Technical skills
- Certifications
- Work experience
- Projects
- Education
- Resume download metadata
- Contact links
- Honors and awards

After major updates, refresh:

- `CHANGELOG.md`
- `PROJECT_STATUS.md`
- `NEXT_STEPS.md`

Before finalizing app changes, run:

```bash
npm run build
```
