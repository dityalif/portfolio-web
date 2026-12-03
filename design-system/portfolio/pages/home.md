# Home page overrides

These rules override `../MASTER.md` for the single-page portfolio. They record
the decisions made when the site moved from the dark emerald theme to the Swiss
light direction (December 2026).

## Typography
- Headings: **Archivo** 600–800, tight tracking.
- Body: **Inter** 400–600 instead of Space Grotesk. Space Grotesk is too
  quirky for paragraph-length reading.
- No serif or monospace families. Figures use `tabular-nums`.
- Small labels: 12–13px, `font-semibold`, sentence case or light uppercase
  tracking (≤0.08em). Never below 12px.

## Color tokens (CSS channels in `src/index.css`)
| Token | Light | Dark | Use |
|---|---|---|---|
| `bg` | #F8FAFC | #0B1120 | Page background |
| `surface` | #FFFFFF | #0F172A | Raised areas, nav |
| `fg` | #0F172A | #F1F5F9 | Primary text |
| `muted` | #475569 | #94A3B8 | Body copy, secondary text (≥7:1) |
| `subtle` | #64748B | #7D8BA0 | Meta labels only (≥4.5:1) |
| `line` | #E2E8F0 | #1E293B | Hairlines, borders |
| `accent` | #172554 | #1E3A8A | Fills: proof band, primary CTA |
| `on-accent` | #F8FAFC | #F1F5F9 | Text on accent fill |
| `accent-text` | #1E3A8A | #C7D2E8 | Accent as text, focus ring, markers, progress bar |

One deep navy, no bright or sky blue. Accent marks things you can click, the
"current" status and the proof band. It is not used for decoration.

## Layout
- 12-column grid, `max-w-6xl`, 24px gutters.
- Sections: label column (3 cols, sticky on md+) + content column (9 cols),
  separated by 1px hairlines. Prefer hairlines and whitespace over cards.
- Sharp edges: every radius is 0 (Tailwind `borderRadius` is overridden in
  `tailwind.config.js`), including buttons, tags, images and the favicon.
- Photos: natural color, fixed ratio (portrait 3:4), no frame or shadow. The
  portrait lives in About (left column on lg), not in the hero.
- No glows, gradients, dot grids or glass effects.

## Section order
Hero → proof strip → About → Experience → Work → Skills → Credentials → Contact
(inverted block) → Footer.

## Motion
Five signature motions, all dependency-free (`src/components/ui/Motion.jsx` +
`src/index.css`). Each renders its final text for screen readers and as the
layout box, and stays still under `prefers-reduced-motion`.

1. **SplitReveal**: hero name, characters rise from a per-word mask on load
   (32ms stagger, 900ms, `cubic-bezier(.2,.75,.15,1)`).
2. **CountUp**: accent-band numbers count from 0 on first view (1.4s ease-out-expo).
   Values under 10 (e.g. "1st") are shown as-is.
3. **TextRoll**: nav links, Contact and hero buttons. On hover/focus each
   letter slides up and a copy rolls in from below (16ms stagger, 420ms,
   `cubic-bezier(.7,0,.2,1)`). Section labels draw a short rule in on first
   view; photos wipe open from the bottom edge.
4. **Row sweep**: linked Work rows fill with `fg` from the left on hover
   (500ms) and invert their text. Rows without a link do not react to hover.
5. **Scroll timelines** (`@supports (animation-timeline: view())`): reading
   progress bar under the navbar, Work row underlines that draw in, and the
   Experience line that follows the middle of the viewport.

Everything else: fade-up reveal (opacity + 10px, 400ms) and 150–200ms color
changes. No scale on images, no cursor effects, no marquee, no text scramble.

## Content
One line per item, verb first, a number when there is one. Narrative
paragraphs and section leads are not used.
