import React from 'react';
import { BookPart } from '../types';

interface PartDividerProps {
  part: BookPart;
}

// Convert "PART I", "PART II", etc. into "Part 1", "Part 2", etc.
const formatPartLabel = (partStr: string): string => {
  const romanMap: Record<string, number> = {
    'I': 1, 'II': 2, 'III': 3, 'IV': 4, 'V': 5,
    'VI': 6, 'VII': 7, 'VIII': 8, 'IX': 9, 'X': 10, 'XI': 11
  };
  const parts = partStr.trim().split(/\s+/);
  if (parts.length >= 2) {
    const roman = parts[1].toUpperCase();
    if (romanMap[roman]) {
      return `Part ${romanMap[roman]}`;
    }
  }
  return partStr;
};

export const PartDivider: React.FC<PartDividerProps> = ({ part }) => {
  const partLabel = formatPartLabel(part.partNumber);

  return (
    <section
      id={`part-${part.partNumber.replace(/\s+/g, '-').toLowerCase()}`}
      className="part-divider-section min-h-screen print:min-h-screen print:h-screen flex flex-col justify-between items-center text-center px-6 py-12 sm:p-14 md:p-20 my-8 print:my-0 bg-[#FFFFFF] text-[#1A1A1A] border-b border-[rgba(0,0,0,0.06)] print:border-none relative overflow-hidden"
      style={{
        pageBreakBefore: 'always',
        pageBreakAfter: 'always',
        breakBefore: 'page',
        breakAfter: 'page'
      }}
    >
      {/* Top Meta Label (e.g. "Part 1" in gold/bronze italic serif) */}
      <div className="w-full pt-4 sm:pt-8 flex justify-center">
        <span className="font-serif italic text-3xl sm:text-4xl md:text-5xl text-[#A67C38] font-normal">
          {partLabel}
        </span>
      </div>

      {/* Main Content Area: Title, Hairline Divider, Description, and Chapter Index */}
      <div className="w-full max-w-4xl mx-auto my-auto py-8 sm:py-12">
        {/* Massive High-Contrast Magazine Poster Headline (Unbolded, High-Attitude Serif) */}
        <h2 className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-[5.5rem] xl:text-[6.25rem] text-[#000000] font-normal uppercase tracking-tight leading-[0.93] max-w-4xl mx-auto">
          {part.title}
        </h2>

        {/* Clean Single Architectural Hairline Rule */}
        <div className="w-full max-w-xl sm:max-w-2xl mx-auto h-[1px] bg-[#111111] my-8 sm:my-10 opacity-90"></div>

        {/* Italic Serif Editorial Description */}
        <p className="font-serif italic text-base sm:text-lg md:text-xl text-[#222222] max-w-xl sm:max-w-2xl mx-auto leading-relaxed px-2 font-normal">
          {part.description}
        </p>

        {/* Included Chapters Table (Two-column layout matching reference design) */}
        {part.chapters && part.chapters.length > 0 && (
          <div className="mt-14 sm:mt-20 md:mt-24 w-full max-w-xl sm:max-w-2xl mx-auto px-2">
            <div className="grid grid-cols-[auto_1fr] gap-x-8 sm:gap-x-12 gap-y-3 sm:gap-y-4 text-left">
              {part.chapters.map((ch) => {
                const chapterLabel = typeof ch.number === 'number'
                  ? `CHAPTER ${ch.number}`
                  : String(ch.number).toUpperCase();

                return (
                  <React.Fragment key={ch.romanNumeral || ch.number}>
                    <span className="font-serif text-xs sm:text-[13px] tracking-[0.18em] text-[#111111] font-normal uppercase whitespace-nowrap pt-0.5">
                      {chapterLabel}
                    </span>
                    <span className="font-serif italic text-xs sm:text-[14px] md:text-[15px] text-[#222222] leading-normal">
                      {ch.title}
                    </span>
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Spacer for balanced vertical rhythm */}
      <div className="w-full pb-4 sm:pb-8"></div>
    </section>
  );
};


