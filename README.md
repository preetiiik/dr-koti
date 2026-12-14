# Koti Ayurvedalaya

React 18 and Vite website for Koti Ayurvedalaya.

## Development

```sh
npm install
npm run dev
npm run build
npm run preview
```

The production build is written to `dist/`.

## Clinic details

Edit `src/config/clinic.js` to update the address, primary and secondary phone numbers, clinic hours, map query, WhatsApp number, and social links. Contact details update across the website automatically.

The WhatsApp setting requires the country code and number, using digits only. Set it before accepting appointment requests through WhatsApp.

`popupDelayMs` controls the automatic appointment popup delay from each page load. `splashMs` controls the opening splash duration. Both values are in milliseconds.

## Content and images

- Service cards, age-group filters, and booking concerns: `src/data/services.js`.
- Service images and hero artwork: `public/images/`.
- Main logo and favicon: `src/assets/koti-ayurvedalaya-logo.png`.
- Navbar portrait: `src/assets/nav-portrait-logo.png`.
- Section backgrounds: `src/assets/`.
- Doctor video placeholder: `src/components/Learn.jsx`.

The mobile services list initially shows three cards and reveals the rest through View more.

## Languages and styles

English is the default. Kannada and Hindi translations are in `src/i18n/translations.json`. The language selector remembers the visitor's choice.

Theme colours, responsive layouts, spacing, and animations are in `src/index.css`.

## Deployment

Run `npm run build` and deploy the contents of `dist/` to your static hosting provider.
"# dr-koti" 
