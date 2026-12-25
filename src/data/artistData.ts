import type { Track, ArchiveItem } from '../types/index.ts';
import { statusLabel } from './releaseUtils.ts';

export const ARTIST_INFO = {
  name: 'ASHWIN AZER',
  legalName: 'Ashwin Ramesh',
  alias: 'Lucid ASH',
  genre: 'Contemporary R&B // Melodic Hip-Hop // Alternative R&B',
  era: 'NERAM & THE AZER ERA',
  label: 'Monadelta Productions',
  status: 'ACTIVE // BROADCASTING ON SPOTIFY',
  location: 'Coimbatore, India // Global',
  coordinates: '11.0168° N, 76.9558° E',
  pressEmail: 'ashwinazer@gmail.com',
  manifesto: `Music is more than sound for Ashwin Azer—it's a destiny. Merging contemporary R&B with melodic hip-hop cadence, Azer crafts music exploring the friction and euphoria of modern life. His approach blends cultural roots with a modern edge.`,
  accolades: [
    'WallMag Rap Awards 2026 — Top 250 Creator Nominee',
    'Founder & Principal Sound Architect at Monadelta Productions'
  ],
  links: {
    spotify: 'https://open.spotify.com/artist/6M1VSmwtcuwS1DnvXTGk7P',
    spotifyAlt: 'https://open.spotify.com/artist/5aHEYAeQkjg7DT1CiH6l3t',
    appleMusic: 'https://music.apple.com/artist/1497428225',
    youtube: 'https://www.youtube.com/@ashwinazer',
    youtubeChannel: 'https://www.youtube.com/channel/UCS3YwBzcmC2rODzIMLdHSjA',
    instagram: 'https://instagram.com/theashwinazer',
    musicbrainz: 'https://musicbrainz.org/artist/b43aaeda-d79e-4711-b242-feebf44c76fb',
    website: 'https://ashwinazer.rocks',
    contactEmail: 'ashwinazer@gmail.com',
    managementEmail: 'contact@monadelta.me'
  }
};


