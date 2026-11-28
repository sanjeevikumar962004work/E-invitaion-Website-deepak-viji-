/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        burgundy: {
          DEFAULT: '#800020',
          50: '#fff0f2',
          100: '#ffdde2',
          200: '#ffc0ca',
          300: '#ff94a5',
          400: '#ff5771',
          500: '#ff2248',
          600: '#ff0030',
          700: '#d70025',
          800: '#b00020',
          900: '#800020',
          950: '#4d0012',
        },
        gold: {
          DEFAULT: '#C9A84C',
          50: '#fdfaef',
          100: '#f9f0d0',
          200: '#f3e09e',
          300: '#ebca63',
          400: '#e3b53a',
          500: '#C9A84C',
          600: '#b08a2a',
          700: '#8a6a20',
          800: '#715420',
          900: '#5f461f',
          950: '#36260e',
        },
        cream: {
          DEFAULT: '#F5ECD7',
          50: '#fdf8ef',
          100: '#f9efd5',
          200: '#F5ECD7',
          300: '#e8d5a8',
          400: '#d9b87a',
          500: '#ca9d57',
          600: '#bc874c',
          700: '#9c6d40',
          800: '#7d5737',
          900: '#664930',
        },
      },
      fontFamily: {
        script: ['"Great Vibes"', 'cursive'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Lato', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #f6d365 0%, #C9A84C 50%, #a07830 100%)',
        'cream-gradient': 'linear-gradient(180deg, #FDF6E3 0%, #F5ECD7 100%)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-20px) rotate(180deg)' },
        },
        petalFall: {
          '0%': { transform: 'translateY(-10vh) rotate(0deg)', opacity: '1' },
          '100%': { transform: 'translateY(110vh) rotate(720deg)', opacity: '0.3' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        pulse_gold: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(201,168,76,0.7)' },
          '50%': { boxShadow: '0 0 0 12px rgba(201,168,76,0)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        petalFall: 'petalFall linear infinite',
        shimmer: 'shimmer 3s linear infinite',
        pulse_gold: 'pulse_gold 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
