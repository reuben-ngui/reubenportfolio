import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#070f24",
          900: "#0a1630",
          800: "#0d1d3f",
          700: "#122752",
          600: "#1a3468",
          100: "#e7ebf3",
          50: "#f4f6fa",
        },
        ink: "#0a1630",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        "8xl": "1280px",
      },
    },
  },
  plugins: [],
};

export default config;
