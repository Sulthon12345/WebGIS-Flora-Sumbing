/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./lib/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        canopy: {
          50: "#f2fbf5",
          100: "#def6e7",
          500: "#2f7d5f",
          600: "#236d52",
          700: "#1d5843",
          900: "#12312b"
        },
        ridge: {
          100: "#e7eef7",
          500: "#3f6b9a",
          700: "#25476f"
        },
        sun: {
          400: "#f2b84b",
          500: "#dd9428"
        }
      },
      boxShadow: {
        soft: "0 16px 40px rgba(18, 49, 43, 0.08)"
      }
    }
  },
  plugins: []
};
