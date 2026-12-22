export type ReleaseStatus = 'announced' | 'pre-save' | 'released' | 'awaiting-confirmation' | 'archived';

export interface Track {
  id: string;
  title: string;
  type: 'ALBUM' | 'EP' | 'SINGLE' | 'TRACK';
  status: ReleaseStatus;
  artists: string[];
  description: string;
  source: 'spotify' | 'artist' | 'distributor';
  verifiedOn?: string;
  releaseDate?: string;
  announcedDate?: string;
  collection?: string;
  coverImage?: string;
  spotifyUri?: string;
  spotifyListings?: string[];
  appleMusicUrl?: string;
  youtubeUrl?: string;
  musicVideoUrl?: string;
  preSaveUrl?: string;
  durationMs?: number;
  isrc?: string;
  upc?: string;
}

export interface ArchiveItem {
  id: string;
  title: string;
  type: 'MUSIC VIDEO' | 'COVER ART' | 'STUDIO ARCHIVE' | 'PRESS CLIP';
  year: string;
  image: string;
  caption: string;
  aspect: 'square' | 'portrait' | 'landscape';
  videoUrl?: string;
  tag: string;
}
