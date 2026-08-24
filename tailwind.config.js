/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/index.html'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'sans-serif'],
      },
      colors: {
        brand: {
          sky: '#0284c7',
          skyLight: '#e0f2fe',
          skyDark: '#0369a1',
          green: '#059669',
          greenLight: '#ecfdf5',
          greenDark: '#065f46',
          red: '#dc2626',
          redLight: '#fef2f2',
          slate: '#0f172a',
        },
      },
      boxShadow: {
        soft: '0 10px 30px -5px rgba(2, 132, 199, 0.08), 0 8px 16px -6px rgba(5, 150, 105, 0.05)',
        elevated: '0 20px 40px -15px rgba(2, 132, 199, 0.15)',
      },
    },
  },
  plugins: [],
};
