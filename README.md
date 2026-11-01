# Swayam Shinde — Portfolio

DevOps, Cloud & Full-Stack Engineer · Pune, India

**Live:** https://swayam-portfolio-website.vercel.app/

A static, dependency-free portfolio: a light cloudy sky you walk through as you scroll,
with skill icons orbiting my photo in three rings.

## Edit content

Everything editable lives at the top of `script.js`:

- `CONFIG` — email, GitHub / LinkedIn / resume links, projects, experience, education
- `SKILLS` — skill groups shown in the Skills section
- `RINGS` — which icons orbit the photo

Icons are SVGs in `assets/icons/` (from [Devicon](https://devicon.dev/)).

## Run locally

```bash
python -m http.server 5500
```

Then open http://localhost:5500.

## Deploy

Pushing to `main` deploys automatically (Vercel, and GitHub Pages via `.github/workflows/deploy.yml`).
No build step — `vercel.json` serves the folder as-is.
