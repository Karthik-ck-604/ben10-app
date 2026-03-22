import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    screens: {
      'sm': '375px',
      'md': '768px',
      'lg': '1280px',
      'xl': '1440px',
    },
    extend: {
      colors: {
        'bg-primary': '#05070A',
        'bg-dark': '#08110A',
        'accent': '#8EDC00',
        'lime': '#B7FF65',
        'text-white': '#F5F7FA',
        'text-muted': '#B9C2C9',
      },
      spacing: {
        'section-x': '80px',
        'section-y': '96px',
        'card-gap': '24px',
        'card-pad': '32px',
      },
      fontFamily: {
        display: ['Orbitron', 'sans-serif'],
        body: ['Exo 2', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

export default config
