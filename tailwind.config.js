/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "rgb(var(--color-ink) / <alpha-value>)",
        moss: "rgb(var(--color-moss) / <alpha-value>)",
        pine: "rgb(var(--color-pine) / <alpha-value>)",
        clay: "rgb(var(--color-clay) / <alpha-value>)",
        linen: "rgb(var(--color-linen) / <alpha-value>)",
        pearl: "rgb(var(--color-pearl) / <alpha-value>)",
        graphite: "rgb(var(--color-graphite) / <alpha-value>)",
        surface: "rgb(var(--color-surface) / <alpha-value>)",
      },
      boxShadow: {
        soft: "0 20px 50px rgba(23, 32, 27, 0.08)",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Sora", "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