// Spotify identities, credits and track durations checked on 2026-12-22.
// Distributor-only fields (exact dates, ISRC/UPC, store links) are omitted until supplied.
export const TRACKS: Track[] = [
  {
    "id": "kanni-theevu-ponnu",
    "coverImage": "/images/kanni-theevu-ponnu-cover.jpg",
    "title": "Kanni Theevu Ponnu",
    "type": "SINGLE",
    "status": "released",
    "artists": ["Ashwin Azer", "Wa’Cali"],
    "description": "Kanni Theevu Ponnu by Ashwin Azer x Wa’Cali, released 26 December 2026.",
    "spotifyUri": "spotify:album:0WNqhbPVK6DTMTU7l3DnTZ",
    "source": "spotify",
    "verifiedOn": "2026-12-26"
  },
  {
    "id": "mannichupiya-subithra",
    "coverImage": "/images/mannichupiya-cover.jpg",
    "title": "Mannichupiya? (Subithra)",
    "type": "SINGLE",
    "status": "released",
    "artists": ["Lucid ASH", "Ashwin Azer"],
    "description": "Tamil Hip-Hop/Rap single by Lucid ASH featuring Ashwin Azer. ISRC INN2I2673982, UPC 8909571364592, Ace Record House / MonaDelta Productions.",
    "spotifyUri": "spotify:track:5buM9eTBVTKz54kL3ub07S",
    "source": "spotify",
    "verifiedOn": "2026-12-26",
    "durationMs": 155000
  },
  {
    "id": "mannichupiya",
    "coverImage": "/images/mannichupiya-cover.jpg",
    "title": "Mannichupiya?",
    "type": "SINGLE",
    "status": "released",
    "artists": ["Lucid ASH"],
    "description": "Tamil Hip-Hop/Rap single by Lucid ASH. ISRC INN2I2673978, UPC 8909571364554, Ace Record House / MonaDelta Productions.",
    "spotifyUri": "spotify:track:736HkEIL64VpPYdINeUH3q",
    "source": "spotify",
    "verifiedOn": "2026-12-26",
    "durationMs": 155000
  },
  {
    "id": "one-side",
    "coverImage": "/images/one-side-cover.jpg",
    "title": "One Side Nee One Side Naan",
    "type": "SINGLE",
    "status": "released",
    "artists": [
      "Lucid ASH",
      "Ashwin Azer"
    ],
    "description": "A collaboration by Lucid ASH and Ashwin Azer.",
    "spotifyUri": "spotify:track:4hGOmD42QWQN7xrWaCV52e",
    "source": "spotify",
    "verifiedOn": "2026-12-22",
    "durationMs": 180000
  },
  {
    "id": "neram",
    "title": "Neram",
    "type": "SINGLE",
    "status": "released",
    "artists": [
      "Ashwin Azer",
      "Reymen Rodericks",
      "Havoc Surya"
    ],
    "description": "The first song Ashwin Azer composed, written while he was in 10th grade in Coimbatore, India.",
    "spotifyUri": "spotify:track:3MLTkpVTUFQn2vfJ6TIXeS",
    "source": "spotify",
    "verifiedOn": "2026-12-22",
    "durationMs": 158555,
    "coverImage": "/images/neram-cover.jpg",
    "announcedDate": "2026-11-24"
  },
  {
    "id": "promise",
    "title": "Promise",
    "type": "SINGLE",
    "status": "released",
    "artists": [
      "Ashwin Azer",
      "Ashlesha"
    ],
    "description": "A collaboration by Ashwin Azer and Ashlesha.",
    "spotifyUri": "spotify:track:5WwqvvhmMkYcVDvCw3QCWF",
    "source": "spotify",
    "verifiedOn": "2026-12-22",
    "durationMs": 134955,
    "coverImage": "/images/promise-cover-640.jpg"
  },
  {
    "id": "iravin-nizhal",
    "title": "Iravin Nizhal",
    "type": "SINGLE",
    "status": "released",
    "artists": [
      "Ashwin Azer"
    ],
    "description": "Iravin Nizhal by Ashwin Azer, with an official music video on Spotify.",
    "spotifyUri": "spotify:track:73o0Hr3C7zQGUF0TY1kw1C",
    "musicVideoUrl": "https://open.spotify.com/track/73o0Hr3C7zQGUF0TY1kw1C",
    "durationMs": 116160,
    "source": "spotify",
    "verifiedOn": "2026-12-22",
    "coverImage": "/images/iravin-nizhal-cover.jpg"
  },
  {
    "id": "27club",
    "title": "27club",
    "type": "TRACK",
    "status": "released",
    "artists": [
      "Ashwin Azer"
    ],
    "description": "A track from The Azer (Vol.2).",
    "spotifyUri": "spotify:track:3ZdkyAPaVISRuPCFCC5FJf",
    "source": "spotify",
    "verifiedOn": "2026-12-22",
    "collection": "The Azer (Vol.2)",
    "durationMs": 170496,
    "coverImage": "/images/27club-cover.jpg"
  },
  {
    "id": "maserati",
    "title": "MASERATI - Radio edit",
    "type": "TRACK",
    "status": "released",
    "artists": [
      "Ashwin Azer"
    ],
    "description": "Radio edit from The Azer (Vol.2).",
    "spotifyUri": "spotify:track:4xQNc3hCGMUkYEn9arrIgX",
    "source": "spotify",
    "verifiedOn": "2026-12-22",
    "collection": "The Azer (Vol.2)",
    "durationMs": 239854,
    "coverImage": "/images/maserati-cover.jpg"
  },
  {
    "id": "nee-dhan-en-beat",
    "title": "Neethaan en beat",
    "type": "TRACK",
    "status": "released",
    "artists": [
      "Ashwin Azer",
      "Wynn Zariah"
    ],
    "description": "A collaboration by Ashwin Azer and Wynn Zariah.",
    "spotifyUri": "spotify:track:0erWFHFEj4wOeOG5gg7Cu5",
    "source": "spotify",
    "verifiedOn": "2026-12-22",
    "collection": "The Azer (Vol.2)",
    "durationMs": 201522,
    "coverImage": "/images/nee-dhan-en-beat-cover.jpg"
  },
  {
    "id": "the-azer-vol2",
    "title": "The Azer (Vol.2)",
    "type": "ALBUM",
    "status": "released",
    "artists": [
      "Ashwin Azer"
    ],
    "description": "An album by Ashwin Azer.",
    "spotifyUri": "spotify:album:3Py11nFq6mHTt4QJrKdMj8",
    "source": "spotify",
    "verifiedOn": "2026-12-22",
    "coverImage": "/images/the-azer-vol2-cover.jpg"
  },
  {
    "id": "ashlesha",
    "title": "Ashlesha",
    "type": "TRACK",
    "status": "released",
    "artists": [
      "Ashwin Azer",
      "Ashlesha"
    ],
    "description": "A track from Legends and Lovers (Deluxe edition).",
    "spotifyUri": "spotify:track:5LmzmhAhFyOsATupi3pvJ9",
    "source": "spotify",
    "verifiedOn": "2026-12-22",
    "collection": "Legends and Lovers (Deluxe edition)",
    "durationMs": 69750,
    "coverImage": "/images/ashlesha-cover.jpg"
  },
  {
    "id": "illuminaty",
    "title": "Illuminaty",
    "type": "TRACK",
    "status": "released",
    "artists": [
      "Wa’Cali",
      "Ashwin Azer"
    ],
    "description": "A collaboration by Wa’Cali and Ashwin Azer.",
    "spotifyUri": "spotify:track:2mnVREVjYy8QD7LCLuegKO",
    "source": "spotify",
    "verifiedOn": "2026-12-22",
    "collection": "The Azer (Vol.2)",
    "durationMs": 67008,
    "coverImage": "/images/illuminaty-cover.jpg"
  },
  {
    "id": "confession",
    "title": "Confession",
    "type": "TRACK",
    "status": "released",
    "artists": [
      "Ashwin Azer",
      "Wynn Zariah"
    ],
    "description": "A collaboration by Ashwin Azer and Wynn Zariah.",
    "spotifyUri": "spotify:track:1iKLrOIPCvO7STPxkpZzyx",
    "source": "spotify",
    "verifiedOn": "2026-12-22",
    "collection": "The Azer (Vol.2)",
    "durationMs": 130576,
    "coverImage": "/images/confession-cover.jpg"
  },
  {
    "id": "marupiravi",
    "title": "Marupiravi",
    "type": "ALBUM",
    "status": "released",
    "artists": [
      "Ashwin Azer"
    ],
    "description": "An album by Ashwin Azer.",
    "spotifyUri": "spotify:album:7IMuk0MbUVRBfbw5nW9GsZ",
    "source": "spotify",
    "verifiedOn": "2026-12-22",
    "coverImage": "/images/marupiravi-cover.jpg"
  },
  {
    "id": "oxy",
    "title": "OXY - Solo Version",
    "type": "TRACK",
    "status": "released",
    "artists": [
      "Ashwin Azer"
    ],
    "description": "The solo version from Marupiravi.",
    "spotifyUri": "spotify:track:4hdOpg13VIVB5zIJBG3Vfo",
    "source": "spotify",
    "verifiedOn": "2026-12-22",
    "collection": "Marupiravi",
    "durationMs": 158241,
    "coverImage": "/images/oxy-cover.jpg"
  },
  {
    "id": "the-azer-pixel",
    "title": "THE AZER",
    "type": "ALBUM",
    "status": "released",
    "artists": [
      "Ashwin Azer"
    ],
    "description": "An album by Ashwin Azer.",
    "spotifyUri": "spotify:album:0MwdLbvV0Nvc2TNNo6y7ld",
    "source": "spotify",
    "verifiedOn": "2026-12-22",
    "coverImage": "/images/the-azer-pixel-cover.jpg"
  },
  {
    "id": "destiny",
    "coverImage": "/images/destiny-cover.jpg",
    "title": "DESTINY",
    "type": "ALBUM",
    "status": "released",
    "artists": [
      "Ashwin Azer",
      "Wa’Cali"
    ],
    "description": "An album credited to Ashwin Azer and Wa’Cali.",
    "spotifyUri": "spotify:album:4eipwaoJfbKEuwdZdaORQT",
    "source": "spotify",
    "verifiedOn": "2026-12-22"
  }
];

