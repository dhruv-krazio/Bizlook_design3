// Central theme + layout overrides for Theme B
module.exports = {
colors: {
primary: '#dc2626', // red
secondary: '#2563eb', // blue
background: '#f9fafb', // very light gray
surface: '#ffffff',
text: '#1f2937'
},
fonts: {
heading: 'Poppins, ui-sans-serif, system-ui, -apple-system, "Segoe UI"',
body: 'Lato, ui-sans-serif, system-ui, -apple-system, "Segoe UI"'
},
radii: {
default: '16px',
pill: '9999px'
},
shadows: {
card: '0 10px 24px rgba(0,0,0,0.08)'
},
spacing: {
container: '2rem',
section: '4rem',
cardGap: '2rem'
},
motion: {
pageTransition: { type: 'tween', ease: 'easeOut', duration: 0.6 },
hover: { scale: 1.1, rotate: 1, transition: { duration: 0.4 } },
fadeIn: { opacity: [0, 1], y: [20, 0], duration: 0.6 }
},
layoutOverrides: {
home: {
hero: 'split-left-image',
keyStats: 'horizontal-row',
howItWorks: 'vertical-timeline',
featuredCountries: 'carousel',
testimonials: 'overlapping-cards',
footer: 'dark-minimal'
},
searchResults: {
filters: 'horizontal-topbar',
resultCards: 'tall-visual',
sortingDropdown: true,
pagination: 'infinite-fade'
},
companyDetail: {
summaryPanel: 'left-panel',
tabsPanel: 'right-panel',
officers: 'horizontal-scroll',
relatedCompanies: 'bottom-slider',
purchaseCTA: 'sticky-right'
},
pricing: {
cards: 'diagonal-stack',
featureComparison: 'accordion',
ctaButton: 'floating-bottom'
},
checkout: {
progressBar: 'multi-step-horizontal',
cardStyle: 'rounded-drop-shadow',
}}};