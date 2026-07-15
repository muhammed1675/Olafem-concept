export default {content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#f3f0ff',
          100: '#e9e2ff',
          200: '#d5c8ff',
          300: '#b7a1ff',
          400: '#9470ff',
          500: '#7442f5',
          600: '#6321e0',
          700: '#5316bd',
          800: '#45159a',
          900: '#3a157d',
        },
        accent: {
          400: '#fb923c',
          500: '#f97316',
          600: '#ea580c',
        },
      },
    },
  },
}
