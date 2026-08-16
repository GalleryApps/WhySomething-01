import React from 'react';
import { BookPart } from '../types';

interface PartDividerProps {
  part: BookPart;
}

export const PartDivider: React.FC<PartDividerProps> = ({ part }) => {
  return (
    <section
      id={`part-${part.partNumber.replace(/\s+/g, '-').toLowerCase()}`}
      className="part-divider-section min-h-screen print:min-h-screen print:h-screen flex flex-col justify-between items-center text-center p-8 md:p-16 my-8 print:my-0 bg-[#0A0A0A] text-[#FFFFFF] border-b border-[rgba(255,255,255,0.08)] print:border-none relative overflow-hidden"
      style={{
        pageBreakBefore: 'always',
        pageBreakAfter: 'always',
        breakBefore: 'page',
        breakAfter: 'page'
      }}
    >
      {/* Sacred geometry background */}
      <svg className="sacred-geometry-bg" viewBox="0 0 500 500" aria-hidden="true">
        <circle cx="250" cy="250" r="220" strokeWidth="1.2" strokeDasharray="6,4"/>
        <polygon points="250,60 415,350 85,350" strokeWidth="1.2"/>
        <polygon points="250,440 415,150 85,150" strokeWidth="1.2"/>
        <circle cx="250" cy="250" r="115" strokeWidth="1"/>
      </svg>

      {/* Top Meta */}
      <div className="relative z-10">
        <span className="font-trajan text-lg tracking-[0.25em] text-[#D4AF37] uppercase font-semibold">
          {part.partNumber}
        </span>
      </div>

      {/* Centerpiece Title & Description */}
      <div className="relative z-10 w-full max-w-3xl mx-auto space-y-6 my-auto">
        <h2 className="font-display text-[34px] sm:text-[38px] text-[#FFFFFF] font-normal uppercase tracking-[0.1em] leading-[1.2] max-w-2xl mx-auto">
          {part.title}
        </h2>

        {/* Minimalist Geometric Mark */}
        <div className="flex justify-center my-4" aria-hidden="true">
          <svg className="w-12 h-12 text-[#D4AF37]" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="50" cy="50" r="42" stroke="currentColor" strokeWidth="0.8" />
            <polygon points="50,15 85,75 15,75" stroke="currentColor" strokeWidth="0.8" />
            <circle cx="50" cy="55" r="8" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 2" />
          </svg>
        </div>

        <p className="font-serif italic text-lg sm:text-xl text-[#CCCCCC] max-w-xl mx-auto leading-relaxed">
          {part.description}
        </p>

        {/* Included Chapters List */}
        <div className="pt-8 border-t border-[rgba(255,255,255,0.15)] max-w-md mx-auto space-y-2 text-left">
          {part.chapters.map((ch) => (
            <div key={ch.romanNumeral} className="flex justify-between items-baseline text-xs text-[#AAAAAA]">
              <span className="font-trajan text-[#D4AF37] font-semibold">Chapter {ch.number}</span>
              <span className="font-serif text-sm text-[#EEEEEE] truncate ml-3">{ch.title}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Meta */}
      <div className="relative z-10 font-mono text-xs text-[#888888]">
        {part.chapters.length} Chapters in this Part
      </div>
    </section>
  );
};
