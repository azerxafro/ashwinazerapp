import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { ARTIST_INFO, TRACKS, FEATURED_RELEASE } from '../src/data/artistData.ts';
import { formatDuration, playableSpotifyUri, releaseDateLabel, releasePath, releaseStatus, spotifyUrl, statusLabel } from '../src/data/releaseUtils.ts';

const domain = ARTIST_INFO.links.website.replace(/\/$/, '');
const home = domain + '/';
const artistId = home + '#artist';
const fallbackImage = '/images/og-image.jpg';
const esc = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');
const safeJson = value => JSON.stringify(value).replaceAll('<', '\\u003c');
const artist = {
  '@type': 'Person', '@id': artistId, name: 'Ashwin Azer',
  alternateName: ARTIST_INFO.alias, jobTitle: 'Recording artist and music producer',
  url: home, image: domain + '/images/ashwin-portrait-bw.jpg',
  description: ARTIST_INFO.manifesto,
  sameAs: [ARTIST_INFO.links.spotify, ARTIST_INFO.links.appleMusic, ARTIST_INFO.links.youtube, ARTIST_INFO.links.instagram, ARTIST_INFO.links.musicbrainz],
};
const description = 'Official artist website for Ashwin Azer. Explore the music, verified Spotify releases, music videos and press kit.';
const title = 'Ashwin Azer | Official Artist Website & Discography';
const seo = ({ pageTitle, desc, canonical, image, graph, homePage = false }) => `
  <title>${esc(pageTitle)}</title>
  <meta name="description" content="${esc(desc)}" />
  <meta name="robots" content="index, follow, max-image-preview:large" />
  <link rel="canonical" href="${esc(canonical)}" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Ashwin Azer" />
  <meta property="og:url" content="${esc(canonical)}" />
  <meta property="og:title" content="${esc(pageTitle)}" />
  <meta property="og:description" content="${esc(desc)}" />
  <meta property="og:image" content="${esc(domain + image)}" />
  ${homePage ? '<meta property="og:image:width" content="1200" /><meta property="og:image:height" content="630" />' : ''}
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(pageTitle)}" />
  <meta name="twitter:description" content="${esc(desc)}" />
  <meta name="twitter:image" content="${esc(domain + image)}" />
  <script type="application/ld+json">${safeJson({ '@context': 'https://schema.org', '@graph': graph })}</script>`;

const website = { '@type': 'WebSite', '@id': home + '#website', name: 'Ashwin Azer', url: home, publisher: { '@id': artistId } };
const artistRef = name => name === 'Ashwin Azer' ? { '@id': artistId } : { '@type': 'Person', name };
const releaseSchema = track => ({
  '@type': track.type === 'ALBUM' || track.type === 'EP' ? 'MusicAlbum' : 'MusicRecording',
  '@id': domain + releasePath(track) + '#release',
  name: track.title, url: domain + releasePath(track), description: track.description,
  byArtist: track.artists.map(artistRef),
  ...(track.coverImage ? { image: domain + track.coverImage } : {}),
  ...(track.releaseDate && track.status === 'released' ? { datePublished: track.releaseDate } : {}),
  ...(track.durationMs !== undefined ? { duration: 'PT' + Math.round(track.durationMs / 1000) + 'S' } : {}),
  ...(track.spotifyUri && track.status === 'released' ? { sameAs: spotifyUrl(track.spotifyUri) } : {}),
  ...(track.isrc ? { isrcCode: track.isrc } : {}),
});
const nav = `<nav><a href="/">Ashwin Azer</a> · <a href="/#02-vault">Discography</a> · <a href="/#05-transmissions">Contact</a></nav>`;
const catalog = `<main style="max-width:960px;margin:4rem auto;padding:1.5rem"><h1>Ashwin Azer</h1><p>${esc(ARTIST_INFO.manifesto)}</p><h2>Featured release</h2><p><a href="${releasePath(FEATURED_RELEASE)}">${esc(FEATURED_RELEASE.title)}</a> — ${esc(statusLabel(FEATURED_RELEASE))}</p><h2>Discography</h2><ul>${TRACKS.map(track => `<li><a href="${releasePath(track)}">${esc(track.title)}</a> — ${esc(track.artists.join(' × '))} · ${esc(statusLabel(track))}</li>`).join('')}</ul><a href="${esc(ARTIST_INFO.links.spotify)}">Ashwin Azer on Spotify</a></main>`;
const index = readFileSync('dist/index.html', 'utf8');
if (!index.includes('<!-- SEO:START -->') || !index.includes('<!-- CATALOG:START -->')) throw new Error('Missing SEO template markers');
writeFileSync('dist/index.html', index
  .replace(/<!-- SEO:START -->[\s\S]*?<!-- SEO:END -->/, () => seo({ pageTitle: title, desc: description, canonical: home, image: fallbackImage, graph: [artist, website], homePage: true }))
  .replace(/<!-- CATALOG:START -->[\s\S]*?<!-- CATALOG:END -->/, () => catalog));

