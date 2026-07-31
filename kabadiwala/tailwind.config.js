/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#EEF0E6',
        surface: '#FFFFFF',
        ink: '#1E241F',
        muted: '#6B7368',
        primary: {
          DEFAULT: '#1F3D2B',
          light: '#2F5940',
          dark: '#14291C'
        },
        brass: {
          DEFAULT: '#C89B3C',
          light: '#E0BC66',
          dark: '#9C7727'
        },
        rust: {
          DEFAULT: '#B5502F',
          dark: '#8F3E24'
        }
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace']
      },
      backgroundImage: {
        'grain': "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E\")"
      },
      boxShadow: {
        ticket: '0 1px 0 rgba(30,36,31,0.05), 0 8px 24px -8px rgba(30,36,31,0.18)'
      }
    },
  },
  plugins: [],
}
