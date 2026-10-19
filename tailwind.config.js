/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0b0b0c',
        ink2: '#111113',
        line: '#27272a',
        line2: '#1f1f23',
        mute: '#6b6b70',
        mute2: '#8a8a90',
        bright: '#fafafa',
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'ui-monospace', 'SF Mono', 'Menlo', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.04em',
      },
    },
  },
  plugins: [],
};
