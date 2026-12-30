/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./{app,components}/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: "var(--blue)",
        ink: "var(--ink)",
        paper: "var(--paper)",
      },
    },
  },
  plugins: [],
};
