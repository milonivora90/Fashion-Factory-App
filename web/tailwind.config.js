/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#E5303A',
          light: '#FFF0F2',
          dark: '#B52230',
        },
      },
      borderWidth: {
        1.5: '1.5px',
      },
    },
  },
  plugins: [],
}
