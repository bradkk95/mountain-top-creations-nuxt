import type { Config } from "tailwindcss";

export default {
  content: [
    "./components/**/*.{vue,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./composables/**/*.ts",
    "./app.vue",
  ],
  theme: {
    extend: {
      colors: {
        teal: {
          50: "#f0faf8",
          100: "#ccf0e8",
          200: "#99e1d1",
          300: "#5ecbba",
          400: "#2fb3a0",
          500: "#1a9688",
          600: "#13756a",
          700: "#0f5a51",
          800: "#0b4039",
          900: "#072b26",
          950: "#041a17",
        },
      },
      fontFamily: {
        serif: ["Georgia", "Times New Roman", "serif"],
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        aurora1: {
          "0%, 100%": { transform: "translate(0,0) scale(1)" },
          "33%": { transform: "translate(60px,-40px) scale(1.1)" },
          "66%": { transform: "translate(-30px,20px) scale(0.95)" },
        },
        aurora2: {
          "0%, 100%": { transform: "translate(0,0) scale(1)" },
          "33%": { transform: "translate(-50px,30px) scale(0.9)" },
          "66%": { transform: "translate(40px,-20px) scale(1.15)" },
        },
      },
      animation: {
        marquee: "marquee 35s linear infinite",
        "fade-up": "fadeUp 0.7s cubic-bezier(0.22,1,0.36,1) both",
        float: "float 4s ease-in-out infinite",
        aurora1: "aurora1 16s ease-in-out infinite",
        aurora2: "aurora2 20s ease-in-out infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;
