/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#8B1A1A',       // deep crimson
        'primary-light': '#A62020',
        gold: '#C9A84C',          // warm gold
        'gold-light': '#E8C96A',
        cream: '#FFF8F0',         // warm off-white
        dark: '#1A0A00',          // near-black warm
        'dark-card': '#231209',   // slightly lighter dark
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      boxShadow: {
        'gold': '0 4px 24px rgba(201,168,76,0.2)',
        'card': '0 2px 20px rgba(26,10,0,0.08)',
        'card-hover': '0 8px 40px rgba(26,10,0,0.14)',
      },
    },
  },
  plugins: [],
};
