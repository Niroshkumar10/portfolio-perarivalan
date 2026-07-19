# Perarivalan — Data Analyst Portfolio

Static React + Vite portfolio site.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build -> dist/
npm run preview  # preview the build
```

## Editing content

All content lives in `src/data/content.js`. You should not need to edit any component.

### Before publishing
1. Replace the placeholder `linkedin` and `github` URLs with your real profiles.
2. Replace each project's `link: '#'` with the real project or repo URL.
3. Place your resume PDF in `public/` named `Perarivalan-Resume.pdf`.

## Deploy

Push to GitHub, then import the repo on Vercel or Netlify.
- Build command: `npm run build`
- Output directory: `dist`
