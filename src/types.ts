export interface CalloutBox {
  type: 'ancient-echo' | 'thought-experiment' | 'cosmic-comedy' | 'wonder-moment' | 'central-question' | 'devils-advocate' | 'honest-answer' | 'final-reflection';
  title: string;
  subtitle?: string;
  content: string[];
}

export interface Chapter {
  number: number | string; // 1-28 or 'PROLOGUE' or 'EPILOGUE'
  romanNumeral: string;
  title: string;
  subtitle?: string;
  fields?: string;
  svgTheme: string;
  leadParagraph: string;
  bulletPoints: string[];
  narrativeSections: {
    heading?: string;
    paragraphs: string[];
  }[];
  callouts?: CalloutBox[];
  conclusion?: string;
}

export interface BookPart {
  partNumber: string; // 'PART I', 'PART II', etc.
  title: string;
  description: string;
  chapters: Chapter[];
}
