import type { Config } from 'tailwindcss'

// Component styles and color variables live in app/globals.css. Tailwind only adds spacing utilities.
const config: Config = {
  content: ['./app/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)', 'Arial', 'sans-serif'],
        display: ['var(--font-inter-tight)', 'var(--font-inter)', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

export default config
