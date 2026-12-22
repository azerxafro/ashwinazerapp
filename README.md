# Ashwin Azer — official artist portal

Vite + React + TypeScript, with the existing punk-zine visual identity and Spotify embeds.

## Run and validate

Use Node 22.18+.

```bash
npm ci
npm run dev
npm run lint
npm run typecheck
npm test
npm run build
npm run test:dist
npm run preview
```

The production build generates an individual HTML page under `dist/music/<id>/` for each release, a crawlable homepage catalog, unique titles/canonical URLs/JSON-LD and `dist/sitemap.xml`. Use the production preview to test these routes locally; the Vite development server does not generate standalone release pages. Deploy the entire `dist` directory.

## Update the release catalog

Edit `src/data/artistData.ts`. This is the source of truth for the homepage, Vault, archive, EPK, release pages and structured data.

- Use exact recording/album Spotify IDs (not an artist profile or another song).
- Add release-specific Apple Music/YouTube URLs, ISRC/UPC, dates and artwork only after confirming them. Any missing data is omitted; an announced date is separate from verified release date.
- Store dates in ISO format (`YYYY-MM-DD`). Use status `announced`, `pre-save`, `awaiting-confirmation`, `released`, or `archived`. An expired scheduled date is not proof of release.
- A direct music-video link may be provided as `musicVideoUrl` (Spotify may show only audio in its embed; the external link opens the official listing).
- `source` and `verifiedOn` identify metadata provenance. Existing listed Spotify recordings and artist credits were checked against Spotify on December 22, 2026; Iravin Nizhal's video destination was supplied by the artist. Distributor dates and identifiers were not supplied.

GitHub Actions runs lint, types, catalog tests, production build and built-output tests. Before publishing, check the production domain and redirects, Search Console URL inspection, and Spotify playback on mobile and desktop.
