import defaultTheme from "tailwindcss/defaultTheme";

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
        serif: ["'Instrument Serif'", ...defaultTheme.fontFamily.serif],
        mono: ["'JetBrains Mono'", ...defaultTheme.fontFamily.mono],
      },
      colors: {
        ink: {
          DEFAULT: "#011611",
          deep: "#01120d",
          raised: "#022c22",
        },
      },
    },
  },
  plugins: [],
}
