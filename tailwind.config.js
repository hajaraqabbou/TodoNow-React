/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // "header-bg": "#1F2A44", // Gris anthracite sombre pour le header
        // "footer-bg": "#141A2F", // Noir profond pour le footer
        // "body-bg": "#F7F9FC", // Gris très clair pour le corps
        // "text-primary": "#FFFFFF", // Blanc pour texte sur fonds sombres
        // "text-secondary": "#D1D5DB", // Gris clair pour sous-textes
        accent: "#6366F1", // Indigo comme couleur d’accent
      },
    },
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: [
      {
        pink: {
          primary: "#be185d",
          "primary-content": "#ffffff",
          secondary: "#f9a8d4",
          "secondary-content": "#48132f",
          accent: "#f472b6",
          "accent-content": "#401125",
          neutral: "#59243f",
          "neutral-content": "#fff5fa",
          "base-100": "#fffafd",
          "base-200": "#fce7f3",
          "base-300": "#f8c9e2",
          "base-content": "#38152a",
          info: "#7dd3fc",
          success: "#86efac",
          warning: "#fde68a",
          error: "#fda4af",
        },
      },
      "light",
      "dark",
      "cupcake",
      "bumblebee",
      "emerald",
      "corporate",
      "synthwave",
      "retro",
      "cyberpunk",
      "valentine",
      "halloween",
      "garden",
      "forest",
      "aqua",
      "lofi",
      "pastel",
      "fantasy",
      "wireframe",
      "black",
      "luxury",
      "dracula",
      "cmyk",
      "autumn",
      "business",
      "acid",
      "lemonade",
      "night",
      "coffee",
      "winter",
    ],
  },
};
