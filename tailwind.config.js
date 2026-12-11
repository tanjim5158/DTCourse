/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        premium: {
          light: '#ecfdf5',
          DEFAULT: '#065f46', // A deep, premium forest green
          dark: '#064e3b',
          accent: '#10b981',
        }
      }
    },
  },
  plugins: [],
}
