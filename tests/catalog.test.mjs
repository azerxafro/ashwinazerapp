import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { ARTIST_INFO, TRACKS, ARCHIVE_ITEMS } from '../src/data/artistData.ts';
import { buildEpk } from '../src/data/epk.ts';
import { formatDuration, playableSpotifyUri, releaseDateLabel, releasePath, releaseStatus, spotifyUrl } from '../src/data/releaseUtils.ts';

test('catalog IDs and Spotify recording IDs are unique; artwork exists', () => {
  const ids = new Set();
  const uris = new Set();
  for (const track of TRACKS) {
    assert.match(track.id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(!ids.has(track.id), track.id); ids.add(track.id);
    assert.ok(track.title.trim() && track.artists.length);
    if (track.coverImage) assert.ok(existsSync('public' + track.coverImage), track.coverImage);
    for (const uri of [track.spotifyUri, ...(track.spotifyListings ?? [])].filter(Boolean)) {
      assert.ok(spotifyUrl(uri), uri);
      assert.ok(!uris.has(uri), `Duplicate Spotify URI: ${uri}`); uris.add(uri);
      if (['ALBUM', 'EP'].includes(track.type)) assert.ok(uri.startsWith('spotify:album:'), track.title);
      if (track.type === 'TRACK') assert.ok(uri.startsWith('spotify:track:'), track.title);
    }
    if (track.status === 'released') assert.ok(track.spotifyUri || track.spotifyListings?.length, track.title);
    for (const url of [track.appleMusicUrl, track.youtubeUrl, track.musicVideoUrl, track.preSaveUrl].filter(Boolean)) {
      assert.equal(new URL(url).protocol, 'https:');
      assert.notEqual(url, ARTIST_INFO.links.appleMusic);
      assert.notEqual(url, ARTIST_INFO.links.youtube);
    }
    if (track.releaseDate) assert.ok(releaseDateLabel(track));
  }
  for (const item of ARCHIVE_ITEMS) assert.ok(existsSync('public' + item.image), item.image);
});
test('recovered release cover art is present in the catalog and archive', () => {
  for (const id of ['one-side', 'destiny', 'promise']) {
    const track = TRACKS.find(t => t.id === id);
    assert.equal(track.coverImage, id === "promise" ? "/images/promise-cover-640.jpg" : `/images/${id}-cover.jpg`);
    assert.ok(existsSync('public' + track.coverImage));
    assert.ok(ARCHIVE_ITEMS.some(item => item.id === `arch-${id}` && item.image === track.coverImage));
  }
});
test('correct release identity and confirmed video stay linked', () => {
  const neram = TRACKS.find(t => t.id === 'neram');
  assert.equal(neram.spotifyUri, 'spotify:track:3MLTkpVTUFQn2vfJ6TIXeS');
  const iravin = TRACKS.find(t => t.id === 'iravin-nizhal');
  assert.equal(iravin.spotifyUri, 'spotify:track:73o0Hr3C7zQGUF0TY1kw1C');
  assert.equal(iravin.musicVideoUrl, spotifyUrl(iravin.spotifyUri));
  assert.ok(TRACKS.some(t => t.id === 'destiny'));
  assert.ok(buildEpk().includes(iravin.musicVideoUrl));
  assert.ok(buildEpk().includes(releasePath(neram)));
});
test('dates never automatically create a released state; IST boundary is used', () => {
  const track = { status: 'announced', releaseDate: '2026-11-24' };
  assert.equal(releaseStatus(track, new Date('2026-11-23T18:29:59Z')), 'announced');
  assert.equal(releaseStatus(track, new Date('2026-11-23T18:30:00Z')), 'awaiting-confirmation');
  assert.equal(releaseStatus({ ...track, status: 'released' }), 'released');
  assert.equal(releaseStatus({ ...track, status: 'archived' }), 'archived');
  assert.equal(playableSpotifyUri({ ...track, spotifyUri: TRACKS[0].spotifyUri }), undefined);
});
test('invalid or artist URIs never fall back to another recording', () => {
  assert.equal(spotifyUrl(), undefined);
  assert.equal(spotifyUrl('spotify:artist:6M1VSmwtcuwS1DnvXTGk7P'), undefined);
  assert.equal(spotifyUrl('https://evil.example/track/id'), undefined);
  assert.equal(spotifyUrl(TRACKS.find(t => t.id === 'one-side').spotifyUri, true), 'https://open.spotify.com/embed/track/4hGOmD42QWQN7xrWaCV52e');
  assert.equal(formatDuration(116160), '1:56');
});
