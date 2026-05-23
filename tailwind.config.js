/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          orange: '#C2502B',
          orangeHover: '#A8421F',
          gold: '#D4A574',
          dark: '#1A1614',
          darker: '#0E0C0B',
          cream: '#F8F4EE',
        },
      },
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'Inter', 'system-ui', 'sans-serif'],
        script: ['"Dancing Script"', 'cursive'],
      },
      backgroundImage: {
        'dark-texture':
          "linear-gradient(rgba(15,12,10,0.85), rgba(15,12,10,0.85))",
      },
      keyframes: {
        kenburns: {
          '0%, 100%': { transform: 'scale(1.05) translate(0, 0)' },
          '50%':      { transform: 'scale(1.12) translate(-1.5%, -1%)' },
        },
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        sway: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%':      { transform: 'rotate(3deg)' },
        },
        swayWide: {
          '0%, 100%': { transform: 'rotate(-6deg) translateY(0)' },
          '50%':      { transform: 'rotate(6deg) translateY(-4px)' },
        },
        twinkle: {
          '0%, 100%': { opacity: '0.30', transform: 'scale(0.85)' },
          '50%':      { opacity: '0.75', transform: 'scale(1.05) rotate(8deg)' },
        },
        drift: {
          '0%, 100%': { transform: 'translate(0, 0) rotate(-8deg)' },
          '50%':      { transform: 'translate(6px, -6px) rotate(4deg)' },
        },
        steam: {
          '0%':   { transform: 'translateY(0) scaleX(1)',     opacity: '0' },
          '20%':  { opacity: '0.5' },
          '100%': { transform: 'translateY(-120%) scaleX(1.8)', opacity: '0' },
        },
      },
      animation: {
        kenburns: 'kenburns 28s ease-in-out infinite',
        fadeUp:   'fadeUp 280ms ease-out both',
        sway:     'sway 8s ease-in-out infinite',
        swayWide: 'swayWide 11s ease-in-out infinite',
        twinkle:  'twinkle 3.5s ease-in-out infinite',
        drift:    'drift 14s ease-in-out infinite',
        steam:    'steam 4.5s ease-out infinite',
      },
    },
  },
  plugins: [],
}
