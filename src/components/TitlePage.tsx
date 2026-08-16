import React from 'react';
import { BOOK_METADATA } from '../data/bookData';

export const TitlePage: React.FC = () => {
  return (
    <section
      id="title-cover"
      className="title-page-section min-h-screen print:min-h-screen print:h-screen flex flex-col justify-between items-center text-center p-8 md:p-16 lg:p-20 bg-[#0A0A0A] text-[#FFFFFF] relative overflow-hidden border-b border-[rgba(255,255,255,0.08)] print:border-none"
      style={{
        pageBreakAfter: 'always',
        breakAfter: 'page'
      }}
    >
      {/* Sacred Geometry Metatron Vector Overlay */}
      <svg className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] max-w-[900px] max-h-[900px] opacity-[0.08] stroke-white fill-none pointer-events-none z-1" viewBox="0 0 500 500">
        <circle cx="250" cy="250" r="230" strokeWidth="1.2" strokeDasharray="4,4"/>
        <circle cx="250" cy="250" r="180" strokeWidth="1"/>
        <circle cx="250" cy="250" r="120" strokeWidth="1.5"/>
        <circle cx="250" cy="250" r="60" strokeWidth="1"/>
        {/* Hexagram Interlocking Lines */}
        <polygon points="250,70 395,340 105,340" strokeWidth="1.2"/>
        <polygon points="250,430 395,160 105,160" strokeWidth="1.2"/>
        {/* Star of Metatron Node Circles */}
        <circle cx="250" cy="70" r="30" strokeWidth="0.8"/>
        <circle cx="250" cy="430" r="30" strokeWidth="0.8"/>
        <circle cx="395" cy="160" r="30" strokeWidth="0.8"/>
        <circle cx="395" cy="340" r="30" strokeWidth="0.8"/>
        <circle cx="105" cy="160" r="30" strokeWidth="0.8"/>
        <circle cx="105" cy="340" r="30" strokeWidth="0.8"/>
        <circle cx="250" cy="250" r="30" strokeWidth="0.8"/>
      </svg>

      {/* Top Margin Spacer */}
      <div className="w-full relative z-10">
        <span className="font-trajan text-sm sm:text-base tracking-[0.25em] text-[#D4AF37] uppercase">
          A Monograph in Cosmology, Physics &amp; Ontology
        </span>
      </div>

      {/* Main Title Typography Block */}
      <div className="my-auto max-w-4xl py-8 md:py-12 relative z-10">
        <h1 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-[#FFFFFF] tracking-[0.04em] leading-[1.05] font-normal uppercase mb-6">
          {BOOK_METADATA.title}
        </h1>

        <div className="space-y-4 mb-8">
          <p className="font-trajan text-lg sm:text-xl md:text-2xl text-[#D4AF37] tracking-[0.16em] uppercase max-w-3xl mx-auto leading-relaxed">
            {BOOK_METADATA.subtitle}
          </p>
        </div>

        {/* Tagline Blurb */}
        <div className="pt-6 border-t border-[rgba(255,255,255,0.2)] max-w-2xl mx-auto">
          <p className="font-serif italic text-base sm:text-lg text-[#CCCCCC] leading-relaxed text-center">
            {BOOK_METADATA.tagline}
          </p>
        </div>
      </div>

      {/* Bottom Author Info & Clean Vector */}
      <div className="w-full flex flex-col sm:flex-row justify-between items-center pt-8 border-t border-[rgba(255,255,255,0.15)] relative z-10 text-center sm:text-left">
        <div className="space-y-1 mb-4 sm:mb-0">
          <div className="font-trajan text-base sm:text-lg text-[#FFFFFF] tracking-[0.15em] uppercase font-semibold">
            {BOOK_METADATA.author}
          </div>
          <div className="font-mono text-xs text-[#888888]">
            {BOOK_METADATA.date} Edition
          </div>
        </div>

        {/* Minimalist Cosmic Mark SVG */}
        <div className="font-trajan text-xs uppercase tracking-[0.25em] text-[#AAAAAA]">
          A 28-Chapter Investigation into the Ultimate Mystery
        </div>
      </div>
    </section>
  );
};
