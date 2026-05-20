import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: '#0b0b0b',
        bg2: '#121212',
        bg3: '#1c1c1c',
        paper: '#f2f0ea',
        paper2: '#e7e3d9',
        ink: '#17140f',
        ink2: '#5f5b52',
        blue: '#0e52f6',
        blue2: '#0a3fc4',
        gold: '#0e52f6',
        gold2: '#0a3fc4',
        green: '#1faf54',
        white: '#f0ede8',
        gray: '#8a867e',
      },
      fontFamily: {
        display: ['var(--font-sans)', 'sans-serif'],
        sans: ['var(--font-sans)', 'sans-serif'],
      },
      borderRadius: {
        sm: '8px',
        DEFAULT: '12px',
        md: '12px',
        lg: '16px',
        xl: '22px',
        '2xl': '28px',
      },
      transitionTimingFunction: {
        spring: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease both',
        ticker: 'ticker 28s linear infinite',
      },
      keyframes: {
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        ticker: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
