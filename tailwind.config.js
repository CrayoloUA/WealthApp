/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        'wealth-green': '#10B981',
        'wealth-green-dark': '#059669',
        'wealth-green-light': '#D1FAE5',
        'wealth-blue': '#3B82F6',
        'wealth-amber': '#FCD34D',
        'wealth-red': '#F87171',
        'wealth-graphite': '#1C1C1E',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}