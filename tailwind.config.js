/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink:    "#080600",
        panel:  "#110e00",
        panel2: "#1c1700",
        border: "#6b4f00",
        muted:  "#c9a55a",
        violet: "#d4a017",
        fuchsia:"#f59e0b",
        indigo: "#b45309",
        pink:   "#fbbf24",
      },
      fontFamily: {
        mono: ["JetBrains Mono", "monospace"],
        sans: ["Inter", "sans-serif"],
      },
      backgroundImage: {
        "gradient-brand":      "linear-gradient(135deg, #D4A017 0%, #F59E0B 50%, #B45309 100%)",
        "gradient-brand-soft": "linear-gradient(135deg, rgba(212,160,23,0.28) 0%, rgba(245,158,11,0.22) 50%, rgba(180,83,9,0.28) 100%)",
        "gradient-radial-glow":"radial-gradient(circle, rgba(245,158,11,0.4) 0%, rgba(212,160,23,0.2) 40%, transparent 70%)",
        "gradient-conic":      "conic-gradient(from 0deg, #D4A017, #F59E0B, #B45309, #D4A017)",
      },
      keyframes: {
        blink: { "50%": { opacity: 0 } },
        "spin-slow": { to: { transform: "rotate(360deg)" } },
        float: {
          "0%, 100%": { transform: "translate(0px, 0px) scale(1)" },
          "50%":      { transform: "translate(20px, -30px) scale(1.08)" },
        },
        "float-rev": {
          "0%, 100%": { transform: "translate(0px, 0px) scale(1)" },
          "50%":      { transform: "translate(-25px, 25px) scale(1.05)" },
        },
      },
      animation: {
        blink:       "blink 1s steps(1) infinite",
        "spin-slow": "spin-slow 5s linear infinite",
        float:       "float 9s ease-in-out infinite",
        "float-rev": "float-rev 11s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
