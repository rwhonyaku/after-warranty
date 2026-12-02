# After-Warranty.com

After-Warranty.com is an independent consumer reference for repair, parts, costs, and replacement decisions after manufacturer warranty coverage ends.

## Local development

Use Node.js 24 to match the production runtime and install dependencies from the committed npm lockfile.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Run `npm run lint` and `npm run build` before releasing changes. Use `npm start` to serve the production build locally.

## Content and routing

- `app/page.tsx` is the homepage. Brand hubs and regional guides live under `app/<brand>/`.
- `components/` contains shared layouts, source lists, and decision-guidance components.
- `app/sitemap.ts` and `app/robots.ts` control search discovery. The canonical base URL is set in `app/layout.tsx`.
- `AGENTS.md` documents editorial standards and the intended purpose of each page type.

## Production and ownership handoff

The site is deployed to Vercel at https://after-warranty.com. The repository's production branch is `master`.

For a transfer, confirm buyer access to the GitHub repository, Vercel project, domain registrar and DNS, and Google Search Console property. Inventory production environment settings and connected services in their respective dashboards. After transfer, confirm a successful deployment, the custom domain and HTTPS, and access to search performance history.
