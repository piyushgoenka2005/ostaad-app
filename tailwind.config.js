/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        cream: '#FAF8F4',
        sand: '#F3EFE6',
        borderWarm: '#E3DDD1',
        navy: '#1B3147',
        terracotta: '#B55B33',
        ink: '#1A1D21',
        muted: '#666B70',
        sageBg: '#E6F0DF',
        sageText: '#3A6B35',
      },
    },
  },
  plugins: [],
};
