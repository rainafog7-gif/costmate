/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: '#FF6B35', light: '#FF8C42', dark: '#E55A26' },
      },
    },
  },
  plugins: [],
}

