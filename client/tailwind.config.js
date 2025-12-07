/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class", // <--- обов'язково для класової теми
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: { extend: {} },
  plugins: [],
}
