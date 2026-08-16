import React from 'react';
import { TitlePage } from './components/TitlePage';
import { TableOfContents } from './components/TableOfContents';
import { PartDivider } from './components/PartDivider';
import { ChapterArtPage } from './components/ChapterArtPage';
import { ChapterContent } from './components/ChapterContent';
import { FloatingControls } from './components/FloatingControls';
import { PROLOGUE_DATA, PARTS_DATA, EPILOGUE_DATA } from './data/bookData';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#1A1A1A] selection:bg-[#EAEAEA] selection:text-[#1A1A1A]">
      {/* Floating Screen Controls (Export to PDF & Print Actions) */}
      <FloatingControls />

      {/* Main Book Document Wrapper (Continuous 1-column paper format) */}
      <main id="book-print-root" className="book-document w-full mx-auto print:max-w-none print:p-0">
        
        {/* Title / Cover Page */}
        <TitlePage />

        {/* Table of Contents */}
        <TableOfContents />

        {/* PROLOGUE SPREAD */}
        <section id="prologue-spread" className="prologue-container">
          {/* Dedicated Full-Page Prologue Art Page */}
          <ChapterArtPage chapter={PROLOGUE_DATA} />
          {/* Prologue Narrative Content */}
          <ChapterContent chapter={PROLOGUE_DATA} />
        </section>

        {/* PARTS I THROUGH X */}
        {PARTS_DATA.map((part) => (
          <div key={part.partNumber} className="part-wrapper">
            {/* Dedicated Full-Page Part Divider */}
            <PartDivider part={part} />

            {/* Chapters within this Part */}
            {part.chapters.map((chapter) => (
              <section
                key={chapter.romanNumeral}
                id={`chapter-${chapter.number}-section`}
                className="chapter-wrapper"
              >
                {/* 1. Dedicated One-Page Chapter Art Page (Preceding the Chapter) */}
                <ChapterArtPage chapter={chapter} />

                {/* 2. Chapter Narrative Body (Single Column) */}
                <ChapterContent chapter={chapter} />
              </section>
            ))}
          </div>
        ))}

        {/* EPILOGUE SPREAD */}
        <section id="epilogue-spread" className="epilogue-container">
          {/* Dedicated Full-Page Epilogue Art */}
          <ChapterArtPage chapter={EPILOGUE_DATA} />
          {/* Epilogue Narrative Content */}
          <ChapterContent chapter={EPILOGUE_DATA} />
        </section>

        {/* Final Back Page Colophon */}
        <footer
          id="final"
          className="back-colophon min-h-screen print:min-h-screen print:h-screen flex flex-col justify-between items-center text-center p-8 md:p-16 bg-[#0A0A0A] text-[#FFFFFF] border-b border-[rgba(255,255,255,0.1)] print:border-none relative overflow-hidden"
          style={{
            pageBreakBefore: 'always',
            breakBefore: 'page'
          }}
        >
          {/* Sacred geometry background */}
          <svg className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] max-w-[800px] max-h-[800px] opacity-[0.06] pointer-events-none stroke-white fill-none" viewBox="0 0 500 500">
            <circle cx="250" cy="250" r="220" strokeWidth="1.2" strokeDasharray="4,4" />
            <polygon points="250,50 430,370 70,370" strokeWidth="1.2" />
            <polygon points="250,450 430,130 70,130" strokeWidth="1.2" />
            <circle cx="250" cy="250" r="100" strokeWidth="1" />
          </svg>

          {/* Top Spacer */}
          <div className="w-full"></div>

          <div className="relative z-10 max-w-2xl mx-auto space-y-6 my-auto">
            <span className="font-trajan text-lg tracking-[0.2em] text-[#D4AF37] uppercase block">
              The Frontier Remains Open
            </span>

            <h3 className="font-display text-4xl sm:text-5xl text-[#FFFFFF] font-normal tracking-wide">
              We Don't Know
            </h3>

            <p className="font-serif italic text-lg sm:text-xl text-[#CCCCCC] leading-relaxed max-w-xl mx-auto text-center">
              To confess this is not defeatism; it is the highest form of intellectual integrity. Every great leap in human knowledge began with someone having the bravery to say: "I do not know."
            </p>
          </div>

          <div className="relative z-10 font-mono text-xs text-[#888888]">
            Typeset in Playfair Display, Trajan Pro &amp; Merriweather
          </div>
        </footer>

      </main>
    </div>
  );
}
