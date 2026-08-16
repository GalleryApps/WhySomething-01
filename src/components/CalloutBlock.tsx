import React from 'react';
import { CalloutBox } from '../types';

interface CalloutBlockProps {
  callout: CalloutBox;
}

export const CalloutBlock: React.FC<CalloutBlockProps> = ({ callout }) => {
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
      case 'final-reflection':
      default:
        return 'Final Reflection';
    }
  };

  return (
    <aside className="callout-box-distinct my-8 p-6 md:p-8 border-l-[3px] border-[#8B5A2B] bg-[#F0EDE8] text-[#1A1A1A] break-inside-avoid">
      <span className="font-trajan text-base uppercase tracking-[0.15em] text-[#8B5A2B] font-bold mb-2 block">
        {getBadgeLabel()}
      </span>

      {callout.title && (
        <h5 className="font-display font-normal text-xl md:text-2xl text-[#1A1A1A] mb-2 leading-snug">
          {callout.title}
        </h5>
      )}

      {callout.subtitle && (
        <p className="font-serif italic text-sm text-[#666666] mb-4">
          {callout.subtitle}
        </p>
      )}

      <div className="space-y-3 font-serif text-[1.05rem] text-[#1A1A1A] leading-[1.75] text-justify hyphens-auto">
        {callout.content.map((p, idx) => (
          <p key={idx} className={p.startsWith('"') ? 'italic text-[#222222]' : ''}>
            {p}
          </p>
        ))}
      </div>
    </aside>
  );
};
