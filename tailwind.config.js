/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx,ts,tsx}', './components/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        primary: '#7C3AED',
        'primary-dark': '#5B21B6',
        accent: '#F59E0B',
        surface: '#1A1A2E',
        card: '#16213E',
        border: '#2D2D44',
        text: {
          primary: '#FFFFFF',
          secondary: '#A0A0B8',
          muted: '#6B6B80',
        },
      },
    },
  },
  plugins: [],
};
