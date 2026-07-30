/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "rgb(var(--color-ink) / <alpha-value>)",
        graphite: "rgb(var(--color-graphite) / <alpha-value>)",
        muted: "rgb(var(--color-muted) / <alpha-value>)",
        muted2: "rgb(var(--color-muted2) / <alpha-value>)",
        muted3: "rgb(var(--color-muted3) / <alpha-value>)",
        moss: "rgb(var(--color-moss) / <alpha-value>)",
        moss2: "rgb(var(--color-moss2) / <alpha-value>)",
        pine: "rgb(var(--color-pine) / <alpha-value>)",
        clay: "rgb(var(--color-clay) / <alpha-value>)",
        linen: "rgb(var(--color-linen) / <alpha-value>)",
        pearl: "rgb(var(--color-pearl) / <alpha-value>)",
        surface: "rgb(var(--color-surface) / <alpha-value>)",
        panel2: "rgb(var(--color-panel2) / <alpha-value>)",
        warm: "rgb(var(--color-warm) / <alpha-value>)",
        overlay: "rgb(var(--color-overlay) / <alpha-value>)",
        onaccent: "rgb(var(--color-on-accent) / <alpha-value>)",
        live: "rgb(var(--color-live) / <alpha-value>)",
      },
      boxShadow: {
        soft: "var(--shadow-panel)",
        panel: "var(--shadow-panel)",
        "panel-xl": "var(--shadow-panel-xl)",
        hover: "var(--shadow-panel-hover)",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Sora", "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      screens: {
        // Named for the reference design's three collapse points.
        wide: "1181px",
        stack: { max: "1040px" },
        narrow: { max: "700px" },
      },
    },
  },
  plugins: [],
};
