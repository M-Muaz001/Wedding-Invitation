/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FBF7EF',
        cream: '#F5EEDF',
        parchment: '#F1E6D3',
        champagne: '#C9A66B',
        gold: {
          DEFAULT: '#C9A66B',
          light: '#E4C98E',
          dark: '#9C7A3F',
        },
        emerald: {
          DEFAULT: '#0E3D2E',
          deep: '#0A2C21',
          light: '#1F5A43',
        },
        burgundy: {
          DEFAULT: '#5E1B26',
          light: '#7A2B38',
        },
        ink: '#231D14',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        script: ['"Tangerine"', 'cursive'],
        body: ['"Jost"', 'sans-serif'],
        arabic: ['"Amiri"', 'serif'],
      },
      backgroundImage: {
        'radial-fade': 'radial-gradient(circle at center, rgba(201,166,107,0.18), transparent 60%)',
      },
      boxShadow: {
        gold: '0 0 30px rgba(201,166,107,0.35)',
        card: '0 10px 40px rgba(14,61,46,0.12)',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        glow: {
          '0%, 100%': { opacity: 0.5 },
          '50%': { opacity: 1 },
        },
        spinSlow: {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        shimmer: 'shimmer 3.5s linear infinite',
        floatSlow: 'floatSlow 6s ease-in-out infinite',
        glow: 'glow 2.8s ease-in-out infinite',
        spinSlow: 'spinSlow 40s linear infinite',
      },
    },
  },
  plugins: [],
}
