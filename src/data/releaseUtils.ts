import type { Track, ReleaseStatus } from '../types/index.ts';

const spotifyPattern = /^spotify:(track|album):([A-Za-z0-9]{22})$/;

export function spotifyUrl(uri?: string, embed = false): string | undefined {
  const match = uri?.match(spotifyPattern);
  if (!match) return undefined;
  return `https://open.spotify.com/${embed ? 'embed/' : ''}${match[1]}/${match[2]}`;
}

export function indiaDate(now = new Date()): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit'
  }).formatToParts(now);
  return ['year', 'month', 'day'].map(key => parts.find(part => part.type === key)?.value).join('-');
}

export function releaseStatus(track: Track, now = new Date()): ReleaseStatus {
  if (track.status === 'released' || track.status === 'archived') return track.status;
  const due = track.releaseDate ?? track.announcedDate;
  // Crossing an announced date never proves that a release actually arrived.
  if (due && due <= indiaDate(now)) return 'awaiting-confirmation';
  return track.status;
}

export const statusLabel = (track: Track, now = new Date()): string => ({
  announced: 'Announced',
  'pre-save': 'Pre-save',
  released: 'Released',
  'awaiting-confirmation': 'Awaiting confirmation',
  archived: 'Archived'
})[releaseStatus(track, now)];

export function releaseDateLabel(track: Track): string | undefined {
  if (!track.releaseDate) return undefined;
  return new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'medium', timeZone: 'UTC'
  }).format(new Date(`${track.releaseDate}T00:00:00Z`));
}

export function formatDuration(ms?: number): string | undefined {
  if (ms === undefined) return undefined;
  const seconds = Math.round(ms / 1000);
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}

export function releasePath(track: Track): string {
  return `/music/${track.id}/`;
}

export function playableSpotifyUri(track: Track): string | undefined {
  return track.status === 'released' && spotifyUrl(track.spotifyUri) ? track.spotifyUri : undefined;
}
