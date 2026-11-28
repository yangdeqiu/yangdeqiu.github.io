/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,ts}"],
  theme: {
    extend: {
      colors: {
        'ub-orange': '#E95420',
        'ub-aubergine': '#77216F',
        'ub-cool-grey': '#333333',
        'ub-warm-grey': '#AEA79F',
      },
      fontFamily: {
        ubuntu: ['Ubuntu', 'PingFang SC', 'Microsoft YaHei', 'sans-serif'],
        mono: ['"Ubuntu Mono"', 'Consolas', 'monospace'],
      }
    },
  },
  plugins: [],
};
