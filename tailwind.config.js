/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,ts}"],
  theme: {
    extend: {
      colors: {
        teal: {
          dark: '#1a2e35',
          accent: '#00b89c',
        },
      },
    },
  },
  plugins: [],
}
