/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brandRed: "#e63946",
        brandGreen: "#2a9d8f",
        brandYellow: "#f4a261",
        brandWhite: "#ffffff",
      },
    },
  },
  plugins: [],
};
