/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'bg-primary': '#0b0d12',
        'bg-elevated': '#12151c',
        surface: '#161a22',
        border: '#2a3140',
        'text-primary': '#f4f5f7',
        'text-muted': '#9aa3b2',
        accent: '#3b82f6',
        'accent-hover': '#2563eb',
        // Legacy aliases (older pages)
        'text-light': '#f4f5f7',
        'text-dark': '#3b82f6',
        button: '#3b82f6',
        'button-hover': '#2563eb',
        'bg-dark': '#0b0d12',
        'bg-light': '#12151c',
        footer: '#3b82f6',
        'assest-1': '#f4f5f7',
        'assest-2': '#9aa3b2',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        roboto: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};