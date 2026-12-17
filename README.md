# ASHWIN AZER — Official Artist Website

A dark, editorial artist website for Ashwin Azer, built around the AZER concept: **One Source. Infinite Frequencies.** Its creative language blends singularity, oneness, orbital forms, and the recurring number 369.

## Experience
- Hero transmission with oversized typography, animated orbital 369 core, India-time clock, and music CTA.
- The Monad: introduction to the artistic concept.
- Frequencies: The Sound, The Signal, and The Circle.
- Sound archive linking to selected releases.
- AZER Manifesto and community sign-up interaction.
- Responsive mobile navigation, reduced-motion support, keyboard focus styling.
- Preserved Cloudflare Worker discovery endpoints: `/llms.txt`, `/index.json`, Markdown artist pages, `/robots.txt`, and JSON-LD.

## Stack
React 19 + TypeScript, Vite 7, Cloudflare Workers/static assets, Workers AI + KV for machine-readable discovery pages.

## Local development
```bash
npm install
npm run dev
npm run build
npm test
```

## Deploy
Confirm the existing KV namespace and Workers AI binding are active for the target Cloudflare account, then run `npm run deploy`.

## Final content checklist
1. Replace temporary Unsplash images with approved artist photos and final cover artwork.
2. Replace Spotify search results with verified direct release URLs.
3. Official Instagram and YouTube links are set in the footer; verify these profile destinations.
4. The AZER Circle form currently opens a prefilled email draft. Connect a newsletter provider to store subscriptions.
5. Replace the placeholder canonical domain `ashwinazer.com` once the production domain is confirmed.

## Design language
Charcoal black, warm white, acid-lime accents; Space Grotesk display typography and DM Mono metadata; orbital animation and subtle film grain; recurring 3 / 6 / 9 motifs.

Built for the AZER universe. Many forms. One source.