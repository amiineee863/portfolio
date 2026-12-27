# Elamine — Portfolio

A minimalist, responsive React portfolio with light and dark themes.

## Requirements
- Node.js 18+ (Node.js 20+ recommended)
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

## Content
All text lives in `src/data/portfolio.js`: profile, experience, projects, skills and education.

- **CV**: the "View CV" buttons open `public/cv/CV-Mohamed-Elamine-Hadj-Ali.pdf` in a new tab, where visitors can preview and download it. Replace that file to update the CV (keep the name, or change `profile.resume`).
- **Project screenshots**: `public/projects/`. A project without a screenshot shows its `visual` or `mark` instead.

The project uses React, Vite, plain CSS and Lucide icons. No backend is required.
The contact form currently opens the visitor's email application using a `mailto:` link.
For a real hosted form, connect a form service or your own backend.

## Deploy

The site is published to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`:
https://amiineee863.github.io/portfolio/

Vite builds with `base: "/portfolio/"` because Pages serves the site under the repository name. Files in `public/` are referenced through `import.meta.env.BASE_URL` so they work under that path. To host at a domain root instead (Vercel, Netlify, a custom domain), build with `BASE_PATH=/ npm run build`.
