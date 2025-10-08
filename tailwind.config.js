// const design = require('./config/designConfigThemeB');
const design = require('./config/designConfig');

module.exports = {
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: design.colors.primary,
        secondary: design.colors.secondary,
        bg: design.colors.background,
        surface: design.colors.surface,
      },
      fontFamily: {
        heading: design.fonts.heading.split(',').map(s=>s.trim()).map(s=>s.replace(/"/g,'')).join(' '),
        body: design.fonts.body.split(',').map(s=>s.trim()).map(s=>s.replace(/"/g,'')).join(' '),
      },
      borderRadius: {
        DEFAULT: design.radii.default.replace('px',''),
      }
    },
  },
  plugins: [],
};