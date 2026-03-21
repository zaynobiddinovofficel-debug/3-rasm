/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        sunshine: '#FFD54F',
        sunshineDark: '#FFB300',
        ink: '#111827',
        softGray: '#F5F5F7',
      },
      fontFamily: {
        display: ['"Poppins"', 'ui-sans-serif', 'system-ui'],
      },
      boxShadow: {
        card: '0 10px 30px rgba(0,0,0,0.07)',
        nav: '0 8px 24px rgba(0,0,0,0.12)',
      },
      borderRadius: {
        pill: '999px',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        pop: {
          '0%': { transform: 'scale(0.95)', opacity: 0 },
          '100%': { transform: 'scale(1)', opacity: 1 },
        },
      },
      animation: {
        float: 'float 3s ease-in-out infinite',
        pop: 'pop 0.3s ease-out',
      },
    },
  },
  plugins: [],
};
