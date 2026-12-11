/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: { 50: '#f2f7ff', 100: '#e3eeff', 200: '#c9dcff', 300: '#9fc0ff', 400: '#6f9dff', 500: '#4f7df5', 600: '#3a61d8', 700: '#2f4eae', 800: '#29428c', 900: '#243a73', 950: '#18244a' },
        mint: { 50: '#f2fbf8', 100: '#dff5ee', 200: '#bfeadf', 300: '#92d7c5', 400: '#5fbea5', 500: '#3ea289', 600: '#2f836f', 700: '#28695b' },
        lavender: { 50: '#f7f5ff', 100: '#efeaff', 200: '#ddd2ff', 300: '#c4afff', 400: '#a887f8' },
        peach: { 50: '#fff7f3', 100: '#fdebe3', 200: '#f9d3c2', 300: '#f2b39a' },
        ink: { 900: '#172033', 800: '#22304a', 700: '#33445f' },
      },
      fontFamily: {
        sans: ['Manrope', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Sora', 'Manrope', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(23,32,51,0.04), 0 10px 30px rgba(23,32,51,0.06)',
        glow: '0 10px 40px rgba(79,125,245,0.22)',
        soft: '0 20px 60px rgba(23,32,51,0.10)',
      },
      backgroundImage: {
        'hero-mesh': 'radial-gradient(ellipse at 20% 20%, rgba(159,192,255,0.55), transparent 45%), radial-gradient(ellipse at 80% 10%, rgba(221,210,255,0.6), transparent 40%), radial-gradient(ellipse at 70% 80%, rgba(191,234,223,0.55), transparent 45%), linear-gradient(180deg, #f7faff 0%, #f3f7fb 45%, #f8fbff 100%)',
      },
      keyframes: {
        floaty: { '0%,100%': { transform: 'translateY(0px)' }, '50%': { transform: 'translateY(-10px)' } },
        drift: { '0%,100%': { transform: 'translate(0,0)' }, '50%': { transform: 'translate(8px,-10px)' } },
        shimmer: { '0%': { backgroundPosition: '0% 50%' }, '100%': { backgroundPosition: '100% 50%' } },
      },
      animation: {
        floaty: 'floaty 6s ease-in-out infinite',
        drift: 'drift 9s ease-in-out infinite',
        shimmer: 'shimmer 8s ease infinite',
      },
    },
  },
  plugins: [],
}
