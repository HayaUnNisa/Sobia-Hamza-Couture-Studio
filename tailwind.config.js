/** @type {import('tailwindcss').Config} */
// Sobia Hamza Couture Studio — ivory, wine velvet, antique gold, charcoal. Taken from the sherwanis and the black storefront.
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: { DEFAULT: '#F4EEE4', 100: '#EBE3D6', 200: '#DED3C2' },
        wine: { DEFAULT: '#5E1424', deep: '#3E0C17', soft: '#8A2A3B' },
        gold: { DEFAULT: '#A8834E', soft: '#C9A877', deep: '#7E6136' },
        ink: { DEFAULT: '#171412', 800: '#221D1A', 700: '#2E2824' },
        tape: '#E8D9A8',
      },
      fontFamily: {
        serif: ['"Bodoni Moda Variable"', 'Didot', 'Georgia', 'serif'],
        sans: ['"Hanken Grotesk Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        script: ['"Pinyon Script"', 'cursive'],
      },
      maxWidth: { site: '1280px' },
      letterSpacing: { label: '0.28em' },
    },
  },
  plugins: [],
}
