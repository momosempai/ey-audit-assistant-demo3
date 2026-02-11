/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'ey-yellow': '#FFE600',
        'ey-yellow-dark': '#CCBA00',
        'ey-black': '#2E2E38',
        'ey-dark-gray': '#333333',
        'ey-gray': '#747480',
        'ey-light-gray': '#C4C4CD',
        'ey-lighter-gray': '#F0F0F5',
      },
    },
  },
  plugins: [],
}
