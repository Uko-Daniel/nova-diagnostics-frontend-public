// postcss.config.js
export default {
  plugins: {
    // Notice we're using the new PostCSS package, not `tailwindcss` directly
    '@tailwindcss/postcss': {},
    autoprefixer: {},
  }
}
