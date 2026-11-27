/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#070b16',
        shell: '#0d1117',
        panel: '#0c1325',
        elevated: '#0e1730',
        ink: '#eef2ff',
        muted: '#8f9bbd',
        cyber: '#247bff',
        crimson: '#ff354f',
      },
      fontFamily: {
        display: ['"Space Grotesk"', '"Noto Sans Devanagari"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Noto Sans Devanagari"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
        devanagari: ['"Noto Sans Devanagari"', '"JetBrains Mono"', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 40px -12px rgba(36, 123, 255, 0.35), 0 0 24px -12px rgba(255, 53, 79, 0.25)',
      },
    },
  },
  plugins: [],
};
