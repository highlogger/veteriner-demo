import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./pages/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}', './app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: { DEFAULT: '#1B4D5C', 50: '#E8F0F3', 100: '#D1E1E7', 200: '#A3C3CF', 300: '#75A5B7', 400: '#47879F', 500: '#1B4D5C', 600: '#163E4A', 700: '#102E37', 800: '#0B1F25', 900: '#050F12' },
          amber: { DEFAULT: '#E8784A', 50: '#FDF0E9', 100: '#FBE1D3', 200: '#F7C3A7', 300: '#F3A57B', 400: '#EF874F', 500: '#E8784A', 600: '#C95A2E', 700: '#9C4422', 800: '#6F2F16', 900: '#421A0A' },
          sage: { DEFAULT: '#7EC8A4', 50: '#F2F9F5', 100: '#E5F3EB', 200: '#CBE7D7', 300: '#B1DBC3', 400: '#97CFAF', 500: '#7EC8A4', 600: '#5AB885', 700: '#429A68', 800: '#317350', 900: '#204D38' },
        },
        surface: { warm: '#FCFAF7', dark: '#1A1D20', card: '#FFFFFF', muted: '#F5F2ED' },
        text: { primary: '#1A1D20', secondary: '#5C6166', muted: '#94999E' },
        border: { default: '#E8E5E0', subtle: '#F3F0EC' },
      },
      fontFamily: {
        display: ['var(--font-clash)', 'system-ui', 'sans-serif'],
        body: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        editorial: ['var(--font-playfair)', 'Georgia', 'serif'],
      },
      fontSize: {
        'display-xl': ['clamp(3.25rem, 7vw, 6.5rem)', { lineHeight: '0.95', letterSpacing: '-0.03em', fontWeight: '600' }],
        'display-lg': ['clamp(2.5rem, 5vw, 4.5rem)', { lineHeight: '1.0', letterSpacing: '-0.02em', fontWeight: '600' }],
        'display-md': ['clamp(2rem, 4vw, 3.25rem)', { lineHeight: '1.05', letterSpacing: '-0.02em', fontWeight: '600' }],
        'display-sm': ['clamp(1.5rem, 2.5vw, 2.25rem)', { lineHeight: '1.1', letterSpacing: '-0.01em', fontWeight: '600' }],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-delayed': 'float 6s ease-in-out 2s infinite',
        'float-slow': 'float 8s ease-in-out 1s infinite',
        'pulse-soft': 'pulse-soft 3s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
      },
      keyframes: {
        float: { '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' }, '33%': { transform: 'translateY(-15px) rotate(1deg)' }, '66%': { transform: 'translateY(-7px) rotate(-0.5deg)' } },
        'pulse-soft': { '0%, 100%': { opacity: '1' }, '50%': { opacity: '0.7' } },
      },
      boxShadow: {
        'premium': '0 25px 60px -15px rgba(27, 77, 92, 0.12)',
        'premium-lg': '0 40px 80px -20px rgba(27, 77, 92, 0.18)',
        'glow': '0 0 40px -10px rgba(126, 200, 164, 0.25)',
      },
      borderRadius: { '4xl': '2rem', '5xl': '2.5rem' },
    },
  },
  plugins: [],
};
export default config;
