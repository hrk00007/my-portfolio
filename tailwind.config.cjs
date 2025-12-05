// tailwind.config.cjs
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{ts,tsx,js,jsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        bg: '#0b0b0b',
        surface: '#121212',
        card: '#1b1b1b',
        accent: '#ffd36e',
        muted: '#9b9b9b'
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem'
      },
      boxShadow: {
        'soft-lg': '0 10px 30px rgba(0,0,0,0.6)',
        'soft-md': '0 6px 18px rgba(0,0,0,0.55)'
      }
    }
  },
  plugins: []
}
