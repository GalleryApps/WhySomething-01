import jsPDF from 'jspdf';
import { BOOK_METADATA, PROLOGUE_DATA, PARTS_DATA, EPILOGUE_DATA } from '../data/bookData';
import { Chapter, BookPart } from '../types';

export async function generateBookPDF(onProgress?: (msg: string) => void): Promise<void> {
  if (onProgress) onProgress('Initializing PDF document...');

  // Create standard A4 portrait PDF document (210 x 297 mm)
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  const pageWidth = 210;
  const pageHeight = 297;
  const marginX = 20;
  const contentWidth = pageWidth - marginX * 2; // 170 mm
  let pageNumber = 1;

  // Helper: Draw page header/footer for narrative pages
  const drawPageFooter = (pg: number) => {
    doc.setFont('times', 'italic');
    doc.setFontSize(9);
    doc.setTextColor(120, 120, 120);
    doc.text(`— ${pg} —`, pageWidth / 2, pageHeight - 12, { align: 'center' });
  };

  // Helper: Draw subtle sacred geometry background in pure vector lines on dark pages
  const drawSacredGeometryPattern = (cx: number, cy: number, radius: number) => {
    doc.setDrawColor(255, 255, 255);
    doc.setLineWidth(0.15);

    // Concentric circles
    doc.circle(cx, cy, radius);
    doc.circle(cx, cy, radius * 0.75);
    doc.circle(cx, cy, radius * 0.5);
    doc.circle(cx, cy, radius * 0.25);

    // Hexagram triangles
    const r = radius * 0.85;
    const p1 = [cx, cy - r];
    const p2 = [cx + r * 0.866, cy + r * 0.5];
    const p3 = [cx - r * 0.866, cy + r * 0.5];
    doc.triangle(p1[0], p1[1], p2[0], p2[1], p3[0], p3[1]);

    const q1 = [cx, cy + r];
    const q2 = [cx + r * 0.866, cy - r * 0.5];
    const q3 = [cx - r * 0.866, cy - r * 0.5];
    doc.triangle(q1[0], q1[1], q2[0], q2[1], q3[0], q3[1]);

    // Outer boundary ring
    doc.circle(cx, cy, radius * 1.05);
  };

  // 1. COVER / TITLE PAGE (PAGE 1)
  if (onProgress) onProgress('Rendering Cover Page...');
  doc.setFillColor(0, 0, 0);
  doc.rect(0, 0, pageWidth, pageHeight, 'F');

  // Vector sacred geometry on cover
  drawSacredGeometryPattern(pageWidth / 2, pageHeight / 2, 75);

  // Main Title
  doc.setFont('times', 'bold');
  doc.setFontSize(26);
  doc.setTextColor(255, 255, 255);
  const coverTitleLines = doc.splitTextToSize(BOOK_METADATA.title, 160);
  doc.text(coverTitleLines, pageWidth / 2, 95, { align: 'center' });

  // Gold separator line & diamond
  doc.setDrawColor(212, 175, 55);
  doc.setLineWidth(0.5);
  doc.line(pageWidth / 2 - 30, 132, pageWidth / 2 + 30, 132);
  doc.setFillColor(212, 175, 55);
  doc.rect(pageWidth / 2 - 1, 131, 2, 2, 'F');

  // Subtitle in rich gold
  doc.setFont('times', 'normal');
  doc.setFontSize(12.5);
  doc.setTextColor(225, 185, 65);
  const coverSubLines = doc.splitTextToSize(BOOK_METADATA.subtitle.toUpperCase(), 145);
  doc.text(coverSubLines, pageWidth / 2, 146, { align: 'center' });

  // Author & Date (Demure, spaced, without "By")
  const authorClean = BOOK_METADATA.author.replace(/^By\s+/i, '');
  const authorSpaced = authorClean.toUpperCase().split('').join(' ');
  doc.setFont('times', 'normal');
  doc.setFontSize(10.5);
  doc.setTextColor(235, 228, 218);
  doc.text(authorSpaced, pageWidth / 2, 252, { align: 'center' });

  doc.setFont('courier', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(140, 135, 125);
  doc.text(`${BOOK_METADATA.date} EDITION`, pageWidth / 2, 262, { align: 'center' });

  // 2. RESERVE TABLE OF CONTENTS PAGES (PAGES 2 & 3)
  if (onProgress) onProgress('Reserving Manuscript Index folios...');
  doc.addPage();
  pageNumber++;
  doc.addPage();
  pageNumber++;

  const chapterStartPages: Record<string | number, number> = {};
  const partStartPages: Record<string, number> = {};

  // Helper: Render dedicated black Chapter Title Page
  const renderArtPage = (title: string, chapterNumber: number | string, subtitle?: string) => {
    doc.addPage();
    pageNumber++;
    chapterStartPages[chapterNumber] = pageNumber;
    doc.setFillColor(0, 0, 0);
    doc.rect(0, 0, pageWidth, pageHeight, 'F');

    let curArtY = 85;

    if (typeof chapterNumber === 'number') {
      // Small "CHAPTER" tracking label
      doc.setFont('times', 'bold');
      doc.setFontSize(10.5);
      doc.setTextColor(212, 175, 55);
      doc.text('CHAPTER', pageWidth / 2, curArtY, { align: 'center' });
      curArtY += 16;

      // Huge Magazine Style Arabic Numeral
      doc.setFont('times', 'normal');
      doc.setFontSize(54);
      doc.setTextColor(212, 175, 55);
      doc.text(String(chapterNumber), pageWidth / 2, curArtY, { align: 'center' });
      curArtY += 22;
    } else {
      // PROLOGUE / EPILOGUE
      doc.setFont('times', 'bold');
      doc.setFontSize(18);
      doc.setTextColor(212, 175, 55);
      doc.text(String(chapterNumber).toUpperCase(), pageWidth / 2, curArtY + 10, { align: 'center' });
      curArtY += 28;
    }

    // Chapter Title
    doc.setFont('times', 'normal');
    doc.setFontSize(21);
    doc.setTextColor(255, 255, 255);
    const titleLines = doc.splitTextToSize(title.toUpperCase(), 145);
    doc.text(titleLines, pageWidth / 2, curArtY, { align: 'center' });

    // Small Gold dividing bar
    const dividerY = curArtY + titleLines.length * 8 + 4;
    doc.setDrawColor(212, 175, 55);
    doc.setLineWidth(0.5);
    doc.line(pageWidth / 2 - 18, dividerY, pageWidth / 2 + 18, dividerY);

    if (subtitle) {
      doc.setFont('times', 'italic');
      doc.setFontSize(11);
      doc.setTextColor(220, 220, 215);
      const subLines = doc.splitTextToSize(subtitle, 135);
      doc.text(subLines, pageWidth / 2, dividerY + 12, { align: 'center' });
    }
  };

  // Helper: Format Part Number ("PART I" -> "Part 1")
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

  // Helper: Render dedicated white magazine Part Divider Page
  const renderPartDividerPage = (part: BookPart) => {
    doc.addPage();
    pageNumber++;
    partStartPages[part.partNumber] = pageNumber;
    doc.setFillColor(255, 255, 255);
    doc.rect(0, 0, pageWidth, pageHeight, 'F');

    // Top Label: "Part 1" (Italic serif, Gold/Bronze)
    const partLabel = formatPartLabel(part.partNumber);
    doc.setFont('times', 'italic');
    doc.setFontSize(26);
    doc.setTextColor(166, 124, 56); // Warm gold/bronze
    doc.text(partLabel, pageWidth / 2, 50, { align: 'center' });

    // Huge Display Part Title (Magazine Poster Headline, Unbolded, High Impact)
    doc.setFont('times', 'normal');
    doc.setFontSize(33);
    doc.setTextColor(0, 0, 0);
    const titleLines = doc.splitTextToSize(part.title.toUpperCase(), 160);
    let curY = 78;
    doc.text(titleLines, pageWidth / 2, curY, { align: 'center' });
    curY += titleLines.length * 11.5 + 6;

    // Single Architectural Hairline Rule
    doc.setDrawColor(20, 20, 20);
    doc.setLineWidth(0.4);
    doc.line(pageWidth / 2 - 60, curY, pageWidth / 2 + 60, curY);
    curY += 12;

    // Editorial Description (Italic serif)
    doc.setFont('times', 'italic');
    doc.setFontSize(11.5);
    doc.setTextColor(34, 34, 34);
    const descLines = doc.splitTextToSize(part.description, 130);
    doc.text(descLines, pageWidth / 2, curY, { align: 'center' });
    curY += descLines.length * 6 + 22;

    // Chapter Index Table (Two columns)
    if (part.chapters && part.chapters.length > 0) {
      const tableLeftX = pageWidth / 2 - 65;
      const titleColX = tableLeftX + 32;

      for (let i = 0; i < part.chapters.length; i++) {
        const ch = part.chapters[i];
        const chLabel = typeof ch.number === 'number' ? `CHAPTER ${ch.number}` : String(ch.number).toUpperCase();

        doc.setFont('times', 'normal');
        doc.setFontSize(8.5);
        doc.setTextColor(17, 17, 17);
        doc.text(chLabel, tableLeftX, curY);

        doc.setFont('times', 'italic');
        doc.setFontSize(9.5);
        doc.setTextColor(34, 34, 34);
        const chTitleLines = doc.splitTextToSize(ch.title, 98);
        doc.text(chTitleLines, titleColX, curY);

        curY += Math.max(chTitleLines.length * 4.8, 5.5) + 3;
      }
    }
  };

  // Helper: Render complete Narrative chapter
  const renderChapterNarrative = (chapter: Chapter) => {
    doc.addPage();
    pageNumber++;
    doc.setFillColor(255, 255, 255); // Pure white paper
    doc.rect(0, 0, pageWidth, pageHeight, 'F');

    let curY = 32;

    const checkNewPage = (neededHeight: number) => {
      if (curY + neededHeight > pageHeight - 25) {
        drawPageFooter(pageNumber);
        doc.addPage();
        pageNumber++;
        doc.setFillColor(255, 255, 255); // Pure white paper
        doc.rect(0, 0, pageWidth, pageHeight, 'F');
        curY = 30;
      }
    };

    // Header Label: "Chapter X" or "Prologue"
    const chapterHeaderLabel = typeof chapter.number === 'number'
      ? `CHAPTER ${chapter.number}`
      : String(chapter.number).toUpperCase();

    doc.setFont('times', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(139, 90, 43); // Aged Bronze
    doc.text(chapterHeaderLabel, marginX, curY);
    curY += 8;

    // Full Chapter Title (Playfair Display equivalent, 22pt)
    doc.setFont('times', 'normal');
    doc.setFontSize(21);
    doc.setTextColor(26, 26, 26);
    const titleLines = doc.splitTextToSize(chapter.title, contentWidth);
    doc.text(titleLines, marginX, curY);
    curY += titleLines.length * 9 + 4;

    // Subtitle if present
    if (chapter.subtitle) {
      doc.setFont('times', 'italic');
      doc.setFontSize(11);
      doc.setTextColor(85, 85, 85);
      const subLines = doc.splitTextToSize(chapter.subtitle, contentWidth);
      doc.text(subLines, marginX, curY);
      curY += subLines.length * 6 + 8;
    }

    // Lead paragraph
    doc.setFont('times', 'normal');
    doc.setFontSize(11.5);
    doc.setTextColor(17, 17, 17);
    const leadLines = doc.splitTextToSize(chapter.leadParagraph, contentWidth);
    checkNewPage(leadLines.length * 6.2);
    doc.text(leadLines, marginX, curY);
    curY += leadLines.length * 6.2 + 8;

    // Bullet points
    if (chapter.bulletPoints && chapter.bulletPoints.length > 0) {
      chapter.bulletPoints.forEach((pt) => {
        const ptLines = doc.splitTextToSize(`—  ${pt}`, contentWidth - 4);
        checkNewPage(ptLines.length * 5.8 + 2);
        doc.setFont('times', 'normal');
        doc.setFontSize(10.5);
        doc.setTextColor(35, 35, 35);
        doc.text(ptLines, marginX + 4, curY);
        curY += ptLines.length * 5.8 + 3;
      });
      curY += 6;
    }

    // Narrative sections
    chapter.narrativeSections.forEach((sec) => {
      if (sec.heading) {
        checkNewPage(18);
        doc.setFont('times', 'bold');
        doc.setFontSize(14);
        doc.setTextColor(26, 26, 26);
        doc.text(sec.heading, marginX, curY);
        curY += 7;

        // Thin accent underline
        doc.setDrawColor(139, 90, 43);
        doc.setLineWidth(0.3);
        doc.line(marginX, curY, marginX + 40, curY);
        curY += 6;
      }

      sec.paragraphs.forEach((p) => {
        const subParas = p.split('\n\n');
        subParas.forEach((subP) => {
          if (!subP.trim()) return;
          const isQuote = subP.startsWith('>') || subP.startsWith(' >');
          const cleaned = subP.replace(/^>\s*/, '').replace(/\*\*(.*?)\*\*/g, '$1').replace(/\*(.*?)\*/g, '$1');
          
          if (isQuote) {
            doc.setFont('times', 'italic');
            doc.setFontSize(10);
            doc.setTextColor(60, 60, 60);
            const pLines = doc.splitTextToSize(cleaned, contentWidth - 12);
            checkNewPage(pLines.length * 5.4 + 4);
            doc.setDrawColor(139, 90, 43);
            doc.setLineWidth(0.4);
            doc.line(marginX + 2, curY, marginX + 2, curY + pLines.length * 5.4);
            doc.text(pLines, marginX + 6, curY + 2);
            curY += pLines.length * 5.4 + 6;
          } else {
            doc.setFont('times', 'normal');
            doc.setFontSize(10.5);
            doc.setTextColor(26, 26, 26);
            const pLines = doc.splitTextToSize(cleaned, contentWidth);
            checkNewPage(pLines.length * 5.6 + 4);
            doc.text(pLines, marginX, curY);
            curY += pLines.length * 5.6 + 4.5;
          }
        });
      });
    });

    // Synthesis Conclusion
    if (chapter.conclusion) {
      const cleanedConc = chapter.conclusion
        .replace(/\*\*(.*?)\*\*/g, '$1')
        .replace(/\*(.*?)\*/g, '$1')
        .replace(/---/g, '')
        .trim();
      const concLines = doc.splitTextToSize(cleanedConc, contentWidth);
      const concHeight = concLines.length * 5.6 + 18;
      checkNewPage(concHeight);

      doc.setDrawColor(139, 90, 43);
      doc.setLineWidth(0.3);
      doc.line(marginX, curY, pageWidth - marginX, curY);
      curY += 6;

      doc.setFont('times', 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(139, 90, 43);
      doc.text('CHAPTER SYNTHESIS', marginX, curY);
      curY += 6;

      doc.setFont('times', 'italic');
      doc.setFontSize(10.5);
      doc.setTextColor(26, 26, 26);
      doc.text(concLines, marginX, curY);
      curY += concLines.length * 5.6 + 8;
    }

    drawPageFooter(pageNumber);
  };

  // 3. PROLOGUE SPREAD
  if (onProgress) onProgress('Compiling Prologue...');
  renderArtPage(
    PROLOGUE_DATA.title,
    PROLOGUE_DATA.number,
    PROLOGUE_DATA.subtitle
  );
  renderChapterNarrative(PROLOGUE_DATA);

  // 4. PARTS I THROUGH X & CHAPTERS 1 THROUGH 28
  for (let pIdx = 0; pIdx < PARTS_DATA.length; pIdx++) {
    const part = PARTS_DATA[pIdx];
    if (onProgress) onProgress(`Compiling ${part.partNumber}: ${part.title}...`);

    // Part Divider Full Page
    renderPartDividerPage(part);

    // Chapters
    for (let cIdx = 0; cIdx < part.chapters.length; cIdx++) {
      const ch = part.chapters[cIdx];
      if (onProgress) onProgress(`Compiling Chapter ${ch.number}: ${ch.title}...`);

      // Chapter Art Page
      renderArtPage(ch.title, ch.number, ch.subtitle);

      // Chapter Narrative
      renderChapterNarrative(ch);
    }
  }

  // 5. EPILOGUE SPREAD
  if (onProgress) onProgress('Compiling Epilogue...');
  renderArtPage(
    EPILOGUE_DATA.title,
    EPILOGUE_DATA.number,
    EPILOGUE_DATA.subtitle
  );
  renderChapterNarrative(EPILOGUE_DATA);

  // 6. BACK COLOPHON PAGE
  if (onProgress) onProgress('Finalizing Document...');
  doc.addPage();
  pageNumber++;
  doc.setFillColor(0, 0, 0);
  doc.rect(0, 0, pageWidth, pageHeight, 'F');
  drawSacredGeometryPattern(pageWidth / 2, pageHeight / 2, 70);

  doc.setFont('times', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(212, 175, 55);
  doc.text('THE FRONTIER REMAINS OPEN', pageWidth / 2, 110, { align: 'center' });

  doc.setFont('times', 'normal');
  doc.setFontSize(26);
  doc.setTextColor(255, 255, 255);
  doc.text("WE DON'T KNOW", pageWidth / 2, 135, { align: 'center' });

  doc.setFont('times', 'italic');
  doc.setFontSize(11);
  doc.setTextColor(200, 200, 200);
  const finalQuote = 'To confess this is not defeatism; it is the highest form of intellectual integrity. Every great leap in human knowledge began with someone having the bravery to say: "I do not know."';
  const fLines = doc.splitTextToSize(finalQuote, 140);
  doc.text(fLines, pageWidth / 2, 165, { align: 'center' });

  // 7. RENDER ACCURATE TABLE OF CONTENTS (PAGES 2 & 3)
  if (onProgress) onProgress('Typesetting Table of Contents with verified page numbers...');

  const drawTocItem = (
    label: string,
    targetPage: number | string,
    y: number,
    isMajor = false,
    indent = 0,
    isPartHeader = false
  ) => {
    doc.setFont('times', isMajor ? 'bold' : (isPartHeader ? 'bold' : 'normal'));
    doc.setFontSize(isMajor ? 10.5 : (isPartHeader ? 10 : 9.5));
    doc.setTextColor(
      isPartHeader ? 139 : (isMajor ? 26 : 40),
      isPartHeader ? 90 : (isMajor ? 26 : 40),
      isPartHeader ? 43 : (isMajor ? 26 : 40)
    );

    const textX = marginX + indent;
    const pageStr = String(targetPage);
    const maxTitleWidth = contentWidth - indent - 22;
    const titleText = doc.splitTextToSize(label, maxTitleWidth)[0];
    doc.text(titleText, textX, y);

    doc.setFont('courier', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(isPartHeader ? 139 : 100, isPartHeader ? 90 : 100, isPartHeader ? 43 : 100);
    doc.text(pageStr, pageWidth - marginX, y, { align: 'right' });

    const titleWidth = doc.getTextWidth(titleText);
    const pageNumWidth = doc.getTextWidth(pageStr);
    const dotsStartX = textX + titleWidth + 3;
    const dotsEndX = pageWidth - marginX - pageNumWidth - 3;

    if (dotsEndX > dotsStartX + 4) {
      const singleDotWidth = doc.getTextWidth('. ');
      const numDots = Math.floor((dotsEndX - dotsStartX) / singleDotWidth);
      const dotStr = '. '.repeat(Math.max(0, numDots));
      doc.text(dotStr, dotsStartX, y);
    }
  };

  // Page 2: Prologue + Parts I through V
  doc.setPage(2);
  doc.setFillColor(255, 255, 255);
  doc.rect(0, 0, pageWidth, pageHeight, 'F');

  let tocY = 28;
  doc.setFont('times', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(139, 90, 43);
  doc.text('MANUSCRIPT INDEX', pageWidth / 2, tocY, { align: 'center' });
  tocY += 8;

  doc.setFont('times', 'normal');
  doc.setFontSize(20);
  doc.setTextColor(26, 26, 26);
  doc.text('TABLE OF CONTENTS', pageWidth / 2, tocY, { align: 'center' });
  tocY += 14;

  drawTocItem(`PROLOGUE: ${PROLOGUE_DATA.title}`, chapterStartPages['PROLOGUE'] || 4, tocY, true, 0);
  tocY += 8;

  for (let p = 0; p < 5; p++) {
    const part = PARTS_DATA[p];
    drawTocItem(`${part.partNumber.toUpperCase()}: ${part.title.toUpperCase()}`, partStartPages[part.partNumber] || (p + 1), tocY, false, 0, true);
    tocY += 5.5;

    part.chapters.forEach((ch) => {
      drawTocItem(`Chapter ${ch.number}: ${ch.title}`, chapterStartPages[ch.number] || ch.number, tocY, false, 4);
      tocY += 5.2;
    });
    tocY += 3;
  }
  drawPageFooter(2);

  // Page 3: Parts VI through X + Epilogue
  doc.setPage(3);
  doc.setFillColor(255, 255, 255);
  doc.rect(0, 0, pageWidth, pageHeight, 'F');

  let tocY2 = 28;
  doc.setFont('times', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(139, 90, 43);
  doc.text('MANUSCRIPT INDEX (CONTINUED)', pageWidth / 2, tocY2, { align: 'center' });
  tocY2 += 16;

  for (let p = 5; p < PARTS_DATA.length; p++) {
    const part = PARTS_DATA[p];
    drawTocItem(`${part.partNumber.toUpperCase()}: ${part.title.toUpperCase()}`, partStartPages[part.partNumber] || (p + 1), tocY2, false, 0, true);
    tocY2 += 5.2;

    part.chapters.forEach((ch) => {
      drawTocItem(`Chapter ${ch.number}: ${ch.title}`, chapterStartPages[ch.number] || ch.number, tocY2, false, 4);
      tocY2 += 4.8;
    });
    tocY2 += 2.5;
  }

  drawTocItem(`EPILOGUE: ${EPILOGUE_DATA.title}`, chapterStartPages['EPILOGUE'] || 195, tocY2 + 2, true, 0);
  drawPageFooter(3);

  // 8. SAVE & DOWNLOAD FILE
  if (onProgress) onProgress('Triggering download...');
  doc.save('why-is-there-something-instead-of-nothing.pdf');
}
