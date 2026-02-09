/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#2563eb', // Blue
        },
        secondary: {
          DEFAULT: '#22c55e', // Green
        },
        accent: {
          DEFAULT: '#facc15', // Yellow
        },
        background: {
          DEFAULT: '#f5f5dc', // Beige
        },
      },
    },
  },
  plugins: [],
};