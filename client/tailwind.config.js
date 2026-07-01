/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eff8ff',
          100: '#dbeefe',
          500: '#2563eb',
          600: '#1d4ed8',
          700: '#1e40af',
        },
        accent: '#14b8a6',
        health: '#16a34a',
      },
      boxShadow: {
        soft: '0 10px 30px rgba(37, 99, 235, 0.14)',
      },
    },
  },
  plugins: [],
};
