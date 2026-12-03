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
    // Sharp edges everywhere: every radius utility resolves to 0.
    borderRadius: {
      none: "0",
      DEFAULT: "0",
      sm: "0",
      md: "0",
      lg: "0",
      xl: "0",
      "2xl": "0",
      full: "0",
    },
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
          fg: token("on-accent"),
          text: token("accent-text"),
        },
      },
      maxWidth: {
        prose: "66ch",
      },
    },
  },
  plugins: [],
}
