import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#F3F4F6",
          light: "#FFFFFF",
          muted: "#9CA3AF",
          dark: "#0B0C0E",
        },
        paper: {
          DEFAULT: "#0B0C0E",
          raised: "#12141A",
          card: "#161922",
          border: "#232733",
        },
        muted: "#9CA3AF",
        line: "#232733",
        accent: {
          DEFAULT: "#E11D48",
          soft: "#FFE4E6",
          dim: "#BE123C",
          glow: "#FB7185",
          cyan: "#06B6D4",
        },
      },
      fontFamily: {
        sans: ["'JetBrains Mono'", "monospace"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      letterSpacing: {
        tightest: "-0.045em",
        tighter: "-0.03em",
      },
      maxWidth: {
        content: "1200px",
        prose: "680px",
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      keyframes: {
        pulseNode: {
          "0%, 100%": { opacity: "0.35" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        pulseNode: "pulseNode 2.6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;

