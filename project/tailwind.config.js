/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#f0f7ee',
          100: '#d8edcf',
          200: '#b3d9a2',
          300: '#84be6e',
          400: '#5da042',
          500: '#3d8226',
          600: '#2e6a1b',
          700: '#1e4f10',
          800: '#143808',
          900: '#0d2605',
        },
        lime: {
          50: '#f6fce8',
          100: '#e9f7c4',
          200: '#d1ef8c',
          300: '#b0e04a',
          400: '#8ecb1e',
          500: '#6faa0f',
          600: '#548609',
          700: '#3f650a',
          800: '#2d4a0d',
          900: '#1f330a',
        },
        gold: {
          50: '#fef9ec',
          100: '#fdefc8',
          200: '#fbdc8d',
          300: '#f8c54a',
          400: '#f5a623',
          500: '#e8840a',
          600: '#c96006',
          700: '#a04209',
          800: '#7a310e',
          900: '#602810',
        },
        river: {
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Montserrat', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
