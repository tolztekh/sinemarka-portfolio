/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        'plex-sans': ['IBM Plex Sans', 'sans-serif'],
        'plex-mono': ['IBM Plex Mono', 'monospace'],
      },
      colors: {
        'carbon-blue-60': '#0f62fe',
        'carbon-blue-70': '#0043ce',
        'carbon-blue-50': '#4589ff',
        'carbon-gray-10': '#f4f4f4',
        'carbon-gray-20': '#e0e0e0',
        'carbon-gray-30': '#c6c6c6',
        'carbon-gray-70': '#6f6f6f',
        'carbon-gray-80': '#a8a8a8',
        'carbon-gray-90': '#393939',
        'carbon-gray-100': '#161616',
        'carbon-gray-100-2': '#262626',
      },
      fontSize: {
        xs: ['0.75rem', { lineHeight: '1rem' }],
        sm: ['0.875rem', { lineHeight: '1.25rem' }],
        base: ['1rem', { lineHeight: '1.5rem' }],
        lg: ['1.125rem', { lineHeight: '1.75rem' }],
        xl: ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
        '5xl': ['3rem', { lineHeight: '1' }],
        '6xl': ['3.75rem', { lineHeight: '1' }],
      },
    },
  },
  plugins: [],
}
