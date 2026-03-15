/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
      },
      colors: {
        sky: {
          500: '#0ea5e9',
        },
        teal: {
          500: '#14b8a6',
        },
        violet: {
          500: '#8b5cf6',
        },
      },
      textShadow: {
        'glow': '0 0 10px rgba(255, 255, 255, 0.3), 0 0 20px rgba(255, 255, 255, 0.3)',
      },
    },
  },
  plugins: [
    require('tailwindcss-textshadow')
  ],
}