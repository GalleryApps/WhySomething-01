import React from 'react';
import { Chapter } from '../types';

interface ChapterArtPageProps {
  chapter: Chapter;
}

export const ChapterArtPage: React.FC<ChapterArtPageProps> = ({ chapter }) => {
  const isNumbered = typeof chapter.number === 'number';
  const chapterLabel = isNumbered
    ? `CHAPTER ${chapter.number}`
    : String(chapter.number).toUpperCase();

  return (
    <section
      id={`art-${typeof chapter.number === 'string' ? chapter.number.toLowerCase() : `ch-${chapter.number}`}`}
      className="art-page-section min-h-screen print:min-h-screen print:h-screen flex flex-col justify-between items-center text-center p-6 sm:p-10 md:p-14 lg:p-16 bg-[#000000] text-[#FFFFFF] border-b border-[rgba(255,255,255,0.06)] print:border-none relative select-text overflow-hidden"
      style={{
        pageBreakBefore: 'always',
        pageBreakAfter: 'always',
        breakBefore: 'page',
        breakAfter: 'page'
      }}
    >
      {/* Archival Hairline Inner Border & Corner Registration Marks */}
      <div className="absolute inset-4 sm:inset-6 md:inset-8 border border-[rgba(212,175,55,0.18)] pointer-events-none z-0">
        {/* Top-Left Corner Mark */}
        <div className="absolute -top-1.5 -left-1.5 w-3 h-3 border-t-2 border-l-2 border-[#D4AF37] opacity-70"></div>
        {/* Top-Right Corner Mark */}
        <div className="absolute -top-1.5 -right-1.5 w-3 h-3 border-t-2 border-r-2 border-[#D4AF37] opacity-70"></div>
        {/* Bottom-Left Corner Mark */}
        <div className="absolute -bottom-1.5 -left-1.5 w-3 h-3 border-b-2 border-l-2 border-[#D4AF37] opacity-70"></div>
        {/* Bottom-Right Corner Mark */}
        <div className="absolute -bottom-1.5 -right-1.5 w-3 h-3 border-b-2 border-r-2 border-[#D4AF37] opacity-70"></div>
      </div>

      {/* Top Header */}
      <div className="w-full relative z-10 pt-4 sm:pt-6 flex justify-center">
        <div className="flex items-center justify-center space-x-4">
          <span className="w-8 sm:w-16 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-60"></span>
          <span className="font-trajan text-xs sm:text-sm tracking-[0.35em] uppercase font-semibold gold-gradient-text">
            {chapterLabel}
          </span>
          <span className="w-8 sm:w-16 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-60"></span>
        </div>
      </div>

      {/* Central Typographic Showcase */}
      <div className="art-page-inner max-w-3xl mx-auto flex flex-col items-center justify-center my-auto w-full relative z-10 py-8 sm:py-12 space-y-8">
        {/* Chapter Title */}
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal text-[#FFFFFF] tracking-[0.04em] leading-[1.18] uppercase max-w-2xl mx-auto">
          {chapter.title}
        </h2>

        {/* Ornamental Divider */}
        <div className="flex items-center justify-center space-x-4 my-2">
          <span className="w-16 sm:w-24 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-70"></span>
          <span className="gold-gradient-text text-sm sm:text-base">✦</span>
          <span className="w-16 sm:w-24 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-70"></span>
        </div>

        {/* Chapter Subtitle / Editorial Abstract */}
        {chapter.subtitle && (
          <p className="font-serif italic text-lg sm:text-xl md:text-2xl text-[#E0DDD5] max-w-2xl mx-auto leading-relaxed tracking-wide px-4 opacity-95">
            {chapter.subtitle}
          </p>
        )}
      </div>

      {/* Bottom Spacer */}
      <div className="w-full relative z-10 pb-4 h-8"></div>
    </section>
  );
};


