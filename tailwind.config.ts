import type { Config } from 'tailwindcss';
import typography from '@tailwindcss/typography';

const config: Config = {
  content: [
    './src/app/**/*.{ts,tsx}',
    './src/components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        ficus: {
          green: '#669055',
          ink: '#132818',
          sand: '#F6F4EF',
        },
      },
      fontFamily: {
        serif: ['var(--font-cormorant)'],
        sans: ['ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 2px 20px rgba(0,0,0,0.04)',
      },
    },
  },
  plugins: [typography],
};

export default config;


