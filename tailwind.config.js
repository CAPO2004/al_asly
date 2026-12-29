/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          darkRed: '#8B0000',
          red: '#B9092B',
          vividRed: '#E20B16',
          lightRed: '#FFF1F2',
          gold: '#F6C928',
          goldLight: '#FEF9E7',
          black: '#111111',
          charcoal: '#1A1A1A',
          surface: '#242424',
          grayDark: '#2D2D2D',
          grayLight: '#F8F9FA',
          grayBorder: '#E5E7EB',
        }
      },
      fontFamily: {
        cairo: ['Cairo', 'sans-serif'],
        tajawal: ['Tajawal', 'sans-serif'],
      },
      boxShadow: {
        'brand': '0 4px 20px -2px rgba(185, 9, 43, 0.25)',
        'card': '0 2px 12px 0 rgba(0, 0, 0, 0.06)',
        'modal': '0 20px 40px -15px rgba(0, 0, 0, 0.3)',
      }
    },
  },
  plugins: [],
}
