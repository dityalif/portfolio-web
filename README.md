# Raditya Alif · Personal Website

Personal portfolio of Muhammad Raditya Alif Nugroho, built with React 19, Vite, and Tailwind CSS.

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
  components/layout/         Navbar, Hero, Footer
  components/sections/       About, Work, Experience, Skills, Credentials, Contact
  components/ui/Section.jsx  Section, Container, Reveal, StatusPill, MetaList
  components/ui/Motion.jsx   SplitReveal, CountUp, TextRoll (no animation library)
  components/ui/Icons.jsx    inline SVG arrows
  index.css                  color tokens (light + dark) and reveal animation
design-system/portfolio/     design rules (MASTER.md + pages/home.md overrides)
```

Projects take a one-line `summary` plus short `facts` (Role, Built, and an
Outcome once you have one); see the comment above `projects` in `profile.js`.

## Deploy

Any static host works. On Vercel or Netlify, import the repo and use the defaults (build `npm run build`, output `dist`).
