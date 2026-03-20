/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Playfair Display', 'Georgia', 'serif'],
      },
      colors: {
        brand: {
          50:  '#f0f4ff',
          100: '#dce6ff',
          500: '#3b6bff',
          600: '#2952e3',
          700: '#1e3fbf',
          900: '#0d1f6b',
        },
        gold: {
          400: '#f5c842',
          500: '#e6b800',
        },
      },
    },
  },
  plugins: [],
}
