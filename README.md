# Raditya Alif · Personal Website

Personal portfolio of Muhammad Raditya Alif Nugroho, built with React 19, Vite, Tailwind CSS, and Framer Motion.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run lint
```

## Updating content

All text (experience, projects, education, skills, links) lives in **`src/data/profile.js`**. Edit that file; the components only handle layout.

- Portrait: `src/assets/images/SelfPortrait.webp`
- Downloadable CV: `public/cv/CV-Muhammad-Raditya-Alif.pdf` (replace the file, keep the name)

## Structure

```
src/
  data/profile.js            content
  components/layout/         Navbar, Hero
  components/sections/       About, Experience, Projects, Education, Skills, Contact
  components/ui/             Section helpers, icons
  assets/projects/           3D object per project (SVG)
  assets/                    logo, graduation cap
  retro.css                  retro 3D element kit (tiles, keys, gadget, slider)
```

## Deploy

Any static host works. On Vercel or Netlify, import the repo and use the defaults (build `npm run build`, output `dist`).
