/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        body: ['Inter', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      colors: {
        surkio: {
          obsidian: '#050811',
          navy: '#0B1221',
          slate: '#111C33',
          blue: '#0078FF',
          royal: '#0A47C2',
          sky: '#00B4FF',
          lime: '#86E41D',
          emerald: '#16B85C',
        },
      },
      boxShadow: {
        glowBlue: '0 10px 30px -10px rgba(0, 120, 255, 0.45)',
        glowLime: '0 10px 30px -10px rgba(134, 228, 29, 0.4)',
        card: '0 4px 24px -4px rgba(11, 18, 33, 0.08)',
        cardHover: '0 16px 40px -8px rgba(0, 120, 255, 0.16)',
      },
    },
  },
  plugins: [],
};