export const FEATURED_RELEASE = TRACKS.find(track => track.id === 'neram')!;

export function getArchiveItems(): ArchiveItem[] {
  return [
  {
    id: 'arch-vevo',
    title: 'ASHWIN AZER // VEVO VISUAL SAGA',
    type: 'MUSIC VIDEO',
    year: '2026',
    image: '/images/vevo-banner.jpg',
    caption: '“Music • Stories • A New Me”. High-budget cinematic cyberpunk visual saga captured across nocturnal cityscape backdrops.',
    aspect: 'landscape',
    tag: 'VEVO SPOTLIGHT'
  },
  {
    id: 'arch-portrait-bw',
    title: 'SUBJECT PROFILE // HIGH-CONTRAST MONOCHROME',
    type: 'STUDIO ARCHIVE',
    year: '2026',
    image: '/images/ashwin-portrait-bw.jpg',
    caption: 'Official subject portrait of Ashwin Azer. Striking black-and-white studio frame captured during the "NERAM" tracking cycle.',
    aspect: 'portrait',
    tag: 'SUBJECT ZERO'
  },
  {
    id: 'arch-portrait-closeup',
    title: 'INTIMATE BOKEH // LATE-NIGHT SESSIONS',
    type: 'PRESS CLIP',
    year: '2026',
    image: '/images/ashwin-portrait-closeup.jpg',
    caption: 'Direct eye-contact portrait during late-night vocal tracking at Monadelta Productions.',
    aspect: 'portrait',
    tag: 'CLOSEUP'
  },
  {
    id: 'arch-studio-console',
    title: 'MONADELTA STUDIOS // HARDWARE DECK',
    type: 'STUDIO ARCHIVE',
    year: '2026',
    image: '/images/nee-dhan-en-beat-cover.jpg',
    caption: 'Moog analog synthesizer, acoustic guitar, and monitoring rig inside Monadelta Productions for "Nee Dhan En Beat".',
    aspect: 'square',
    tag: 'STUDIO LOG'
  },
  {
    id: 'arch-simpsons-car',
    title: 'ONE MORE CALL // NIGHT CRUISE',
    type: 'MUSIC VIDEO',
    year: '2026',
    image: '/images/one-more-call-cover.jpg',
    caption: 'Animated convertible cruise visualizer frame for "One More Call" by Kets4ski & Ashwin Azer.',
    aspect: 'square',
    tag: 'ANIMATED VISUAL'
  },
  {
    id: 'arch-simpsons-evil',
    title: 'EVIL EYES ON ME // BLOOD MOON',
    type: 'COVER ART',
    year: '2026',
    image: '/images/evil-eyes-on-me-cover.jpg',
    caption: 'Gothic animated carnival and red blood moon sleeve for Kets4ski (Prod. Ashwin Azer).',
    aspect: 'square',
    tag: 'PRODUCER CREDIT'
  },
    ...TRACKS.flatMap((track): ArchiveItem[] => track.coverImage ? [{
      id: `arch-${track.id}`, title: track.title, type: track.musicVideoUrl ? 'MUSIC VIDEO' : 'COVER ART',
      year: track.releaseDate?.slice(0, 4) ?? 'DATE TBC', image: track.coverImage,
      caption: `${track.artists.join(' × ')} — ${track.description}`,
      aspect: 'square', tag: track.musicVideoUrl ? 'MUSIC VIDEO' : statusLabel(track), videoUrl: track.musicVideoUrl
    }] : [])
  ];
}

export const ARCHIVE_ITEMS = getArchiveItems();
