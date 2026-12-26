import React from 'react';
import { spotifyUrl } from '../data/releaseUtils';

interface SpotifyEmbedProps {
  uri?: string;
  listings?: string[];
  height?: number;
  title: string;
  unavailableMessage?: string;
}

// React owns the iframe exclusively. A changed URI mounts a fresh player,
// so no third-party controller, callback chain, or stale oEmbed state survives.
export const SpotifyEmbed: React.FC<SpotifyEmbedProps> = ({
  uri, listings = [], height, title, unavailableMessage = 'A playable Spotify link has not been confirmed.'
}) => {
  const src = spotifyUrl(uri, true);
  const direct = spotifyUrl(uri);
  const validListings = listings.map(item => spotifyUrl(item)).filter((url): url is string => Boolean(url));

  return (
    <div className="w-full min-w-0 bg-[#090909] text-[#EEFF00]">
      {src ? (
        <iframe
          key={uri}
          src={src}
          width="100%"
          height={height ?? (uri?.startsWith('spotify:album:') ? 352 : 152)}
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          title={`${title} — Spotify player`}
          className="block w-full max-w-full border-0"
        />
      ) : (
        <p className="p-4 text-xs font-mono">{validListings.length ? 'Multiple matching Spotify releases. Select a listing to listen.' : unavailableMessage}</p>
      )}
      {direct && (
        <a href={direct} target="_blank" rel="noopener noreferrer" className="block px-4 py-2 font-mono text-xs underline">
          Player unavailable? Open on Spotify
        </a>
      )}
      {validListings.map((url, index) => (
        <a key={url} href={url} target="_blank" rel="noopener noreferrer" className="block px-4 py-2 font-mono text-xs underline">
          Open Spotify listing {index + 1}
        </a>
      ))}
    </div>
  );
};
