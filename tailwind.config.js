/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          0: '#050505',
          1: '#08080a',
          2: '#0d0d10',
          3: '#121216',
        },
        red: {
          deep: '#8a141d',
          primary: '#b8202c',
          bright: '#d12c39',
        },
        gold: {
          muted: '#9e8242',
          primary: '#c5a35a',
          bright: '#e5c478',
        },
        green: {
          muted: '#10b981',
        },
        text: {
          1: '#f4f1ea',
          2: '#9a999b',
          3: '#656466',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
