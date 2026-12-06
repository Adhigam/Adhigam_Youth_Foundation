/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx,json}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#F27329',
        secondary: '#FDBF45',
        navy: '#1E1B3A',
        teal: '#1AB2A6',
        'teal-dark': '#128C82',
        'teal-soft': '#E6F8F6',
        cream: '#FFF7EE',
        'cream-soft': '#FEF0E1',
        muted: '#5A5570',
        dark: '#1E1B3A',
        light: '#FFF7EE',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Poppins', 'sans-serif'],
        display: ['Outfit', '"Plus Jakarta Sans"', 'sans-serif'],
      },
      animation: {
        'spin-slow': 'spin 36s linear infinite',
        'spin-reverse-slow': 'spin-reverse 28s linear infinite',
        'float-slow': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        'spin-reverse': {
          from: { transform: 'rotate(360deg)' },
          to: { transform: 'rotate(0deg)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}
