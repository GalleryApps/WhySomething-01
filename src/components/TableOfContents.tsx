import React from 'react';
import { PROLOGUE_DATA, PARTS_DATA, EPILOGUE_DATA, CHAPTER_PAGE_NUMBERS, PART_PAGE_NUMBERS } from '../data/bookData';

export const TableOfContents: React.FC = () => {
  return (
    <nav
      id="toc"
      aria-label="Table of Contents"
      className="toc-page min-h-[90vh] print:min-h-screen w-full max-w-3xl mx-auto py-16 md:py-24 px-6 sm:px-8 text-[#1A1A1A] border-b border-[rgba(0,0,0,0.06)] print:border-none"
      style={{
        pageBreakAfter: 'always',
        breakAfter: 'page'
      }}
    >
      <header className="mb-10 text-center">
        <span className="font-trajan text-sm tracking-[0.25em] text-[#8B5A2B] uppercase block mb-2 font-semibold">
          HarperCollins Academic Edition
        </span>
        <h2 className="font-display text-[34px] sm:text-[38px] text-[#1A1A1A] font-normal tracking-[0.08em] uppercase">
          Table of Contents
        </h2>
      </header>

      {/* Single Column Table of Contents List */}
      <div className="font-serif text-[1.05rem] space-y-8">
        {/* Frontmatter Links */}
        <div className="space-y-3 pb-4 border-b border-[rgba(0,0,0,0.08)]">
          <a
            href="#prologue-spread"
            className="flex justify-between items-baseline py-1 group hover:text-[#8B5A2B] transition-colors"
          >
            <span className="font-medium text-[#1A1A1A] group-hover:text-[#8B5A2B]">
              <span className="font-trajan text-xs text-[#8B5A2B] mr-2 uppercase tracking-wider">Prologue:</span>
              {PROLOGUE_DATA.title}
            </span>
            <span className="font-mono text-xs text-[#777777] font-medium ml-4 shrink-0">
              {CHAPTER_PAGE_NUMBERS['PROLOGUE']}
            </span>
          </a>
        </div>

        {/* Parts and Chapters */}
        {PARTS_DATA.map((part) => (
          <div key={part.partNumber} className="space-y-2.5 pt-2">
            <div className="flex justify-between items-baseline">
              <div className="font-trajan text-base uppercase tracking-[0.15em] text-[#8B5A2B] font-bold">
                {part.partNumber}: {part.title}
              </div>
              <span className="font-mono text-xs text-[#8B5A2B] font-semibold ml-4 shrink-0">
                {PART_PAGE_NUMBERS[part.partNumber]}
              </span>
            </div>
            <div className="space-y-2 pl-3 border-l-2 border-[rgba(139,90,43,0.25)]">
              {part.chapters.map((ch) => (
                <a
                  key={ch.romanNumeral}
                  href={`#chapter-${ch.number}-section`}
                  className="flex justify-between items-baseline py-0.5 group hover:text-[#8B5A2B] transition-colors"
                >
                  <span className="text-[#1A1A1A] group-hover:text-[#8B5A2B] transition-colors pr-4 text-sm sm:text-base">
                    <span className="font-trajan text-xs text-[#8B5A2B] mr-2 inline-block font-semibold">
                      Chapter {ch.number}:
                    </span>
                    {ch.title}
                  </span>
                  <span className="font-mono text-xs text-[#777777] font-medium ml-4 shrink-0">
                    {CHAPTER_PAGE_NUMBERS[ch.number]}
                  </span>
                </a>
              ))}
            </div>
          </div>
        ))}

        {/* Epilogue Link */}
        <div className="pt-4 border-t border-[rgba(0,0,0,0.08)]">
          <a
            href="#epilogue-spread"
            className="flex justify-between items-baseline py-1 group hover:text-[#8B5A2B] transition-colors"
          >
            <span className="font-medium text-[#1A1A1A] group-hover:text-[#8B5A2B]">
              <span className="font-trajan text-xs text-[#8B5A2B] mr-2 uppercase tracking-wider">Epilogue:</span>
              {EPILOGUE_DATA.title}
            </span>
            <span className="font-mono text-xs text-[#777777] font-medium ml-4 shrink-0">
              {CHAPTER_PAGE_NUMBERS['EPILOGUE']}
            </span>
          </a>
        </div>
      </div>
    </nav>
  );
};
