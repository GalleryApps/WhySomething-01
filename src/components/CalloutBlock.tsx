import React from 'react';
import { CalloutBox } from '../types';

interface CalloutBlockProps {
  callout: CalloutBox;
}

// Helper to render inline markdown (bold/italic) without raw asterisks
export const renderFormattedText = (text: string): React.ReactNode => {
  // Replace **bold** with <strong> and *italic* with <em>
  const parts: React.ReactNode[] = [];
  // Regex to match **bold** or *italic*
  const regex = /(\*\*([^*]+)\*\*|\*([^*]+)\*)/g;
  let lastIndex = 0;
  let match;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    if (match[2]) {
      // Bold
      parts.push(<strong key={match.index} className="font-semibold text-[#111111]">{match[2]}</strong>);
    } else if (match[3]) {
      // Italic
      parts.push(<em key={match.index} className="italic text-[#222222]">{match[3]}</em>);
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts.length > 0 ? parts : text;
};

export const CalloutBlock: React.FC<CalloutBlockProps> = ({ callout }) => {
  const isFinalReflection = callout.type === 'final-reflection' || callout.title.includes('Great Arc of Existence');

  // Strip prefix from title if already present in badge
  const cleanTitle = callout.title
    ? callout.title.replace(/^(Central Question|Thought Experiment|Ancient Echo|Wonder Moment|Devil's Advocate|Cosmic Comedy|The Honest Answer|Final Reflection):\s*/i, '')
    : '';

  // Bespoke, majestic frame for the Final Reflection / Great Arc of Existence
  if (isFinalReflection) {
    const isGreatArc = callout.title.includes('Great Arc of Existence');

    return (
      <aside className="my-16 relative break-inside-avoid text-[#1A1A1A]">
        {/* Outer Fine Parchment Card with Gold Filigree Accents */}
        <div className="relative p-8 sm:p-12 md:p-14 bg-gradient-to-b from-[#FDFBF7] via-[#FFFDF9] to-[#FBF8F2] border-2 border-[#D4AF37]/50 shadow-[0_10px_35px_rgba(212,175,55,0.09)] rounded-none overflow-hidden">
          
          {/* Inner Inset Border */}
          <div className="absolute inset-2 sm:inset-3.5 border border-[#8B5A2B]/25 pointer-events-none" />

          {/* Ornate Gold Corner Flourishes */}
          <div className="absolute top-4 left-4 text-[#D4AF37] font-serif text-sm select-none opacity-80">❖</div>
          <div className="absolute top-4 right-4 text-[#D4AF37] font-serif text-sm select-none opacity-80">❖</div>
          <div className="absolute bottom-4 left-4 text-[#D4AF37] font-serif text-sm select-none opacity-80">❖</div>
          <div className="absolute bottom-4 right-4 text-[#D4AF37] font-serif text-sm select-none opacity-80">❖</div>

          {/* Top Label with Symmetrical Rules */}
          <div className="flex items-center justify-center space-x-3 mb-5">
            <div className="h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37] to-[#8B5A2B] flex-1 max-w-[100px] sm:max-w-[140px]" />
            <span className="font-trajan text-xs sm:text-[13px] uppercase tracking-[0.32em] text-[#8B5A2B] font-bold">
              Final Reflection
            </span>
            <div className="h-[1px] bg-gradient-to-l from-transparent via-[#D4AF37] to-[#8B5A2B] flex-1 max-w-[100px] sm:max-w-[140px]" />
          </div>

          {/* Master Title */}
          <h4 className="font-display text-3xl sm:text-4xl md:text-[2.65rem] text-[#111111] mb-4 text-center leading-tight tracking-[0.03em] font-normal max-w-2xl mx-auto">
            {cleanTitle || 'The Great Arc of Existence'}
          </h4>

          {callout.subtitle && (
            <p className="font-serif italic text-base sm:text-lg text-[#6A635B] text-center mb-8 max-w-xl mx-auto">
              {callout.subtitle}
            </p>
          )}

          {/* Custom Ascending Layout for The Great Arc of Existence */}
          {isGreatArc ? (
            <div className="space-y-7 max-w-2xl mx-auto pt-2">
              {/* Opening Contemplation */}
              <div className="text-center font-serif text-lg sm:text-[1.25rem] text-[#2A2621] leading-[1.8] italic">
                <p>
                  Perhaps the strangest, most beautiful fact of all is not simply that the universe exists.
                </p>
                <p className="mt-2 text-[#4A433B]">
                  Perhaps it is this unbroken, ascending journey:
                </p>
              </div>

              {/* Ascending Ladder Steps */}
              <div className="my-8 py-6 px-4 sm:px-8 bg-[#F8F5EE]/70 border-y border-[#D4AF37]/30 rounded-none space-y-3.5 text-center">
                <div className="font-serif text-lg sm:text-xl text-[#1A1A1A] tracking-wide flex items-center justify-center space-x-3">
                  <span className="text-[#8B5A2B] font-trajan text-xs uppercase tracking-widest opacity-70">I.</span>
                  <span className="font-medium text-[#111111]">Something exists.</span>
                </div>
                
                <div className="font-serif text-lg sm:text-xl text-[#1A1A1A] tracking-wide flex items-center justify-center space-x-3">
                  <span className="text-[#8B5A2B] font-trajan text-xs uppercase tracking-widest opacity-70">II.</span>
                  <span className="font-medium text-[#111111]">Something became complex.</span>
                </div>

                <div className="font-serif text-lg sm:text-xl text-[#1A1A1A] tracking-wide flex items-center justify-center space-x-3">
                  <span className="text-[#8B5A2B] font-trajan text-xs uppercase tracking-widest opacity-70">III.</span>
                  <span className="font-medium text-[#111111]">Something became alive.</span>
                </div>

                <div className="font-serif text-lg sm:text-xl text-[#1A1A1A] tracking-wide flex items-center justify-center space-x-3">
                  <span className="text-[#8B5A2B] font-trajan text-xs uppercase tracking-widest opacity-70">IV.</span>
                  <span className="font-medium text-[#111111]">Something became conscious.</span>
                </div>

                <div className="pt-2 text-[#8B5A2B] font-serif italic text-base sm:text-lg select-none">
                  And then —
                </div>

                {/* The Transcendent Climax Step */}
                <div className="pt-1 pb-1 font-serif text-xl sm:text-[1.35rem] text-[#8B5A2B] font-semibold tracking-wide">
                  Something looked up at the stars and began asking why.
                </div>
              </div>

              {/* The Participatory Loop Synthesis */}
              <p className="font-serif text-[1.12rem] sm:text-[1.22rem] text-[#2A2621] leading-[1.8] text-center italic max-w-xl mx-auto">
                In the final reckoning, that asking is not an unanswered query waiting for a back-of-the-book solution. It is John Archibald Wheeler's participatory loop made manifest: the universe bending back upon itself, using human minds to bear witness to its own existence.
              </p>

              {/* Grand Final Resolution Plaque */}
              <div className="mt-8 p-6 sm:p-7 bg-gradient-to-r from-[#F5EFE6] via-[#FAF4EA] to-[#F5EFE6] border border-[#D4AF37]/60 text-center shadow-sm">
                <p className="font-serif italic text-base sm:text-lg text-[#5A5043] mb-2">
                  Why is there something rather than nothing?
                </p>
                <p className="font-display text-xl sm:text-2xl md:text-[1.65rem] text-[#111111] font-medium leading-snug tracking-wide text-[#8B5A2B]">
                  Because something needed to be here to ask.
                </p>
              </div>
            </div>
          ) : (
            /* General Final Reflection Content */
            <div className="space-y-4 font-serif text-[1.15rem] sm:text-[1.25rem] text-[#1A1A1A] leading-[1.8] max-w-2xl mx-auto text-center italic pt-2">
              {callout.content.map((p, idx) => (
                <p key={idx} className="tracking-wide">
                  {renderFormattedText(p)}
                </p>
              ))}
            </div>
          )}

          {/* Bottom Elegant Flourish */}
          <div className="flex items-center justify-center space-x-3 mt-8">
            <div className="h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37] to-[#8B5A2B] flex-1 max-w-[100px] sm:max-w-[140px]" />
            <span className="text-[#D4AF37] text-sm select-none">❖</span>
            <div className="h-[1px] bg-gradient-to-l from-transparent via-[#D4AF37] to-[#8B5A2B] flex-1 max-w-[100px] sm:max-w-[140px]" />
          </div>

        </div>
      </aside>
    );
  }

  // Standard Magazine Callout Block for other types
  const getBadgeLabel = () => {
    switch (callout.type) {
      case 'ancient-echo':
        return 'Ancient Echo';
      case 'thought-experiment':
        return 'Thought Experiment';
      case 'cosmic-comedy':
        return 'Cosmic Comedy';
      case 'wonder-moment':
        return 'Wonder Moment';
      case 'central-question':
        return 'Central Question';
      case 'devils-advocate':
        return "Devil's Advocate";
      case 'honest-answer':
        return 'The Honest Answer';
      default:
        return 'Callout';
    }
  };

  return (
    <aside className="magazine-callout my-12 py-6 px-4 sm:px-10 text-[#1A1A1A] break-inside-avoid relative text-center">
      {/* Top Elegant Divider */}
      <div className="flex items-center justify-center space-x-3 mb-6">
        <div className="h-[1px] bg-gradient-to-r from-transparent via-[#8B5A2B]/40 to-[#8B5A2B] flex-1 max-w-[140px]" />
        <span className="text-[#8B5A2B] text-xs font-serif select-none">❖</span>
        <div className="h-[1px] bg-gradient-to-l from-transparent via-[#8B5A2B]/40 to-[#8B5A2B] flex-1 max-w-[140px]" />
      </div>

      {/* Magazine Element Label */}
      <span className="font-trajan text-xs sm:text-sm uppercase tracking-[0.28em] text-[#8B5A2B] font-bold mb-3 block">
        {getBadgeLabel()}
      </span>

      {/* Title */}
      {cleanTitle && (
        <h5 className="font-display font-medium text-2xl sm:text-3xl text-[#111111] mb-4 leading-snug tracking-wide max-w-xl mx-auto">
          {cleanTitle}
        </h5>
      )}

      {callout.subtitle && (
        <p className="font-serif italic text-base text-[#666666] mb-5 max-w-lg mx-auto">
          {callout.subtitle}
        </p>
      )}

      {/* Enlarged Text Content (Magazine Editorial Style) */}
      <div className="space-y-4 font-serif text-[1.22rem] sm:text-[1.32rem] text-[#1A1A1A] leading-[1.75] max-w-2xl mx-auto text-center italic">
        {callout.content.map((p, idx) => (
          <p key={idx} className="tracking-wide">
            {renderFormattedText(p)}
          </p>
        ))}
      </div>

      {/* Bottom Elegant Divider */}
      <div className="flex items-center justify-center space-x-3 mt-6">
        <div className="h-[1px] bg-gradient-to-r from-transparent via-[#8B5A2B]/40 to-[#8B5A2B] flex-1 max-w-[140px]" />
        <span className="text-[#8B5A2B] text-xs font-serif select-none">❖</span>
        <div className="h-[1px] bg-gradient-to-l from-transparent via-[#8B5A2B]/40 to-[#8B5A2B] flex-1 max-w-[140px]" />
      </div>
    </aside>
  );
};
