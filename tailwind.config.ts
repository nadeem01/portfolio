import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Playfair Display'", "Georgia", "serif"],
        sans: ["'DM Sans'", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      colors: {
        ink: {
          50: "#f7f7f5",
          100: "#eeecea",
          200: "#d9d5d1",
          300: "#bfb9b2",
          400: "#a09890",
          500: "#857c74",
          600: "#6e655d",
          700: "#5a534c",
          800: "#4c4640",
          900: "#423d38",
          950: "#141210",
        },
        accent: "#c8a96e",
        "accent-light": "#e8c98a",
      },
      letterSpacing: {
        tightest: "-0.04em",
        "ultra-wide": "0.2em",
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease forwards",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
