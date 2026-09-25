/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#0a0a0a',
          900: '#111111',
          850: '#171615',
          800: '#1f1e1c',
          700: '#2c2a27',
          500: '#54504b',
          400: '#6E6A62',
          300: '#99948c',
          200: '#BFBAB0',
          100: '#D8D4CC',
          50: '#EFECE6',
        },
        paper: {
          DEFAULT: '#F5F1E8',
          card: '#FAF7F0',
          dark: '#EBE5D8',
          border: '#D8D4CC',
          panel: '#E8E2D3',
        },
        vermilion: {
          DEFAULT: '#B3261E',
          hover: '#981F18',
          light: '#DE3B31',
          faint: '#FDF2F1',
          tint: 'rgba(179, 38, 30, 0.08)',
        },
        muted: '#6E6A62',
      },
      fontFamily: {
        display: ['"Bebas Neue"', '"Syne"', 'sans-serif'],
        editorial: ['"Playfair Display"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Space Mono"', 'monospace'],
        jp: ['"Noto Sans JP"', 'sans-serif'],
      },
      boxShadow: {
        'ink-sm': '2px 2px 0px #111111',
        'ink': '4px 4px 0px #111111',
        'ink-lg': '6px 6px 0px #111111',
        'ink-xl': '8px 8px 0px #111111',
        'ink-vermilion': '4px 4px 0px #B3261E',
      },
      backgroundImage: {
        'halftone': 'radial-gradient(circle, #111111 1.2px, transparent 1.2px)',
        'halftone-subtle': 'radial-gradient(circle, #6E6A62 1px, transparent 1px)',
        'halftone-vermilion': 'radial-gradient(circle, #B3261E 1px, transparent 1px)',
      },
      backgroundSize: {
        'halftone-sm': '6px 6px',
        'halftone-md': '8px 8px',
        'halftone-lg': '12px 12px',
      },
    },
  },
  plugins: [],
}

