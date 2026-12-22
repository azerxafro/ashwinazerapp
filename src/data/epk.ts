import { ARTIST_INFO, FEATURED_RELEASE, TRACKS } from './artistData.ts';
import { formatDuration, releaseDateLabel, releasePath, spotifyUrl, statusLabel } from './releaseUtils.ts';

export function buildEpk(now = new Date()): string {
  const catalog = TRACKS.map(track => {
    const data = [track.type, statusLabel(track, now), releaseDateLabel(track), formatDuration(track.durationMs)].filter(Boolean).join(' • ');
    const links = [track.spotifyUri, ...(track.spotifyListings ?? [])].flatMap(uri => spotifyUrl(uri) ?? []);
    return `- ${track.title} — ${track.artists.join(' × ')} (${data})\n  Release details: ${ARTIST_INFO.links.website}${releasePath(track)}${links.length ? '\n  Spotify: ' + links.join(' / ') : ''}${track.musicVideoUrl ? '\n  Music video: ' + track.musicVideoUrl : ''}`;
  }).join('\n');
  return `# ASHWIN AZER // OFFICIAL ELECTRONIC PRESS KIT

Artist: Ashwin Azer (${ARTIST_INFO.legalName})
Genre: ${ARTIST_INFO.genre}
Imprint: ${ARTIST_INFO.label}
Location: ${ARTIST_INFO.location}
Press: ${ARTIST_INFO.pressEmail}

## Featured release
${FEATURED_RELEASE.title} — ${statusLabel(FEATURED_RELEASE, now)}
${FEATURED_RELEASE.description}
Artists: ${FEATURED_RELEASE.artists.join(' × ')}

## Biography
${ARTIST_INFO.manifesto}

## Selected discography
${catalog}

## Artist profiles
- Spotify: ${ARTIST_INFO.links.spotify}
- Apple Music: ${ARTIST_INFO.links.appleMusic}
- YouTube: ${ARTIST_INFO.links.youtube}
- Instagram: ${ARTIST_INFO.links.instagram}

## Press & management
Management: ${ARTIST_INFO.links.managementEmail}
Website: ${ARTIST_INFO.links.website}
`;
}
