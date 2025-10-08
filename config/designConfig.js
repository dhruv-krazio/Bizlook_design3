// designConfig.js - central theme + motion config
module.exports = {
  colors: {
    primary: '#0ea5a4',
    secondary: '#9333ea',
    background: '#f8fafc',
    surface: '#ffffff',
    text: '#0f172a'
  },
  fonts: {
    heading: 'Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI"',
    body: 'Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI"'
  },
  radii: {
    default: '8px',
    pill: '9999px'
  },
  shadows: {
    card: '0 6px 18px rgba(15,23,42,0.08)'
  },
  spacing: {
    container: '1rem'
  },
  motion: {
    pageTransition: { type: 'spring', stiffness: 260, damping: 30 },
    hover: { scale: 1.02, transition: { duration: 0.18 } },
    fadeIn: { opacity: [0, 1], duration: 0.4 }
  }
};