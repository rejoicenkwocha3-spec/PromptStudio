import type { Config } from 'tailwindcss';
const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['"DM Sans"', 'system-ui', 'sans-serif'], serif: ['"Instrument Serif"', 'Georgia', 'serif'] },
      colors: {
        ink: '#17171a', mute: '#6b6b72', line: '#e6e4df', cream: '#faf8f4',
        m: { yellow: '#e8cb1a', orange: '#e8622f', pink: '#dc4a7a', purple: '#a465c8', green: '#4f9d52', teal: '#0e9c8c' },
        mustard: '#bca313',
      },
    },
  },
  plugins: [],
};
export default config;
