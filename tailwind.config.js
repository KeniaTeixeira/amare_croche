/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
        colors: {
          botao: {
            DEFAULT: '#EC7C1A',
            hover: '#d86f14',
          },
          fundo: '#B9B9B9',
          marromfim: '#755D48',
        },
        fontFamily: {
        lato: ['Lato', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
