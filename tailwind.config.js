/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        mono: [
          "var(--font-mono)",
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "monospace",
        ],
      },
      colors: {
        ink: "#05070b",
        panel: "#0a0e14",
        "panel-raised": "#0d1320",
      },
      keyframes: {
        blink: {
          "0%, 49%": { opacity: "1" },
          "50%, 100%": { opacity: "0" },
        },
        "glow-pulse": {
          "0%, 100%": { opacity: "0.5" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        blink: "blink 1.1s steps(1) infinite",
        "glow-pulse": "glow-pulse 3s ease-in-out infinite",
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(251,191,36,0.35), 0 0 24px -6px rgba(251,191,36,0.35)",
        "glow-sm": "0 0 0 1px rgba(251,191,36,0.25), 0 0 12px -4px rgba(251,191,36,0.3)",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
