/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
],
  theme: {
    extend: {
      fontFamily:{
        poppins:['Poppins','sans-serif'],
        arabic:['Arabetics Latte Regular','sans-serif'],
        bengali:['Noto Sans Bengali','sans-serif'],
      },
      colors:{
        custom:'#c4b394',
        lightGold: '#f4f4f4'
      },
    },
  },
  plugins: [],
}

