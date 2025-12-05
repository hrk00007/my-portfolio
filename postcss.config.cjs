// postcss.config.cjs
module.exports = {
  plugins: {
    '@tailwindcss/postcss': {}, // <- use this adapter package
    autoprefixer: {},
  },
}
