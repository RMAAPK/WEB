# NEXIS-4

Static site for `nexis4.rmaa.pk`, built with React Native Web and Vite. The page lives in `src/App.jsx`; `index.html` is the browser entry point. Web anchors and landmarks preserve keyboard navigation and shareable section links.

Use Node 22.12+ (or Node 20.19+).

- `npm ci` — install the locked dependencies.
- `npm run dev` — start local development.
- `npm run build` — generate `dist/`. Publish that folder's contents to the subdomain web root. No app server is needed.
- `npm run preview` — serve the production build locally.
- `npm run demo` — generate a standalone HTML preview of the compiled React Native Web app.

## Local production preview

Run `npm run build`, then `npm start`. Open `http://127.0.0.1:4173/` on the machine running the preview.

## Deploy to Vercel

Import the `RMAAPK/WEB` repository and set the project's **Root Directory** to `nexis4` so Vercel reads this folder's `vercel.json`. The configuration installs the locked dependencies and publishes `dist/` as a static site. Add `nexis4.rmaa.pk` under **Settings → Domains** and follow the DNS instructions Vercel shows. No environment variables or server process are needed.
