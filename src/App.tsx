import React from 'react';
import { TitlePage } from './components/TitlePage';
import { CopyrightPage } from './components/CopyrightPage';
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

      {/* Invisible on Screen - Page Number & Running Footer displayed when converted to PDF */}
      <div className="print-running-footer" aria-hidden="true"></div>

      {/* Main Book Document Wrapper (Continuous 1-column paper format) */}
      <main id="book-print-root" className="book-document w-full mx-auto print:max-w-none print:p-0">
        
        {/* Title / Cover Page */}
        <TitlePage />

        {/* HarperCollins Copyright & CIP Page */}
        <CopyrightPage />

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
          className="back-colophon min-h-screen print:min-h-screen print:h-screen flex flex-col justify-between items-center text-center p-8 sm:p-12 md:p-20 bg-[#050505] text-[#FFFFFF] border-t border-[rgba(255,255,255,0.08)] print:border-none relative overflow-hidden select-text"
          style={{
            pageBreakBefore: 'always',
            breakBefore: 'page'
          }}
        >
          {/* Razor-sharp astronomical and sacred geometry grid */}
          <div className="absolute inset-0 pointer-events-none opacity-20 flex items-center justify-center">
            <svg className="w-full h-full max-w-[900px] max-h-[900px] stroke-[#C5A059] fill-none" viewBox="0 0 600 600">
              {/* Outer boundary circles */}
              <circle cx="300" cy="300" r="280" strokeWidth="0.5" strokeDasharray="3,6" />
              <circle cx="300" cy="300" r="260" strokeWidth="0.8" />
              <circle cx="300" cy="300" r="190" strokeWidth="0.5" strokeDasharray="1,4" />
              <circle cx="300" cy="300" r="120" strokeWidth="0.6" />
              <circle cx="300" cy="300" r="50" strokeWidth="0.4" />

              {/* Crosshair precision axes */}
              <line x1="20" y1="300" x2="580" y2="300" strokeWidth="0.5" strokeDasharray="2,4" />
              <line x1="300" y1="20" x2="300" y2="580" strokeWidth="0.5" strokeDasharray="2,4" />

              {/* Intersecting celestial triangles */}
              <polygon points="300,40 525,430 75,430" strokeWidth="0.8" opacity="0.6" />
              <polygon points="300,560 525,170 75,170" strokeWidth="0.8" opacity="0.6" />

              {/* Cardinal coordinate tick marks */}
              <circle cx="300" cy="40" r="2" fill="#C5A059" />
              <circle cx="300" cy="560" r="2" fill="#C5A059" />
              <circle cx="40" cy="300" r="2" fill="#C5A059" />
              <circle cx="560" cy="300" r="2" fill="#C5A059" />
            </svg>
          </div>

          {/* Top spacer for optical balance */}
          <div className="w-full"></div>

          {/* Centerpiece: Monumental Regular Typography & Epigraph */}
          <div className="relative z-10 max-w-3xl mx-auto space-y-8 sm:space-y-10 my-auto py-12">
            <div className="space-y-4">
              <span className="font-trajan text-xs sm:text-sm tracking-[0.4em] uppercase block text-[#C5A059] font-normal">
                THE FINAL CONFESSION
              </span>

              {/* Main Title: Large, Regular, Never Bold */}
              <h2 className="font-display font-normal text-6xl sm:text-7xl md:text-8xl lg:text-[6.5rem] text-[#FBFBFB] tracking-[0.03em] leading-none uppercase">
                We Don't Know
              </h2>

              <div className="flex items-center justify-center gap-4 pt-2">
                <span className="h-[0.5px] w-12 sm:w-20 bg-gradient-to-r from-transparent to-[#C5A059]"></span>
                <span className="text-[#C5A059] text-xs">✦</span>
                <span className="h-[0.5px] w-12 sm:w-20 bg-gradient-to-l from-transparent to-[#C5A059]"></span>
              </div>
            </div>

            <p className="font-serif italic text-lg sm:text-2xl text-[#D8D4CE] leading-relaxed max-w-2xl mx-auto text-center font-light">
              &ldquo;To confess this is not defeatism; it is the highest form of intellectual integrity. Every great leap in human thought began with someone having the courage to stand at the edge of the dark and whisper: <span className="text-[#FFFFFF] not-italic font-normal">I do not know</span>.&rdquo;
            </p>

            <div className="max-w-xl mx-auto pt-2">
              <p className="font-sans text-xs sm:text-sm text-[#A0988A] leading-relaxed tracking-wide">
                The universe is not a solved formula to be cataloged and filed away. It is an unfolding, self-illuminating mystery—and you are its waking eyes.
              </p>
            </div>
          </div>

          {/* Bottom spacer for optical balance */}
          <div className="w-full"></div>
        </footer>

      </main>
    </div>
  );
}
