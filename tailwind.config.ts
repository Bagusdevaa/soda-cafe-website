import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        soda: {
          foam: '#F5F7F2',
          mint: '#B8D8C8',
          deep: '#1A3A2A',
          forest: '#2D4A3A',
          fizz: '#E8F0E5',
          lime: '#C4E052',
          'lime-s': '#D4E88A',
          charcoal: '#2D2D2D',
          mist: '#9CABA2',
          coral: '#FF6B5A',
          'coral-s': '#FF8A7A',
          midnight: '#0D1F17',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'Space Grotesk', 'sans-serif'],
        editorial: ['var(--font-editorial)', 'Times New Roman', 'serif'],
        body: ['var(--font-body)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.05em',
        tighter2: '-0.04em',
        tighter3: '-0.035em',
        tighter4: '-0.025em',
        tighter5: '-0.02em',
        tighter6: '-0.01em',
        widestx: '0.28em',
        wider2: '0.2em',
        wider3: '0.18em',
        wider4: '0.15em',
        wider5: '0.1em',
        wider6: '0.04em',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(.25,.1,0,1)',
      },
      animation: {
        rise: 'rise linear infinite',
        marquee: 'marquee 38s linear infinite',
        'scroll-dot': 'scroll-dot 1.8s ease-in-out infinite',
        float: 'float 4s ease-in-out infinite alternate',
      },
      keyframes: {
        rise: {
          '0%':   { transform: 'translate(0, 0) scale(1)', opacity: '0' },
          '10%':  { opacity: '1' },
          '50%':  { transform: 'translate(var(--wob, 12px), -50vh) scale(1.05)' },
          '90%':  { opacity: '1' },
          '100%': { transform: 'translate(0, -110vh) scale(0.9)', opacity: '0' },
        },
        marquee: {
          to: { transform: 'translateX(-50%)' },
        },
        'scroll-dot': {
          '0%, 100%': { transform: 'translateY(0)', opacity: '1' },
          '70%': { transform: 'translateY(14px)', opacity: '0' },
          '71%': { transform: 'translateY(0)', opacity: '0' },
        },
        float: {
          from: { transform: 'translateY(0)' },
          to:   { transform: 'translateY(-6px)' },
        },
      },
      maxWidth: {
        container: '1440px',
      },
    },
  },
  plugins: [],
};

export default config;
