import React, { useEffect } from 'react';

// Bandsintown widget (artist id_15567775). The script scans the DOM for
// .bit-widget-initializer on load, so it is appended once after mount.
export const Shows: React.FC = () => {
  useEffect(() => {
    if (document.querySelector('script[src="https://widgetv3.bandsintown.com/main.min.js"]')) return;
    const script = document.createElement('script');
    script.src = 'https://widgetv3.bandsintown.com/main.min.js';
    script.charset = 'utf-8';
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return (
    <section
      id="shows"
      className="relative w-full bg-[#EEFF00] text-[#090909] py-16 sm:py-28 px-4 sm:px-6 lg:px-8 border-b-8 border-[#090909] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto relative z-10 space-y-10">
        <div className="border-b-4 border-[#090909] pb-6">
          <div className="inline-block px-3 py-1 bg-[#090909] text-[#EEFF00] font-mono text-xs font-black uppercase tracking-widest -rotate-1 mb-3 shadow-[3px_3px_0px_#7B2CBF]">
            [LIVE // TOUR DATES // TICKETS]
          </div>
          <h2 className="font-['Syne',sans-serif] font-black section-heading tracking-tighter uppercase text-[#090909]">
            LIVE // SHOWS
          </h2>
          <p className="font-mono text-xs sm:text-sm text-[#090909] font-bold mt-2 uppercase tracking-wider">
            UPCOMING SHOWS // RSVP // REQUEST A SHOW
          </p>
        </div>
        <div className="bg-white border-4 border-[#090909] shadow-[12px_12px_0px_#090909] p-2 sm:p-4">
          <a
            className="bit-widget-initializer"
            data-artist-name="id_15567775"
            data-background-color="rgba(255,255,255,1)"
            data-separator-color="rgba(221,221,221,1)"
            data-text-color="rgba(66,66,66,1)"
            data-font="Impact"
            data-auto-style="true"
            data-button-label-capitalization="uppercase"
            data-header-capitalization="uppercase"
            data-location-capitalization="uppercase"
            data-venue-capitalization="uppercase"
            data-local-dates-position="tab"
            data-display-details="true"
            data-display-lineup="true"
            data-display-start-time="true"
            data-social-share-icon="true"
            data-display-limit="all"
            data-date-format="MMM. D, YYYY"
            data-date-orientation="horizontal"
            data-date-border-color="#4A4A4A"
            data-date-border-width="1px"
            data-date-capitalization="capitalize"
            data-date-border-radius="10px"
            data-event-ticket-cta-size="medium"
            data-event-custom-ticket-text="BUY NOW"
            data-event-ticket-text="BUY TICKETS"
            data-event-ticket-icon="true"
            data-event-ticket-cta-text-color="rgba(10,10,10,1)"
            data-event-ticket-cta-bg-color="rgba(255,249,0,1)"
            data-event-ticket-cta-border-color="rgba(74,74,74,1)"
            data-event-ticket-cta-border-width="0px"
            data-event-ticket-cta-border-radius="2px"
            data-sold-out-button-text-color="rgba(146,146,146,1)"
            data-sold-out-button-background-color="rgba(74,74,74,1)"
            data-sold-out-button-border-color="rgba(74,74,74,1)"
            data-sold-out-button-clickable="true"
            data-event-rsvp-position="left"
            data-event-rsvp-cta-size="medium"
            data-event-rsvp-only-show-icon="false"
            data-event-rsvp-text="RSVP"
            data-event-rsvp-icon="false"
            data-event-rsvp-cta-text-color="rgba(74,74,74,1)"
            data-event-rsvp-cta-bg-color="rgba(255,255,255,1)"
            data-event-rsvp-cta-border-color="rgba(74,74,74,1)"
            data-event-rsvp-cta-border-width="1px"
            data-event-rsvp-cta-border-radius="2px"
            data-follow-section-position="top"
            data-follow-section-alignment="center"
            data-follow-section-header-text="Get updates on new shows, new music, and more"
            data-follow-section-cta-size="medium"
            data-follow-section-cta-text="FOLLOW"
            data-follow-section-cta-icon="false"
            data-follow-section-cta-text-color="rgba(255,255,255,1)"
            data-follow-section-cta-bg-color="rgba(74,74,74,1)"
            data-follow-section-cta-border-color="rgba(74,74,74,1)"
            data-follow-section-cta-border-width="0px"
            data-follow-section-cta-border-radius="2px"
            data-play-my-city-position="bottom"
            data-play-my-city-alignment="center"
            data-play-my-city-header-text="Don’t see a show near you?"
            data-play-my-city-cta-size="medium"
            data-play-my-city-cta-text="REQUEST A SHOW"
            data-play-my-city-cta-icon="false"
            data-play-my-city-cta-text-color="rgba(255,255,255,1)"
            data-play-my-city-cta-bg-color="rgba(74,74,74,1)"
            data-play-my-city-cta-border-color="rgba(74,74,74,1)"
            data-play-my-city-cta-border-width="0px"
            data-play-my-city-cta-border-radius="2px"
            data-language="en"
            data-layout-breakpoint="900"
            data-app-id="303ceb9b1b0c2180faa654774b413b1f"
            data-bit-logo-position="topRight"
            data-bit-logo-color="rgba(66,66,66,1)"
          />
        </div>
      </div>
    </section>
  );
};
