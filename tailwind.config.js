/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        nescac: {
          blue: '#1a3a52',
          orange: '#ff6b35',
          gold: '#ffd60a',
        }
      }
    },
  },
  plugins: [],
}
