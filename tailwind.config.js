/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: '1.25rem', sm: '1.75rem', lg: '2rem', xl: '2.5rem' },
      screens: { sm: '640px', md: '768px', lg: '1024px', xl: '1200px', '2xl': '1280px' },
    },
    extend: {
      colors: {
        ink: {
          DEFAULT: '#18181A',
          950: '#100C0D',
          900: '#171214',
          800: '#241A1C',
          700: '#35282B',
        },
        maroon: {
          DEFAULT: '#571725',
          950: '#26090F',
          900: '#360C15',
          800: '#45111C',
          700: '#571725',
          600: '#6F2032',
          500: '#8B3247',
          400: '#B1586B',
        },
        gold: {
          DEFAULT: '#C49A52',
          100: '#F7EBD5',
          200: '#EFD9B1',
          300: '#E4C58D',
          400: '#D5AE6C',
          500: '#C49A52',
          600: '#A87C39',
          700: '#82602C',
        },
        cream: {
          DEFAULT: '#F6EFE3',
          50: '#FCF9F3',
          100: '#F6EFE3',
          200: '#EDE1CE',
          300: '#DFCEB3',
          400: '#C8B190',
        },
        teal: {
          950: '#0C1B1F',
          900: '#10252B',
          800: '#15343C',
          700: '#1F4B55',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', '"Times New Roman"', 'serif'],
        sans: ['Manrope', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 18px 50px -24px rgba(24, 12, 14, 0.28)',
        card: '0 24px 70px -32px rgba(24, 12, 14, 0.35)',
        gold: '0 14px 40px -18px rgba(196, 154, 82, 0.65)',
        deep: '0 35px 90px -35px rgba(0, 0, 0, 0.7)',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.75rem',
      },
      letterSpacing: {
        widest2: '0.22em',
        widest3: '0.32em',
      },
      backgroundImage: {
        'gold-sheen': 'linear-gradient(110deg, #E4C58D 0%, #C49A52 45%, #A87C39 100%)',
        'maroon-depth': 'radial-gradient(ellipse at 20% 0%, #571725 0%, #26090F 55%, #100C0D 100%)',
      },
      keyframes: {
        rise: {
          '0%': { opacity: '0', transform: 'translateY(26px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fade: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        pulseRing: {
          '0%': { opacity: '0.7', transform: 'scale(0.85)' },
          '80%, 100%': { opacity: '0', transform: 'scale(1.9)' },
        },
        dash: {
          to: { strokeDashoffset: '-18' },
        },
      },
      animation: {
        rise: 'rise 0.9s cubic-bezier(0.22, 1, 0.36, 1) both',
        fade: 'fade 1s ease both',
        float: 'float 7s ease-in-out infinite',
        'pulse-ring': 'pulseRing 2.2s cubic-bezier(0.2, 0.6, 0.4, 1) infinite',
        dash: 'dash 1.6s linear infinite',
      },
    },
  },
  plugins: [],
}
