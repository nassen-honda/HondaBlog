import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        surface: {
          DEFAULT: "#09090b",
          light: "#0c0c0e",
          muted: "#18181b",
        },
        system: {
          blue: "#3b82f6",
          accent: "#f59e0b",
        },
        "openclaw-bg": "#09090b",
        "openclaw-surface": "rgba(255,255,255,0.04)",
        "openclaw-border": "rgba(255,255,255,0.08)",
        "glass-bg-dark": "rgba(255,255,255,0.04)",
        "glass-border-dark": "rgba(255,255,255,0.08)",
        "glass-bg-light": "rgba(255,255,255,0.82)",
        "glass-border-light": "rgba(0,0,0,0.06)",
        "text-primary-dark": "#fafafa",
        "text-muted-dark": "#a1a1aa",
        "text-primary-light": "#18181b",
        "text-muted-light": "#52525b",
        "bg-app-light": "#fafafa",
        "bg-app-dark": "#09090b",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        heading: ["var(--font-heading)", "var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      animation: {
        "glow-pulse": "glow-pulse 2s ease-in-out infinite",
        "fade-in-up": "fade-in-up 0.5s ease-out forwards",
        "loading-bar": "loading-bar 1.2s ease-in-out infinite",
      },
      keyframes: {
        "glow-pulse": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.6" },
        },
        "fade-in-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "loading-bar": {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(400%)" },
        },
      },
      backdropBlur: {
        glass: "20px",
        "glass-strong": "24px",
      },
      boxShadow: {
        "glass-1":
          "0 4px 24px -1px rgba(0, 0, 0, 0.2), 0 0 0 1px rgba(255, 255, 255, 0.04)",
        "glass-2":
          "0 12px 40px -4px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.06)",
        "glass-hover":
          "0 20px 48px -8px rgba(0, 0, 0, 0.35), 0 0 0 1px rgba(59, 130, 246, 0.2)",
        "float-ball":
          "0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.06)",
      },
      backgroundImage: {
        "gradient-hero":
          "linear-gradient(180deg, #09090b 0%, #0c0c0e 40%, #0f0f10 100%)",
        "gradient-hero-light":
          "linear-gradient(180deg, #fafafa 0%, #f4f4f5 50%, #e4e4e7 100%)",
        "gradient-cta": "linear-gradient(135deg, #3b82f6 0%, #6366f1 100%)",
        "gradient-cta-hover": "linear-gradient(135deg, #2563eb 0%, #4f46e5 100%)",
        "gradient-text":
          "linear-gradient(90deg, #3b82f6 0%, #6366f1 100%)",
        "grid-pattern":
          "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;
