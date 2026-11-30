import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#F5F0E6",
        sand: "#EAE1D3",
        sage: { DEFAULT: "#A3A58A", dark: "#7F8167" },
        clay: { DEFAULT: "#B87555", dark: "#9A5E43" },
        bark: "#40352D",
      },
      fontFamily: {
        heading: ["var(--font-heading)", "var(--font-hindi)", "var(--font-gujarati)", "serif"],
        body: ["var(--font-body)", "var(--font-hindi)", "var(--font-gujarati)", "sans-serif"],
        hindi: ["var(--font-hindi)", "serif"],
      },
      boxShadow: {
        soft: "0 8px 30px -12px rgba(64,53,45,0.25)",
        lift: "0 18px 40px -14px rgba(64,53,45,0.35)",
      },
      keyframes: {
        marquee: { "0%": { transform: "translateX(0)" }, "100%": { transform: "translateX(-50%)" } },
        spinSlow: { "0%": { transform: "rotate(0deg)" }, "100%": { transform: "rotate(360deg)" } },
        ping2: { "0%": { transform: "scale(0.6)", opacity: "0.6" }, "100%": { transform: "scale(1.6)", opacity: "0" } },
      },
      animation: {
        marquee: "marquee 36s linear infinite",
        "spin-slow": "spinSlow 24s linear infinite",
        radar: "ping2 3.2s ease-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
