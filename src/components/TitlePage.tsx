import React from 'react';
import { BOOK_METADATA } from '../data/bookData';

export const TitlePage: React.FC = () => {
  const authorName = BOOK_METADATA.author.replace(/^By\s+/i, '');

  return (
    <section
      id="title-cover"
      className="title-page-section min-h-screen print:min-h-screen print:h-screen flex flex-col justify-between items-center text-center p-8 sm:p-12 md:p-16 lg:p-20 bg-[#000000] text-[#FFFFFF] relative overflow-hidden border-b border-[rgba(255,255,255,0.06)] print:border-none select-text"
      style={{
        pageBreakAfter: 'always',
        breakAfter: 'page'
      }}
    >
      {/* Archival Gold Foil Corner Registration Marks */}
      <div className="absolute inset-4 sm:inset-6 md:inset-10 border border-[rgba(212,175,55,0.18)] pointer-events-none z-0">
        <div className="absolute -top-1.5 -left-1.5 w-3 h-3 border-t-2 border-l-2 border-[#D4AF37] opacity-70"></div>
        <div className="absolute -top-1.5 -right-1.5 w-3 h-3 border-t-2 border-r-2 border-[#D4AF37] opacity-70"></div>
        <div className="absolute -bottom-1.5 -left-1.5 w-3 h-3 border-b-2 border-l-2 border-[#D4AF37] opacity-70"></div>
        <div className="absolute -bottom-1.5 -right-1.5 w-3 h-3 border-b-2 border-r-2 border-[#D4AF37] opacity-70"></div>
      </div>

      {/* Sacred Geometry Metatron Vector Overlay in Soft Gold/White Shimmer */}
      <svg
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] max-w-[920px] max-h-[920px] opacity-[0.07] stroke-[#D4AF37] fill-none pointer-events-none z-1"
        viewBox="0 0 500 500"
      >
        <circle cx="250" cy="250" r="235" strokeWidth="1.2" strokeDasharray="4,4" />
        <circle cx="250" cy="250" r="185" strokeWidth="1" />
        <circle cx="250" cy="250" r="120" strokeWidth="1.4" />
        <circle cx="250" cy="250" r="60" strokeWidth="1" />
        {/* Interlocking Triangle Hexagrams */}
        <polygon points="250,65 400,345 100,345" strokeWidth="1.2" />
        <polygon points="250,435 400,155 100,155" strokeWidth="1.2" />
        {/* Metatron Energy Nodes */}
        <circle cx="250" cy="65" r="28" strokeWidth="0.8" />
        <circle cx="250" cy="435" r="28" strokeWidth="0.8" />
        <circle cx="400" cy="155" r="28" strokeWidth="0.8" />
        <circle cx="400" cy="345" r="28" strokeWidth="0.8" />
        <circle cx="100" cy="155" r="28" strokeWidth="0.8" />
        <circle cx="100" cy="345" r="28" strokeWidth="0.8" />
        <circle cx="250" cy="250" r="28" strokeWidth="0.8" />
      </svg>

      {/* Top Spacer */}
      <header className="w-full relative z-10 pt-4 sm:pt-6 flex justify-center">
      </header>

      {/* Main Title & Gold Gradient Subtitle Block */}
      <main className="my-auto max-w-4xl py-10 sm:py-14 md:py-16 relative z-10 space-y-8">
        {/* Main Book Title */}
        <h1 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-[5.5rem] text-[#FFFFFF] tracking-[0.05em] leading-[1.08] font-normal uppercase max-w-4xl mx-auto drop-shadow-sm">
          {BOOK_METADATA.title}
        </h1>

        {/* Delicate Golden Fluted Divider */}
        <div className="flex items-center justify-center space-x-4 my-6">
          <span className="w-16 sm:w-28 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-70"></span>
          <span className="gold-gradient-text text-sm sm:text-base">✦</span>
          <span className="w-16 sm:w-28 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-70"></span>
        </div>

        {/* Subtitle in Brilliant Metallic Gold Gradient Lettering */}
        <div className="space-y-4 px-4">
          <p className="font-trajan text-lg sm:text-xl md:text-2xl lg:text-[1.7rem] tracking-[0.2em] uppercase max-w-3xl mx-auto leading-relaxed gold-gradient-text font-normal">
            {BOOK_METADATA.subtitle}
          </p>
        </div>
      </main>

      {/* Bottom Demure Author Block */}
      <footer className="w-full flex justify-center items-center pb-6 sm:pb-8 pt-8 border-t border-[rgba(212,175,55,0.2)] relative z-10 text-center">
        <div className="space-y-2 max-w-md mx-auto">
          {/* Author's Name: Demure, Refined, Generous Letter Spacing, No "By" */}
          <div className="font-trajan text-sm sm:text-base md:text-lg tracking-[0.42em] uppercase font-light text-[#E8E2D8] hover:text-[#D4AF37] transition-colors select-all">
            {authorName}
          </div>
          <div className="font-mono text-[10px] sm:text-xs text-[#8A847A] tracking-[0.28em] uppercase">
            {BOOK_METADATA.date} Edition
          </div>
        </div>
      </footer>
    </section>
  );
};
