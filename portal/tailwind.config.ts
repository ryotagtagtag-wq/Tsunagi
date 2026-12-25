import type { Config } from 'tailwindcss'

export default <Config>{
  content: [
    './components/**/*.{js,vue,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './plugins/**/*.{js,ts}',
    './app.vue',
    './error.vue'
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          900: '#0f172a',
          950: '#020617',
          800: '#1e293b',
          700: '#334155'
        },
        gold: {
          50: '#fefce8',
          100: '#fef3c7',
            200: '#fde68a',
            300: '#fcd34d',
            400: '#fbbf24',
            500: '#f59e0b',
            600: '#d97706',
            700: '#b45309',
            800: '#92400e',
            900: '#78350f',
            950: '#451a03'
        }
      },
      fontFamily: {
        serif: ['"Noto Serif JP"', '"Noto Serif"', 'serif'],
        sans: ['"Noto Sans JP"', '"Noto Sans"', 'sans-serif'],
        mono: ['"Fira Code"', 'monospace']
      },
      container: {
        center: true,
        padding: '2rem',
        screens: {
          sm: '640px',
          md: '768px',
          lg: '1024px',
          xl: '1280px'
        }
      }
    }
  },
  plugins: []
}