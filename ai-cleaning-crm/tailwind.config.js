/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  
  theme: { extend: {
   fontFamily: {
        ibm: ["IBM Plex Sans", "sans-serif"],
        grotesk: ["Space Grotesk", "sans-serif"],
        // optional: make IBM Plex Sans your default sans
        sans: ["IBM Plex Sans", "ui-sans-serif", "system-ui", "sans-serif"],
      },
  } },
  plugins: [],
}
