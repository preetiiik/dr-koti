# Koti Ayurvedalaya – React website

React 18 + Vite version of the Koti Ayurvedalaya site (same design, animations and content as the original HTML build).

## Run

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the production build
```

## Before going live – clinic details

Open `src/config/clinic.js` and fill in:

| Key | Example |
| --- | --- |
| `phone` | `"+91 98765 43210"` |
| `whatsapp` | `"919876543210"` (country code + number, digits only). Appointment requests are sent here |
| `address` | full clinic address near Google Road |
| `hours` | `"Mon–Sat: 9:30 AM – 7:00 PM"` |
| `mapsQuery` | address or clinic name for the map and "Get Directions" |
| `instagram` / `facebook` | page links |
| `splashMs`, `popupDelayMs` | splash duration and appointment pop-up delay (ms) |

Phone, address, hours, map, call and WhatsApp buttons update everywhere automatically.

## Photos / video

- Doctor photo: in `src/components/About.jsx`, replace the `photo-slot` div with an `<img>` (put the file in `src/assets/` and import it).
- Video: in `src/components/Learn.jsx`, replace the `video__slot` contents with a YouTube/Instagram embed.

## Logo and colours

- `src/assets/logo.png`, `src/assets/logo-light.png`, `public/favicon.png`: replace using the same names.
- Colour variables are at the top of `src/index.css`.

## Structure

```
src/
  App.jsx                 splash, modal state, parallax
  config/clinic.js        clinic settings
  data/services.js        services, tabs, concerns
  hooks/                  useReveal, useTilt, useMedia
  components/             one file per section + AppointmentModal, Header, Footer...
  index.css               original stylesheet
```

## Hosting

Run `npm run build` and upload the `dist/` folder to Netlify, Vercel, GitHub Pages, Hostinger, etc.
