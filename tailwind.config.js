/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      boxShadow: {
        game: '0 0 0 1px rgba(148, 163, 184, 0.25), 0 12px 30px rgba(15, 23, 42, 0.7)'
      }
    }
  },
  plugins: []
}
