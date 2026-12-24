import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./components/**/*.{ts,tsx}', './app/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#F5F4EF',
        shade: '#E9E7DF',
        ink: '#171717',
        olive: '#89947A',
        moss: '#58614C', // olive, darkened so small text passes AA on paper
        mute: '#5F5E57',
      },
      fontFamily: { sans: ['var(--font-sans)', 'Helvetica Neue', 'Arial', 'sans-serif'] },
      transitionTimingFunction: { studio: 'cubic-bezier(.76,0,.18,1)' },
    },
  },
  plugins: [],
}

export default config
