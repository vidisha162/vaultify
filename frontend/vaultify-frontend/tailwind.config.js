/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        serif: ["'Fraunces'", "serif"],
        sans: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      colors: {
        v: {
          bg:    "#07060E",
          s1:    "#0E0C1A",
          s2:    "#141224",
          s3:    "#1C1A30",
          s4:    "#242240",
          bdr:   "rgba(255,255,255,0.05)",
          bdr2:  "rgba(255,255,255,0.09)",
          bdr3:  "rgba(255,255,255,0.13)",
          rose:  "#FFB8CE",
          sage:  "#98E4C4",
          peach: "#FFCBA4",
          sky:   "#A8D8FF",
          lav:   "#C9B8FF",
          txt:   "#EEEAF6",
          txt2:  "#7B748F",
          txt3:  "#3D3852",
        },
      },
      animation: {
        "fade-in":  "fadeIn 0.4s ease forwards",
        "slide-up": "slideUp 0.5s ease forwards",
        "pulse-dot":"pulseDot 2s ease-in-out infinite",
      },
      keyframes: {
        fadeIn:   { from: { opacity: "0" }, to: { opacity: "1" } },
        slideUp:  { from: { opacity: "0", transform: "translateY(24px)" }, to: { opacity: "1", transform: "translateY(0)" } },
        pulseDot: { "0%,100%": { opacity: "1" }, "50%": { opacity: "0.4" } },
      },
    },
  },
  plugins: [],
};