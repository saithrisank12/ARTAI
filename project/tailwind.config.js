/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        deep: {
          blue: '#1B2D45',
          tan: '#D5B799',
          bronze: '#967259',
          copper: '#B87333'
        },
        'deep-blue': '#1a2b3c',
        'navy-blue': '#0A1F44',
        'navy-light': '#1E3A8A',
        'deep-tan': '#d2b48c',
        'deep-bronze': '#cd7f32',
        'deep-copper': '#b87333',
        'muted-bronze': '#a0522d',
        'muted-copper': '#8b4513',
        dark: {
          bg: '#1a1a1a',
          card: '#2d2d2d',
          text: '#e5e5e5',
        }
      },
      animation: {
        'gradient': 'gradient 8s linear infinite',
      },
      keyframes: {
        gradient: {
          '0%, 100%': {
            'background-size': '200% 200%',
            'background-position': 'left center'
          },
          '50%': {
            'background-size': '200% 200%',
            'background-position': 'right center'
          },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
      typography: {
        DEFAULT: {
          css: {
            maxWidth: 'none',
            color: '#1B2D45',
            h1: {
              color: '#1B2D45',
            },
            h2: {
              color: '#1B2D45',
            },
            h3: {
              color: '#1B2D45',
            },
            h4: {
              color: '#1B2D45',
            },
            'code::before': {
              content: '""',
            },
            'code::after': {
              content: '""',
            },
          },
        },
      },
    },
  },
  plugins: [],
};