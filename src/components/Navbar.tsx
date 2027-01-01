import React, { useState, useEffect } from 'react';
import { ARTIST_INFO } from '../data/artistData';
import { Menu, X, Disc3, Headphones, ExternalLink } from 'lucide-react';

interface NavbarProps {
  onSectionClick: (id: string) => void;
  onFlash: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onSectionClick, onFlash }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('01-hero');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['01-hero', '02-vault', '03-archive', '04-dossier', 'shows', '05-transmissions'];
      const scrollPos = window.scrollY + 200;

      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const navItems = [
    { id: '01-hero', label: '01 // HERO' },
    { id: '02-vault', label: '02 // THE VAULT' },
    { id: '03-archive', label: '03 // ARCHIVE' },
    { id: '04-dossier', label: '04 // DOSSIER' },
    { id: 'shows', label: 'LIVE // SHOWS' },
    { id: '05-transmissions', label: '05 // TRANSMISSIONS' },
  ];

  const handleNavClick = (id: string) => {
    onFlash();
    setMobileMenuOpen(false);
    onSectionClick(id);
  };

  return (
    <nav aria-label="Main navigation" className="site-nav fixed top-0 left-0 right-0 z-[990] bg-[#EEFF00] border-b-4 border-[#090909] text-[#090909]">
      <div className="nav-inner max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center gap-2 justify-between">
        {/* Brand Wordmark & Signal Badge */}
        <div className="flex min-w-0 items-center gap-2">
          <button
            onClick={() => handleNavClick('01-hero')}
            className="flex min-w-0 items-center gap-1.5 sm:gap-2.5 text-left group cursor-pointer"
          >
            <img
              src="/azer-logo.png"
              alt="AZER Emblem"
              className="h-6 sm:h-8 shrink-0 w-auto object-contain filter drop-shadow-[2px_2px_0px_#090909] group-hover:scale-105 transition-transform"
            />
            <div className="min-w-0">
              <span className="font-['Syne',sans-serif] font-black text-sm min-[375px]:text-base sm:text-2xl tracking-tighter uppercase block leading-none group-hover:text-[#7B2CBF] transition-colors">
                ASHWIN AZER
              </span>
              <span className="font-mono text-[8px] sm:text-[10px] tracking-normal sm:tracking-widest text-[#090909] opacity-80 block mt-0.5">
                OFFICIAL ARTIST PORTAL // 2026
              </span>
            </div>
          </button>

          <div className="hidden 2xl:flex shrink-0 items-center px-2 py-0.5 bg-[#090909] text-[#EEFF00] font-mono text-[11px] tracking-wider font-bold shadow-[2px_2px_0px_#7B2CBF]">
            <span className="w-2 h-2 rounded-full bg-[#EEFF00] animate-ping mr-2 inline-block" />
            [SIGNAL: ACTIVE]
          </div>
        </div>

        {/* Desktop Nav Items */}
        <div className="hidden xl:flex shrink-0 items-center gap-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`px-2 py-1.5 font-mono text-[11px] font-bold whitespace-nowrap tracking-normal transition-all uppercase cursor-pointer border-2 ${
                activeSection === item.id
                  ? 'bg-[#090909] text-[#EEFF00] border-[#090909] shadow-[3px_3px_0px_#7B2CBF] -rotate-1'
                  : 'text-[#090909] border-transparent hover:border-[#090909] hover:bg-[#F7F7F2]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Spotify Link & Mobile Menu */}
        <div className="flex shrink-0 items-center gap-2">
          {/* Stark Brutalist Spotify Button */}
          <a
            href={ARTIST_INFO.links.spotify}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onFlash}
            className="flex min-h-11 shrink-0 items-center gap-1.5 px-2 sm:px-3 py-1.5 border-3 border-[#090909] font-mono text-xs font-black tracking-wider transition-all cursor-pointer shadow-[3px_3px_0px_#7B2CBF] bg-[#090909] text-[#EEFF00] hover:bg-[#7B2CBF] hover:text-[#EEFF00] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
            title="Stream Ashwin Azer on Spotify"
            aria-label="Stream Ashwin Azer on Spotify"
          >
            <Headphones className="w-4 h-4 text-[#EEFF00]" />
            <span className="tracking-widest hidden sm:inline">SPOTIFY</span>
            <ExternalLink className="hidden sm:block w-3 h-3 opacity-75" />
          </a>

          {/* Mobile hamburger toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden min-w-11 min-h-11 grid place-items-center p-2 border-2 border-[#090909] bg-[#F7F7F2] text-[#090909] shadow-[2px_2px_0px_#090909]"
            aria-label="Toggle Navigation Menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div id="mobile-navigation" className="mobile-drawer xl:hidden bg-[#090909] text-[#EEFF00] border-t-4 border-[#090909] px-4 sm:px-6 py-4 space-y-3 overflow-y-auto overscroll-contain">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#EEFF00]/30 font-mono text-xs">
            <span>[COIMBATORE // 2026]</span>
            <span className="text-[#7B2CBF] font-bold">MONADELTA PRODUCTIONS</span>
          </div>
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className="w-full text-left font-['Syne',sans-serif] font-black text-lg sm:text-xl uppercase tracking-tight min-h-11 py-2 border-b border-zinc-800 hover:text-[#7B2CBF] flex items-center justify-between"
            >
              <span>{item.label}</span>
              <Disc3 className="w-4 h-4 shrink-0 opacity-50" />
            </button>
          ))}
          <a
            href={ARTIST_INFO.links.spotify}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onFlash}
            className="w-full mt-2 py-3 bg-[#EEFF00] text-[#090909] font-mono text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 border-2 border-[#090909] shadow-[3px_3px_0px_#7B2CBF]"
          >
            <Headphones className="w-4 h-4" />
            STREAM ON SPOTIFY
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      )}
    </nav>
  );
};
