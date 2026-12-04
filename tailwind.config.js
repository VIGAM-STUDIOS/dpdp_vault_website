/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          'Inter',
          '-apple-system',
          'BlinkMacSystemFont',
          'SF Pro Display',
          'Segoe UI',
          'sans-serif',
        ],
        mono: [
          'JetBrains Mono',
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'Consolas',
          'monospace',
        ],
      },
      colors: {
        canvas: '#F5F5F7',
        surface: '#FFFFFF',
        subtle: '#ECEEEF',
        'sidebar-tint': '#F8F9FA',
        ink: {
          primary: '#1D1D1F',
          secondary: '#52555A',
          tertiary: '#6E6E73',
        },
        brand: {
          primary: '#337973',
          hover: '#28625D',
          tint: '#E6F1F0',
          border: '#C4DCD9',
        },
        status: {
          critical: '#D93025',
          'critical-soft': '#FDECEC',
          warning: '#C97A00',
          'warning-soft': '#FEF5E6',
          verified: '#1F8B4C',
          'verified-soft': '#E9F6EE',
        },
      },
      boxShadow: {
        card: '0 1px 2px rgba(0, 0, 0, 0.03), 0 8px 24px rgba(0, 0, 0, 0.03)',
        showcase: '0 2px 6px rgba(0, 0, 0, 0.04), 0 28px 70px rgba(0, 0, 0, 0.08)',
        pill: '0 1px 3px rgba(0, 0, 0, 0.08)',
      },
      transitionTimingFunction: {
        apple: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