const styles = `*{box-sizing:border-box}body{margin:0;overflow-wrap:anywhere;background:#eeff00;color:#090909;font:16px/1.65 system-ui,sans-serif}a{color:inherit}a:focus-visible{outline:3px solid #7b2cbf;outline-offset:4px}nav,main,footer{max-width:900px;margin:auto;padding:24px}nav{font-weight:800;border-bottom:3px solid #090909}main{margin:24px auto}.sheet{background:#f7f7f2;border:4px solid #090909;box-shadow:8px 8px #7b2cbf;padding:clamp(18px,4vw,36px)}h1{font-size:clamp(2rem,6vw,4rem);line-height:1.05;margin:16px 0;overflow-wrap:anywhere}.layout{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.5fr);gap:24px}.layout>*{min-width:0}.cover{width:100%;aspect-ratio:1;object-fit:cover;border:3px solid #090909;background:#090909;color:#eeff00;display:grid;place-items:center;font-weight:900;overflow-wrap:anywhere;padding:0}span.cover{padding:20px}.status{font:700 .85rem monospace;background:#090909;color:#eeff00;display:inline-block;padding:6px 10px}.links{display:flex;flex-wrap:wrap;gap:12px;margin:18px 0}.links a{display:inline-block;background:#090909;color:#eeff00;border:2px solid #090909;padding:9px 13px;font-weight:700}.links a.watch{background:#7b2cbf;color:white}iframe{width:100%;border:0;margin-top:16px}footer{font-size:.9rem}@media(max-width:640px){.layout{grid-template-columns:minmax(0,1fr);gap:16px}.cover{max-width:360px;margin-inline:auto}nav,main,footer{padding:14px}.sheet{padding:14px;box-shadow:5px 5px #7b2cbf}main{margin:12px auto}iframe{max-width:100%}}`;
const pageLinks = track => {
  const direct = track.status === 'released' ? spotifyUrl(track.spotifyUri) : undefined;
  const links = [
    direct && [direct, 'Open on Spotify', ''],
    track.musicVideoUrl && [track.musicVideoUrl, 'Watch music video on Spotify', 'watch'],
    track.appleMusicUrl && [track.appleMusicUrl, 'Apple Music release', ''],
    track.youtubeUrl && [track.youtubeUrl, 'YouTube release', ''],
    releaseStatus(track) === 'pre-save' && track.preSaveUrl && [track.preSaveUrl, 'Pre-save', ''],
    ...(track.status === 'released' ? (track.spotifyListings ?? []).map((uri, i) => [spotifyUrl(uri), 'Spotify listing ' + (i + 1), '']) : [])
  ].filter(Boolean);
  return links.map(([url, label, cls]) => `<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`).join('');
};
for (const track of TRACKS) {
  const canonical = domain + releasePath(track);
  const desc = `${track.title} — ${track.artists.join(' × ')}. ${statusLabel(track)}. ${track.description}`;
  const pageTitle = `${track.title} | Ashwin Azer`;
  const embed = spotifyUrl(playableSpotifyUri(track), true);
  const details = [track.type, releaseDateLabel(track), formatDuration(track.durationMs), track.collection].filter(Boolean).join(' · ');
  const cover = track.coverImage ? `<img class="cover" src="${esc(track.coverImage)}" alt="${esc(track.title)} artwork">` : `<span class="cover">${esc(track.title)}</span>`;
  const content = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#eeff00"><link rel="icon" href="/favicon-32x32.png" type="image/png">${seo({ pageTitle, desc, canonical, image: track.coverImage ?? fallbackImage, graph: [artist, releaseSchema(track), { '@type': 'WebPage', '@id': canonical, url: canonical, name: pageTitle, mainEntity: { '@id': canonical + '#release' } }] })}<style>${styles}</style></head><body>${nav}<main><article class="sheet"><div class="layout">${cover}<div><span class="status">${esc(statusLabel(track))}</span><h1>${esc(track.title)}</h1><p><strong>${esc(track.artists.join(' × '))}</strong></p><p>${esc(details)}</p><p>${esc(track.description)}</p><div class="links">${pageLinks(track)}</div>${embed ? `<iframe title="${esc(track.title)} — Spotify player" src="${esc(embed)}" height="${track.type === 'ALBUM' ? 352 : 152}" loading="lazy" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" allowfullscreen></iframe>` : ''}<p><a href="${esc(ARTIST_INFO.links.spotify)}">Ashwin Azer on Spotify</a></p></div></div></article></main><footer><a href="/#02-vault">← Back to all releases</a></footer></body></html>`;
  const directory = 'dist' + releasePath(track);
  mkdirSync(directory, { recursive: true });
  writeFileSync(directory + 'index.html', content);
}
const sitemap = [`<url><loc>${home}</loc></url>`, ...TRACKS.map(track => `<url><loc>${esc(domain + releasePath(track))}</loc>${track.coverImage ? `<image:image><image:loc>${esc(domain + track.coverImage)}</image:loc></image:image>` : ''}</url>`)];
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${sitemap.join('\n')}\n</urlset>\n`);
console.log(`Generated ${TRACKS.length} indexable release pages and sitemap.`);
