/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        base: {
          950: '#080a0f',
          900: '#0b0f17',
          850: '#0f1420',
          800: '#131a29',
          700: '#1a2334',
          600: '#242f45',
        },
        ink: {
          50: '#f4f6fb',
          200: '#c7cede',
          400: '#8b93a7',
          600: '#5b6478',
        },
        violet: {
          400: '#8b7bff',
          500: '#6d5ef8',
          600: '#584be0',
          700: '#463cc2',
        },
        cyan: {
          300: '#67e8f9',
          400: '#22d3ee',
          500: '#06b6d4',
        },
        amber: {
          400: '#f59e0b',
        },
        rose: {
          400: '#f43f5e',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(109,94,248,0.15), 0 8px 40px -12px rgba(109,94,248,0.35)',
        card: '0 1px 0 rgba(255,255,255,0.04) inset, 0 20px 60px -30px rgba(0,0,0,0.6)',
      },
      backgroundImage: {
        'grid-fade':
          'linear-gradient(to bottom, rgba(11,15,23,0) 0%, rgba(11,15,23,1) 90%), linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)',
      },
      backgroundSize: {
        grid: '100% 100%, 40px 40px, 40px 40px',
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease forwards',
        blink: 'blink 1s steps(2, start) infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: 0, transform: 'translateY(12px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        blink: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0 },
        },
      },
    },
  },
  plugins: [],
};
