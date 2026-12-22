import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { ARTIST_INFO, TRACKS } from '../src/data/artistData.ts';
import { releasePath, spotifyUrl } from '../src/data/releaseUtils.ts';

const read = path => readFileSync('dist/' + path, 'utf8');
const schema = html => JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
test('homepage and all release pages have distinct canonicals, parseable schema, and real sitemap URLs', () => {
  const home = read('index.html');
  const sitemap = read('sitemap.xml');
  assert.ok(!sitemap.includes('/#'));
  assert.ok(!home.includes('onSpotifyIframeApiReady'));
  assert.equal(schema(home)['@graph'][0]['@type'], 'Person');
  assert.ok(read('robots.txt').includes('Sitemap: ' + ARTIST_INFO.links.website + '/sitemap.xml'));
  for (const track of TRACKS) {
    const path = releasePath(track);
    const canonical = ARTIST_INFO.links.website + path;
    const page = read(path.slice(1) + 'index.html');
    assert.ok(home.includes('href="' + path + '"'));
    assert.ok(sitemap.includes('<loc>' + canonical + '</loc>'));
    assert.ok(page.includes('rel="canonical" href="' + canonical + '"'));
    assert.equal(schema(page)['@graph'][1].name, track.title);
    if (track.spotifyUri) assert.ok(page.includes(spotifyUrl(track.spotifyUri)));
    if (track.musicVideoUrl) assert.ok(page.includes('Watch music video on Spotify'));
    if (track.coverImage) assert.ok(existsSync('dist' + track.coverImage));
  }
});
