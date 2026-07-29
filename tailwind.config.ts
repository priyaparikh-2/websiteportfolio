import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.{ts,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        paper: "#FFFFFF",
        ink: "#0A0A0A",
        rule: "#E5E5E5",
        muted: "#6B6B6B",
        night: "#0A0A0A",
        bone: "#F2F0EA",
        surface: "#161616",
        "rule-dark": "#2A2A2A",
        "muted-dark": "#9A9A94",
        safelight: "#D6FF3B"
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"]
      },
      fontSize: {
        "display-xl": ["clamp(3.5rem, 9vw, 8.5rem)", { lineHeight: "0.92", letterSpacing: "-0.01em" }],
        "display-lg": ["clamp(2.5rem, 6vw, 5rem)", { lineHeight: "0.96", letterSpacing: "-0.01em" }],
        "display-md": ["clamp(1.75rem, 3.2vw, 2.75rem)", { lineHeight: "1.05" }]
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.22, 1, 0.36, 1)"
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(214,255,59,0.35), 0 0 24px rgba(214,255,59,0.18)"
      }
    }
  },
  plugins: []
};
export default config;
