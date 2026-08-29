import React from 'react';
import Markdown from 'react-markdown';
import { Chapter } from '../types';
import { CalloutBlock } from './CalloutBlock';

interface ChapterContentProps {
  chapter: Chapter;
}

export const ChapterContent: React.FC<ChapterContentProps> = ({ chapter }) => {
  const chapterId = typeof chapter.number === 'string'
    ? chapter.number.toLowerCase()
    : `chapter-${chapter.number}`;

  // First letter for drop cap in lead paragraph
  const firstLetter = chapter.leadParagraph.charAt(0);
  const remainingLead = chapter.leadParagraph.slice(1);

  const getChapterHeaderLabel = () => {
    if (typeof chapter.number === 'number') {
      return `Chapter ${chapter.number}`;
    }
    if (chapter.number === 'PROLOGUE') return 'Prologue';
    if (chapter.number === 'EPILOGUE') return 'Epilogue';
    return String(chapter.number);
  };

  return (
    <article
      id={chapterId}
      className="chapter-content-section w-full max-w-3xl mx-auto py-16 md:py-24 px-6 sm:px-8 text-[#1A1A1A] border-b border-[rgba(0,0,0,0.06)] print:border-none"
      style={{
        pageBreakAfter: 'always',
        breakAfter: 'page'
      }}
    >
      {/* Chapter Title Header */}
      <header className="mb-10 text-left">
        <span className="font-trajan text-base sm:text-lg tracking-[0.18em] text-[#8B5A2B] uppercase font-semibold mb-2 block">
          {getChapterHeaderLabel()}
        </span>
        <h1 className="font-display text-[32px] sm:text-[36px] text-[#1A1A1A] font-normal tracking-[0.04em] leading-[1.2] mb-3">
          {chapter.title}
        </h1>
        {chapter.subtitle && (
          <p className="font-serif italic text-lg sm:text-xl text-[#555555] leading-relaxed">
            {chapter.subtitle}
          </p>
        )}
      </header>

      {/* Main Single-Column Narrative Body */}
      <div className="main-text font-serif text-[1.0625rem] text-[#1A1A1A] leading-[1.8] text-justify hyphens-auto">
        {/* Lead Paragraph with Drop Cap (if present) */}
        {chapter.leadParagraph && (
          <div className="lead-block mb-8">
            <p className="lead-paragraph">
              <span className="drop-cap-editorial">
                {firstLetter}
              </span>
              {remainingLead}
            </p>
          </div>
        )}

        {/* Outline Bullet Points if present */}
        {chapter.bulletPoints && chapter.bulletPoints.length > 0 && (
          <ul className="outline-list">
            {chapter.bulletPoints.map((point, ptIdx) => (
              <li key={ptIdx}>
                {point}
              </li>
            ))}
          </ul>
        )}

        {/* Narrative Body Sections */}
        <div className="narrative-body space-y-6">
          {chapter.narrativeSections.map((sec, idx) => (
            <section key={idx} className="narrative-section">
              {sec.heading && (
                <div className="section-heading-container">
                  <h2 className="section-heading font-display font-normal text-[24px] sm:text-[26px] text-[#1A1A1A] tracking-[0.04em] mt-10 mb-4 text-left border-b border-[rgba(139,90,43,0.18)] pb-2">
                    {sec.heading}
                  </h2>
                </div>
              )}
              {sec.paragraphs.map((p, pIdx) => (
                <div key={pIdx} className="prose-paragraph mb-4">
                  <Markdown>{p}</Markdown>
                </div>
              ))}
            </section>
          ))}
        </div>

        {/* Callout Boxes / Magazine Features if present */}
        {chapter.callouts && chapter.callouts.length > 0 && (
          <div className="chapter-callouts-container mt-12 space-y-8">
            {chapter.callouts.map((callout, cIdx) => (
              <CalloutBlock key={cIdx} callout={callout} />
            ))}
          </div>
        )}
      </div>
    </article>
  );
};

