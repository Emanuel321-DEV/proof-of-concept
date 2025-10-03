/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
  // Configuração para evitar conflitos com Angular Material
  corePlugins: {
    preflight: false,
  },
  prefix: 'tw-',
  important: true,
}