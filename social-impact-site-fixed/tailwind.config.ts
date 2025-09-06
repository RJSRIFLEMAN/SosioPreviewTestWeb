import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#111111",
        accent: "#e11d48", // reformasi-red
        paper: "#f5f5f4",
      },
      fontFamily: {
        sans: ["var(--font-inter)"],
        mono: ["ui-monospace", "SFMono-Regular"],
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        glow: {
          "0%,100%": { boxShadow: "0 0 0px rgba(225,29,72,0.0)" },
          "50%": { boxShadow: "0 0 40px rgba(225,29,72,0.35)" },
        },
      },
      animation: {
        marquee: "marquee 30s linear infinite",
        glow: "glow 3s ease-in-out infinite",
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};
export default config;
