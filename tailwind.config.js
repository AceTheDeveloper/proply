/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: [
    "./src/app/**/*.{tsx,ts,jsx,js}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#236BFE",
          secondary: "#1F2029",
          muted: "#797979",
          light: "#EDEDED",
        },
      },
    },
  },
  plugins: [],
};
