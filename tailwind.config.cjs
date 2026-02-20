/** @type {import('tailwindcss').Config} */
module.exports = {
  // Enable class-based dark mode so we can toggle via context.
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['system-ui', 'ui-sans-serif', 'sans-serif']
      }
    }
  },
  plugins: []
};

