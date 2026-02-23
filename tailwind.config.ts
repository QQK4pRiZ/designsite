import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#F5F0E8",
        "paper-dark": "#EDE8DC",
        ink: "#1A1A18",
        "ink-light": "#4A4A45",
        "ink-muted": "#9A9A90",
        aqua: "#A8C5C8",
        "aqua-light": "#D4E8EA",
        "aqua-deep": "#6BA3A8",
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-xl": ["clamp(3rem, 8vw, 9rem)", { lineHeight: "0.95", letterSpacing: "-0.03em" }],
        "display-lg": ["clamp(2rem, 5vw, 6rem)", { lineHeight: "1", letterSpacing: "-0.02em" }],
        "display-md": ["clamp(1.5rem, 3vw, 3.5rem)", { lineHeight: "1.1", letterSpacing: "-0.015em" }],
        "body-editorial": ["clamp(0.8rem, 1.2vw, 1rem)", { lineHeight: "1.8", letterSpacing: "0.01em" }],
        "caption": ["clamp(0.65rem, 0.9vw, 0.75rem)", { lineHeight: "1.6", letterSpacing: "0.08em" }],
      },
      spacing: {
        "page-margin": "clamp(1.5rem, 6vw, 5rem)",
        "gutter": "clamp(1rem, 3vw, 2.5rem)",
      },
      transitionTimingFunction: {
        "book": "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
        "reveal": "cubic-bezier(0.16, 1, 0.3, 1)",
        "luxury": "cubic-bezier(0.6, 0.05, 0.01, 0.9)",
      },
      transitionDuration: {
        "slow": "900ms",
        "cinema": "1400ms",
        "breath": "2000ms",
      },
      keyframes: {
        "grain": {
          "0%, 100%": { transform: "translate(0, 0)" },
          "10%": { transform: "translate(-2%, -3%)" },
          "20%": { transform: "translate(1%, -1%)" },
          "30%": { transform: "translate(-1%, 2%)" },
          "40%": { transform: "translate(2%, 1%)" },
          "50%": { transform: "translate(-1%, -2%)" },
          "60%": { transform: "translate(1%, 3%)" },
          "70%": { transform: "translate(-2%, 1%)" },
          "80%": { transform: "translate(2%, -1%)" },
          "90%": { transform: "translate(-1%, 2%)" },
        },
        "breathe": {
          "0%, 100%": { opacity: "0.2" },
          "50%": { opacity: "0.5" },
        },
        "shimmer": {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        "grain": "grain 8s steps(1) infinite",
        "breathe": "breathe 4s ease-in-out infinite",
        "shimmer": "shimmer 3s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
