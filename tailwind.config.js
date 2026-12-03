import defaultTheme from "tailwindcss/defaultTheme";

// Color tokens are CSS variables holding RGB channels (see src/index.css),
// so they switch with prefers-color-scheme and still support /opacity.
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", ...defaultTheme.fontFamily.sans],
        display: ["Archivo", "Inter", ...defaultTheme.fontFamily.sans],
      },
      colors: {
        bg: token("bg"),
        surface: token("surface"),
        fg: token("fg"),
        muted: token("muted"),
        subtle: token("subtle"),
        line: token("line"),
        accent: {
          DEFAULT: token("accent"),
          soft: token("accent-soft"),
          fg: token("on-accent"),
        },
      },
      maxWidth: {
        prose: "66ch",
      },
    },
  },
  plugins: [],
}
