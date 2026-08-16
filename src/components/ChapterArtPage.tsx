import React from 'react';
import { Chapter } from '../types';

interface ChapterArtPageProps {
  chapter: Chapter;
}

export const ChapterArtPage: React.FC<ChapterArtPageProps> = ({ chapter }) => {
  const getWatermarkText = () => {
    if (typeof chapter.number === 'number') {
      return chapter.number < 10 ? `0${chapter.number}` : `${chapter.number}`;
    }
    if (chapter.number === 'PROLOGUE') return 'P';
    if (chapter.number === 'EPILOGUE') return 'E';
    return String(chapter.number).charAt(0);
  };

  const getArtFieldLabel = () => {
    if (chapter.fields) return chapter.fields;
    if (chapter.number === 'PROLOGUE') return 'Cosmological & Epistemological Inquiry';
    if (chapter.number === 'EPILOGUE') return 'Cosmic Reflection & Philosophical Epilogue';
    return 'Ontology & Natural Philosophy';
  };

  return (
    <section
      id={`art-${typeof chapter.number === 'string' ? chapter.number.toLowerCase() : `ch-${chapter.number}`}`}
      className="art-page-section min-h-screen print:min-h-screen print:h-screen flex flex-col justify-center items-center text-center p-8 md:p-16 my-8 print:my-0 bg-[#0A0A0A] text-[#FFFFFF] border-b border-[rgba(255,255,255,0.08)] print:border-none relative overflow-hidden"
      style={{
        pageBreakBefore: 'always',
        pageBreakAfter: 'always',
        breakBefore: 'page',
        breakAfter: 'page'
      }}
    >
      {/* Sacred Geometry SVG Full Page Background Overlay */}
      <svg className="sacred-geometry-bg" viewBox="0 0 500 500" aria-hidden="true">
        <circle cx="250" cy="250" r="230" strokeWidth="1.2" strokeDasharray="4,4" />
        <circle cx="250" cy="250" r="180" strokeWidth="1" />
        <circle cx="250" cy="250" r="120" strokeWidth="1.5" />
        <circle cx="250" cy="250" r="60" strokeWidth="1" />
        {/* Hexagonal intersections */}
        <polygon points="250,50 423,150 423,350 250,450 77,350 77,150" strokeWidth="1.2" />
        <polygon points="250,450 423,350 423,150 250,50 77,150 77,350" strokeWidth="1.2" strokeDasharray="8,4" />
        {/* Intersecting node circles */}
        <circle cx="250" cy="50" r="25" strokeWidth="0.8" />
        <circle cx="423" cy="150" r="25" strokeWidth="0.8" />
        <circle cx="423" cy="350" r="25" strokeWidth="0.8" />
        <circle cx="250" cy="450" r="25" strokeWidth="0.8" />
        <circle cx="77" cy="350" r="25" strokeWidth="0.8" />
        <circle cx="77" cy="150" r="25" strokeWidth="0.8" />
      </svg>

      {/* Centerpiece Content */}
      <div className="art-page-inner relative z-10 max-w-2xl mx-auto flex flex-col items-center justify-center space-y-4 my-auto">
        {/* Large Watermark Number */}
        <span className="watermark-number font-display text-[140px] leading-none text-[#FFFFFF] opacity-15 select-none block">
          {getWatermarkText()}
        </span>

        {/* Full Chapter Title */}
        <h2 className="font-display text-[34px] font-normal text-[#FFFFFF] tracking-[0.08em] leading-[1.25] uppercase max-w-xl mx-auto">
          {chapter.title}
        </h2>

        {/* Subtitle / Field Focus in Trajan */}
        <div className="pt-2">
          <span className="art-field-focus font-trajan text-lg tracking-[0.2em] text-[#D4AF37] uppercase block">
            Field Focus: {getArtFieldLabel()}
          </span>
        </div>

        {chapter.subtitle && (
          <p className="font-serif italic text-base md:text-lg text-[#BBBBBB] max-w-lg mx-auto pt-2 leading-relaxed">
            {chapter.subtitle}
          </p>
        )}

        <div className="w-16 h-[1px] bg-[rgba(255,255,255,0.25)] mx-auto mt-6"></div>
      </div>
    </section>
  );
};
