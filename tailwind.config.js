/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        gold: {
          100: '#fdf6e3',
          200: '#f5e6b2',
          300: '#e8c96c',
          400: '#d4a843',
          500: '#b8860b',
          600: '#9a6f08',
          700: '#7a5506',
        },
        dark: {
          950: '#070608',
          900: '#0d0b0e',
          800: '#141116',
          700: '#1c1820',
          600: '#252129',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        body: ['Montserrat', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
