/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-bg': '#f5efe3',
        'brand-text': '#0b3728',
        'brand-primary': '#0b3728',
        'brand-secondary': '#10b981',
        'brand-accent': '#4a2c2a',
      },
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
