/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        night: '#050816',
        'night-2': '#080D22',
        'night-3': '#101A35',
        'night-4': '#17152E',
        ink: '#F4F6FF',
        soft: '#C7CDDF',
        sky: '#7DD3FC',
        lilac: '#A78BFA',
        silver: '#C9D1E3',
        gold: '#E5C687',
      },
      fontFamily: {
        display: ['Unbounded', 'sans-serif'],
        body: ['Manrope', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
