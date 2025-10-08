# Biz Lookup - Frontend (Next.js + Tailwind + Framer Motion)

This scaffold provides a modular frontend for a Biz-Lookup style platform.

Key features:
- Next.js (JavaScript)
- Tailwind CSS
- Framer Motion for animations
- designConfig.js for theme customization
- Reusable component library
- Mock data in `data/`

Quick start

```bash
npm install
npm run dev
```

To switch themes, edit `config/designConfig.js`.

Development notes

- Dev server: `npm run dev -- --port 3003` (or omit port to use default)
- Build: `npm run build` then `npm run start` to serve the production build
- Theme: `config/designConfig.js` controls colors, fonts, radii, shadows and motion presets. Replace or create new files like `config/designConfig.dark.js` and swap the require in `tailwind.config.js` and components to test different themes.

Next steps / Suggestions

- Add unit tests for core components (Jest/Testing Library)
- Wire an API for real company data and replace `data/mockCompanies.js`
- Add auth (NextAuth) and persist user dashboard data

License

MIT
