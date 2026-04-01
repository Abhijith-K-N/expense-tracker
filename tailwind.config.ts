import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./hooks/**/*.{js,ts,jsx,tsx}",
    "./lib/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: "#0a0a0f",
        gold: "#f0a500",
        "gold-muted": "rgba(240, 165, 0, 0.12)",
        teal: "#00d4aa",
        "teal-muted": "rgba(0, 212, 170, 0.2)",
        "luxury-purple": "#7c3aed",
        "luxury-violet": "#a78bfa",
      },
      fontFamily: {
        display: ["var(--font-cormorant)", "serif"],
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #f0a500 0%, #d4940a 100%)",
        "gold-teal-gradient": "linear-gradient(90deg, #f0a500 0%, #00d4aa 100%)",
      },
      boxShadow: {
        glass: "0 8px 32px rgba(0, 0, 0, 0.35)",
        "gold-glow": "0 20px 40px rgba(240, 165, 0, 0.15)",
      },
      keyframes: {
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
      },
      animation: {
        shimmer: "shimmer 1.5s infinite",
      },
    },
  },
  plugins: [],
};

export default config;
