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
| `accent` | #0369A1 | #38BDF8 | Links, primary CTA, focus ring only |
| `accent-soft` | #E0F2FE | #0C2D48 | Status pill background |
| `on-accent` | #FFFFFF | #0B1120 | Text on accent fill |

Accent is reserved for things you can click plus the "current" status. It is
not used for decoration.

## Layout
- 12-column grid, `max-w-6xl`, 24px gutters.
- Sections: label column (3 cols, sticky on md+) + content column (9 cols),
  separated by 1px hairlines. Prefer hairlines and whitespace over cards.
- Radius: 6px on buttons and images, full only on status pills.
- No glows, gradients, dot grids or glass effects.

## Section order
Hero → proof strip → About → Work → Experience → Skills → Credentials → Contact
(inverted block) → Footer.

## Motion
- One reveal: opacity + 10px rise, 400ms ease-out, once per element, via CSS
  and IntersectionObserver (no animation library).
- Hover: color/underline changes 150–200ms. No scale on images.
- `prefers-reduced-motion`: content renders in its final state.
