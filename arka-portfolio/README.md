# Arka Mitra — Portfolio

A personal portfolio built with React + Vite, based on Arka Mitra's resume.

## Run locally

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview   # optional: preview the production build locally
```

The build output goes to `dist/`.

## Deploying

This is a single-page app with a client-side route at `/resume`, so your
host needs to fall back to `index.html` for unknown paths:

- **Netlify**: `public/_redirects` is already included.
- **Vercel**: `vercel.json` is already included.
- **Other static hosts**: configure a catch-all rewrite to `/index.html`.

## Updating content

All resume-derived content lives in `src/data/`:

- `profile.js` — name, contact details, links
- `skills.js` — skill categories
- `projects.js` — project case studies
- `experience.js` — work history
- `education.js` — degrees, the MERN course, and the About timeline

To replace the resume file, swap `public/assets/Arka_Mitra_Resume.pdf`
with a new PDF of the same name (or update `resumePdf` /
`resumeFileName` in `src/data/profile.js`).
