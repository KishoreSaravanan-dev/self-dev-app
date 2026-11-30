# ASTRA — Self Development App

A React and Vite productivity experience with an ASTRA-inspired visual system. The app combines a welcome flow, dashboard, client-side state store, animated UI, and a curated dark/crimson asset library.

## Tech stack

- React 19 and TypeScript
- Vite and Tailwind CSS
- Zustand state management
- Framer Motion
- React Three Fiber / Three.js

## Run locally

```bash
npm install
npm run dev
```

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Starts the Vite development server |
| `npm run build` | Type-checks and builds the production bundle |
| `npm run lint` | Runs Oxlint |
| `npm run preview` | Previews the production build |

## Structure

- `src/pages/` — welcome and dashboard screens
- `src/components/` — layout and glass UI components
- `src/store/` — application state
- `assets/` and `public/` — branding, iconography, background, and reference media
- `legacy/` — earlier implementation assets retained for reference
