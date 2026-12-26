import React, { useState, useRef } from 'react';
import { ARTIST_INFO, TRACKS } from '../data/artistData';
import type { Track } from '../types';
import { formatDuration, playableSpotifyUri, releaseDateLabel, releasePath, releaseStatus, statusLabel } from '../data/releaseUtils';
import { SpotifyEmbed } from './SpotifyEmbed';
import {
  ExternalLink,
  Headphones,
  Music2
} from 'lucide-react';

interface VaultProps {
  onFlash: () => void;
}

export const Vault: React.FC<VaultProps> = ({ onFlash }) => {
  const [selectedTrack, setSelectedTrack] = useState<Track>(TRACKS[0]);
  const playerRef = useRef<HTMLDivElement>(null);

  const selectedDuration = formatDuration(selectedTrack.durationMs);
  const selectedDate = releaseDateLabel(selectedTrack);

  const handleSelectTrack = (track: Track) => {
    onFlash();
    setSelectedTrack(track);
    requestAnimationFrame(() => {
      const player = playerRef.current;
      if (!player) return;
      const rect = player.getBoundingClientRect();
      const mobile = window.matchMedia('(max-width: 1023px)').matches;
      if (mobile || rect.top < 68 || rect.top > window.innerHeight - 120) {
        player.scrollIntoView({
          behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
          block: 'start',
        });
      }
    });
  };

  return (
    <section
      id="02-vault"
      className="relative min-h-screen w-full bg-[#090909] text-[#F7F7F2] py-16 sm:py-28 px-4 sm:px-6 lg:px-8 border-b-8 border-[#090909] overflow-x-clip"
    >
      {/* Background Graphic Halftone Grid */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(#EEFF00 1.5px, transparent 1.5px)',
          backgroundSize: '24px 24px'
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10 space-y-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between border-b-4 border-[#EEFF00] pb-6 gap-6">
          <div>
            <div className="inline-block px-3 py-1 bg-[#EEFF00] text-[#090909] font-mono text-xs font-black uppercase tracking-widest -rotate-1 mb-3">
              [CATALOGUE // DISCOGRAPHY]
            </div>
            <h2 className="font-['Syne',sans-serif] font-black section-heading tracking-tighter uppercase text-[#EEFF00]">
              02 // THE VAULT
            </h2>
            <p className="font-mono text-xs sm:text-sm text-[#F7F7F2]/80 mt-2 uppercase tracking-wider">
              DISCOGRAPHY // CASSETTE ARCHIVE // RELEASE DETAILS
            </p>
          </div>

          <div className="flex items-center space-x-3 bg-zinc-900 border-2 border-zinc-700 p-3 font-mono text-xs text-[#EEFF00]">
            <Headphones className="w-4 h-4 animate-pulse text-[#EEFF00]" />
            <span>OFFICIAL SPOTIFY EMBED // SELECT ANY RELEASE</span>
          </div>
        </div>

        {/* Two-Column Layout: Left = Official Spotify Embed Player; Right = Tilted Cassette Sleeves */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Column: Official Spotify Embed Player */}
          <div ref={playerRef} id="vault-player" className="lg:col-span-5 min-w-0 bg-[#EEFF00] text-[#090909] p-3 sm:p-6 border-4 border-[#090909] shadow-[10px_10px_0px_#7B2CBF] space-y-6 lg:sticky lg:top-24">
            {/* Player Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#090909] pb-3">
              <span className="font-mono text-xs font-black uppercase tracking-widest flex items-center gap-2">
                <Music2 className="w-4 h-4 text-[#7B2CBF]" />
                SPOTIFY PLAYER
              </span>
              <span className="font-mono text-[11px] font-bold px-2 py-0.5 bg-[#090909] text-[#EEFF00]">
                {selectedTrack.type} // {statusLabel(selectedTrack)}
              </span>
            </div>

            {/* Official Spotify Embed Player via IFrame API */}
            <div className="relative w-full border-3 border-[#090909] bg-[#090909] shadow-[4px_4px_0px_#090909] overflow-hidden">
              <SpotifyEmbed
                uri={playableSpotifyUri(selectedTrack)}
                listings={selectedTrack.status === 'released' ? selectedTrack.spotifyListings : undefined}
                title={selectedTrack.title}
                unavailableMessage={statusLabel(selectedTrack)}
              />
            </div>

            {/* Active Track Dossier */}
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-16 h-16 bg-[#090909] border-2 border-[#090909] shadow-[3px_3px_0px_#7B2CBF] overflow-hidden shrink-0">
                  {selectedTrack.coverImage ? <img src={selectedTrack.coverImage} alt="" className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-[#EEFF00] font-black">AZER</div>}
                </div>
                <div className="min-w-0">
                  <span className="font-mono text-[11px] font-bold text-[#7B2CBF] uppercase tracking-wider block">
                    {selectedTrack.artists.join(" × ")}
                  </span>
                  <h3 className="font-['Syne',sans-serif] font-black text-2xl sm:text-3xl tracking-tight uppercase mt-0.5">
                    {selectedTrack.title}
                  </h3>
                  <span className="font-mono text-xs text-zinc-800">
                    {[selectedDuration, selectedDate].filter(Boolean).join(" // ") || statusLabel(selectedTrack)}
                  </span>
                </div>
              </div>

              <p className="font-mono text-xs text-zinc-800 leading-relaxed bg-[#F7F7F2] p-3 border-2 border-[#090909]">
                {selectedTrack.description}
              </p>

              {/* Only confirmed release-specific links are labelled as such. */}
              <div className="flex flex-wrap gap-2 pt-2">
                <a href={releasePath(selectedTrack)} className="px-3 py-1.5 bg-[#090909] text-[#EEFF00] font-mono text-xs font-bold uppercase flex items-center gap-1.5">
                  RELEASE DETAILS <ExternalLink className="w-3 h-3" />
                </a>
                {selectedTrack.appleMusicUrl && <a href={selectedTrack.appleMusicUrl} target="_blank" rel="noopener noreferrer" className="font-mono text-xs underline">APPLE MUSIC RELEASE</a>}
                {selectedTrack.musicVideoUrl && <a href={selectedTrack.musicVideoUrl} target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 bg-[#7B2CBF] text-white font-mono text-xs font-bold uppercase">WATCH MUSIC VIDEO ON SPOTIFY</a>}
                {selectedTrack.youtubeUrl && <a href={selectedTrack.youtubeUrl} target="_blank" rel="noopener noreferrer" className="font-mono text-xs underline">YOUTUBE RELEASE</a>}
                {selectedTrack.preSaveUrl && releaseStatus(selectedTrack) === 'pre-save' && <a href={selectedTrack.preSaveUrl} target="_blank" rel="noopener noreferrer" className="font-mono text-xs underline">PRE-SAVE</a>}
                <a href={ARTIST_INFO.links.appleMusic} target="_blank" rel="noopener noreferrer" className="font-mono text-xs underline">ARTIST ON APPLE MUSIC</a>
              </div>
            </div>
          </div>

          {/* Right Column: Tilted Zine Flyers & Cassette Sleeves */}
          <div className="lg:col-span-7 min-w-0 space-y-5 sm:space-y-6">
            {TRACKS.map((track, index) => {
              const isSelected = selectedTrack.id === track.id;
              const rotationDegree = index % 2 === 0 ? 'sm:-rotate-1' : 'sm:rotate-1';

              return (
                <div
                  key={track.id}
                  className={`group relative min-w-0 p-3 sm:p-6 border-4 cursor-pointer transition-all duration-300 ${rotationDegree} hover:rotate-0 hover:-translate-y-1 ${
                    isSelected
                      ? 'bg-[#F7F7F2] text-[#090909] border-[#EEFF00] shadow-[8px_8px_0px_#EEFF00]'
                      : 'bg-zinc-950 text-[#F7F7F2] border-zinc-700 hover:border-[#EEFF00] shadow-[6px_6px_0px_#7B2CBF]'
                  }`}
                >
                  {/* Cassette Sleeve Spine Stamped Badge */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-current pb-3 font-mono text-xs font-bold">
                    <span
                      className={`px-2 py-0.5 uppercase tracking-wider shadow-[2px_2px_0px_#090909] font-black ${
                        releaseStatus(track) !== 'released'
                          ? 'bg-[#EEFF00] text-[#090909] border border-[#090909] animate-pulse'
                          : 'bg-[#7B2CBF] text-[#EEFF00]'
                      }`}
                    >
                      {statusLabel(track)} // {track.type}
                    </span>
                    <span className="tracking-widest">{track.artists.join(" × ")}</span>
                    {releaseDateLabel(track) && <span className="opacity-80">{releaseDateLabel(track)}</span>}
                  </div>

                  {/* Body Content */}
                  <div className="grid grid-cols-1 min-[390px]:grid-cols-[minmax(0,32%)_minmax(0,1fr)] sm:grid-cols-12 gap-3 sm:gap-5 mt-4 items-start sm:items-center">
                    {/* Cover Art Cutout Thumbnail */}
                    <div className="sm:col-span-4 relative min-w-0 w-full max-w-[190px] min-[390px]:max-w-none justify-self-center">
                      <div className="aspect-square w-full bg-[#090909] border-2 border-current overflow-hidden relative shadow-[4px_4px_0px_#090909]">
                        {track.coverImage ? <img src={track.coverImage} alt={`${track.title} artwork`} loading="lazy" className="w-full h-full object-cover filter contrast-125 group-hover:scale-105 transition-transform duration-300" /> : <div className="w-full h-full flex items-center justify-center p-3 text-center font-black text-[#EEFF00]">{track.title}</div>}
                        <div className="absolute inset-0 bg-[#EEFF00]/10 mix-blend-color" />
                      </div>
                    </div>

                    {/* Meta & Description */}
                    <div className="sm:col-span-8 min-w-0 space-y-2">
                      <h4 className="font-['Syne',sans-serif] font-black text-lg sm:text-3xl tracking-tight uppercase group-hover:text-[#7B2CBF] transition-colors">
                        {track.title}
                      </h4>
                      <p className="font-mono text-xs opacity-90 leading-relaxed">
                        {track.description}
                      </p>

                      <div className="flex flex-wrap items-center gap-2 pt-2 font-mono text-[11px] font-bold">
                        {track.collection && <span className="px-2 py-0.5 border border-current">{track.collection}</span>}
                        {formatDuration(track.durationMs) && <span className="px-2 py-0.5 border border-current">{formatDuration(track.durationMs)}</span>}
                      </div>

                      <div className="pt-3 flex flex-wrap items-center justify-between gap-2">
                        <button
                          onClick={() => handleSelectTrack(track)}
                          aria-pressed={isSelected}
                          className={`min-h-11 px-2 sm:px-4 py-2 border-2 border-current font-mono text-[11px] sm:text-xs font-black uppercase flex items-center gap-2 shadow-[2px_2px_0px_current] active:translate-x-0.5 active:translate-y-0.5 ${
                            isSelected
                              ? 'bg-[#EEFF00] text-[#090909]'
                              : 'bg-transparent hover:bg-[#EEFF00] hover:text-[#090909]'
                          }`}
                        >
                          <Headphones className="w-3.5 h-3.5" />
                          {isSelected ? 'SELECTED' : 'VIEW RELEASE'}
                        </button>

                        <span className="font-mono text-xs opacity-60">
                          <a href={releasePath(track)} onClick={event => event.stopPropagation()} className="font-mono underline">DETAILS</a>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
