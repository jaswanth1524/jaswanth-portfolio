/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#17201b",
        moss: "#2f5d50",
        pine: "#12362f",
        clay: "#b66a3c",
        linen: "#f7f3ec",
        pearl: "#fffdf8",
        graphite: "#26312c",
      },
      boxShadow: {
        soft: "0 20px 50px rgba(23, 32, 27, 0.08)",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

