import type { Config } from "tailwindcss";

// Escala de opacidad completa (0–100) para modificadores finos como /15, /25 o /85.
const opacityScale = Object.fromEntries(
  Array.from({ length: 101 }, (_, i) => [String(i), String(i / 100)])
);

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      opacity: opacityScale,
      colors: {
        "ig-primary": "#0B84C6",
        "ig-abyss": "#08263A",
        "ig-mid": "#47A7D8",
        "ig-sky": "#83C3E6",
        "ig-mist": "#EBF5FA",
        "ig-surface": "#F8FBFD",
        "ig-slate": "#4A606E",
      },
      fontFamily: {
        heading: ["var(--font-jakarta)", "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
