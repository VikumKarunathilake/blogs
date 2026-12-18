/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./**/*.html", "./**/*.md", "!./_site/**", "!./node_modules/**"],
  theme: {
    extend: {
      colors: {
        ink: "#17211b",
        paper: "#f6f7f4",
        leaf: "#315d45",
        mist: "#edf0e9",
      },
      fontFamily: {
        sans: ["DM Sans", "system-ui", "sans-serif"],
        serif: ["Newsreader", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};
