import jsPDF from 'jspdf';
import { BOOK_METADATA, PROLOGUE_DATA, PARTS_DATA, EPILOGUE_DATA } from '../data/bookData';
import { Chapter } from '../types';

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
  doc.setFillColor(10, 10, 10);
  doc.rect(0, 0, pageWidth, pageHeight, 'F');

  // Vector sacred geometry on cover
  drawSacredGeometryPattern(pageWidth / 2, pageHeight / 2, 75);

  // Top header label
  doc.setFont('times', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(212, 175, 55); // Aged Gold
  doc.text('A MONOGRAPH IN COSMOLOGY, PHYSICS & ONTOLOGY', pageWidth / 2, 35, { align: 'center' });

  // Main Title
  doc.setFont('times', 'bold');
  doc.setFontSize(28);
  doc.setTextColor(255, 255, 255);
  const coverTitleLines = doc.splitTextToSize(BOOK_METADATA.title, 160);
  doc.text(coverTitleLines, pageWidth / 2, 85, { align: 'center' });

  // Gold separator line
  doc.setDrawColor(212, 175, 55);
  doc.setLineWidth(0.5);
  doc.line(pageWidth / 2 - 30, 120, pageWidth / 2 + 30, 120);

  // Subtitle
  doc.setFont('times', 'normal');
  doc.setFontSize(13);
  doc.setTextColor(212, 175, 55);
  const coverSubLines = doc.splitTextToSize(BOOK_METADATA.subtitle.toUpperCase(), 150);
  doc.text(coverSubLines, pageWidth / 2, 135, { align: 'center' });

  // Tagline
  doc.setFont('times', 'italic');
  doc.setFontSize(11);
  doc.setTextColor(200, 200, 200);
  const tagLines = doc.splitTextToSize(BOOK_METADATA.tagline, 140);
  doc.text(tagLines, pageWidth / 2, 175, { align: 'center' });

  // Author & Date
  doc.setFont('times', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(255, 255, 255);
  doc.text(BOOK_METADATA.author.toUpperCase(), pageWidth / 2, 255, { align: 'center' });

  doc.setFont('courier', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(140, 140, 140);
  doc.text(`${BOOK_METADATA.date} Edition • Complete White Paper`, pageWidth / 2, 265, { align: 'center' });

  // 2. TABLE OF CONTENTS
  if (onProgress) onProgress('Rendering Table of Contents...');
  doc.addPage();
  pageNumber++;
  doc.setFillColor(255, 255, 255); // Pure white paper
  doc.rect(0, 0, pageWidth, pageHeight, 'F');

  let tocY = 30;
  doc.setFont('times', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(139, 90, 43); // Aged Bronze
  doc.text('MANUSCRIPT INDEX', pageWidth / 2, tocY, { align: 'center' });
  tocY += 10;

  doc.setFont('times', 'normal');
  doc.setFontSize(22);
  doc.setTextColor(26, 26, 26);
  doc.text('TABLE OF CONTENTS', pageWidth / 2, tocY, { align: 'center' });
  tocY += 16;

  // Prologue TOC line
  doc.setFont('times', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(26, 26, 26);
  doc.text('PROLOGUE: The Universe Was Under No Obligation to Explain Itself', marginX, tocY);
  doc.setFont('courier', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(100, 100, 100);
  doc.text('. . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 3', pageWidth - marginX - 10, tocY);
  tocY += 8;

  PARTS_DATA.forEach((part) => {
    if (tocY > 260) {
      drawPageFooter(pageNumber);
      doc.addPage();
      pageNumber++;
      doc.setFillColor(255, 255, 255);
      doc.rect(0, 0, pageWidth, pageHeight, 'F');
      tocY = 30;
    }

    doc.setFont('times', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(139, 90, 43);
    doc.text(`${part.partNumber.toUpperCase()}: ${part.title.toUpperCase()}`, marginX, tocY);
    tocY += 6;

    part.chapters.forEach((ch) => {
      if (tocY > 265) {
        drawPageFooter(pageNumber);
        doc.addPage();
        pageNumber++;
        doc.setFillColor(255, 255, 255);
        doc.rect(0, 0, pageWidth, pageHeight, 'F');
        tocY = 30;
      }
      doc.setFont('times', 'normal');
      doc.setFontSize(10);
      doc.setTextColor(35, 35, 35);
      const titleShort = `Chapter ${ch.number}: ${ch.title}`;
      const truncTitle = doc.splitTextToSize(titleShort, 135)[0];
      doc.text(truncTitle, marginX + 4, tocY);

      doc.setFont('courier', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(120, 120, 120);
      doc.text(`. . . Ch. ${ch.number}`, pageWidth - marginX - 15, tocY);
      tocY += 5.5;
    });
    tocY += 3;
  });

  // Epilogue TOC line
  if (tocY > 265) {
    drawPageFooter(pageNumber);
    doc.addPage();
    pageNumber++;
    doc.setFillColor(255, 255, 255);
    doc.rect(0, 0, pageWidth, pageHeight, 'F');
    tocY = 30;
  }
  doc.setFont('times', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(26, 26, 26);
  doc.text('EPILOGUE: The Universe Is Still Here', marginX, tocY);
  doc.setFont('courier', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(100, 100, 100);
  doc.text('. . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . End', pageWidth - marginX - 10, tocY);

  drawPageFooter(pageNumber);

  // Helper: Render dedicated black Art Page
  const renderArtPage = (title: string, watermark: string, fieldFocus: string, subtitle?: string) => {
    doc.addPage();
    pageNumber++;
    doc.setFillColor(10, 10, 10);
    doc.rect(0, 0, pageWidth, pageHeight, 'F');

    // Sacred geometry
    drawSacredGeometryPattern(pageWidth / 2, pageHeight / 2, 70);

    // Large Watermark
    doc.setFont('times', 'bold');
    doc.setFontSize(110);
    doc.setTextColor(35, 35, 35);
    doc.text(watermark, pageWidth / 2, 115, { align: 'center' });

    // Chapter Title
    doc.setFont('times', 'normal');
    doc.setFontSize(22);
    doc.setTextColor(255, 255, 255);
    const titleLines = doc.splitTextToSize(title.toUpperCase(), 145);
    doc.text(titleLines, pageWidth / 2, 150, { align: 'center' });

    // Subtitle in Aged Gold
    doc.setFont('times', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(212, 175, 55);
    doc.text(`FIELD FOCUS: ${fieldFocus.toUpperCase()}`, pageWidth / 2, 185, { align: 'center' });

    if (subtitle) {
      doc.setFont('times', 'italic');
      doc.setFontSize(10);
      doc.setTextColor(190, 190, 190);
      const subLines = doc.splitTextToSize(subtitle, 130);
      doc.text(subLines, pageWidth / 2, 205, { align: 'center' });
    }

    // Small Gold dividing bar
    doc.setDrawColor(212, 175, 55);
    doc.setLineWidth(0.5);
    doc.line(pageWidth / 2 - 15, 230, pageWidth / 2 + 15, 230);
  };

  // Helper: Render dedicated black Part Divider Page
  const renderPartDividerPage = (partNum: string, partTitle: string, desc: string) => {
    doc.addPage();
    pageNumber++;
    doc.setFillColor(10, 10, 10);
    doc.rect(0, 0, pageWidth, pageHeight, 'F');

    drawSacredGeometryPattern(pageWidth / 2, pageHeight / 2, 75);

    doc.setFont('times', 'bold');
    doc.setFontSize(13);
    doc.setTextColor(212, 175, 55);
    doc.text(partNum.toUpperCase(), pageWidth / 2, 60, { align: 'center' });

    doc.setFont('times', 'normal');
    doc.setFontSize(26);
    doc.setTextColor(255, 255, 255);
    const titleLines = doc.splitTextToSize(partTitle.toUpperCase(), 150);
    doc.text(titleLines, pageWidth / 2, 105, { align: 'center' });

    doc.setDrawColor(212, 175, 55);
    doc.setLineWidth(0.5);
    doc.line(pageWidth / 2 - 25, 140, pageWidth / 2 + 25, 140);

    doc.setFont('times', 'italic');
    doc.setFontSize(12);
    doc.setTextColor(205, 205, 205);
    const descLines = doc.splitTextToSize(desc, 140);
    doc.text(descLines, pageWidth / 2, 165, { align: 'center' });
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

    // Callouts
    if (chapter.callouts && chapter.callouts.length > 0) {
      chapter.callouts.forEach((callout) => {
        // Measure callout content
        const allCalloutText = callout.content.join('\n\n');
        const cLines = doc.splitTextToSize(allCalloutText, contentWidth - 16);
        const boxHeight = cLines.length * 5.5 + 24;

        checkNewPage(boxHeight);

        // Callout tinted background (#F6F5F2)
        doc.setFillColor(246, 245, 242);
        doc.rect(marginX, curY, contentWidth, boxHeight, 'F');

        // Left accent border (#8B5A2B)
        doc.setFillColor(139, 90, 43);
        doc.rect(marginX, curY, 2, boxHeight, 'F');

        let innerY = curY + 7;
        doc.setFont('times', 'bold');
        doc.setFontSize(9.5);
        doc.setTextColor(139, 90, 43);
        const badge = callout.type === 'ancient-echo'
          ? 'ANCIENT ECHO'
          : callout.type === 'thought-experiment'
          ? 'THOUGHT EXPERIMENT'
          : 'NOTE ON INQUIRY';
        doc.text(badge, marginX + 8, innerY);
        innerY += 6;

        if (callout.title) {
          doc.setFont('times', 'bold');
          doc.setFontSize(11);
          doc.setTextColor(26, 26, 26);
          doc.text(callout.title, marginX + 8, innerY);
          innerY += 6;
        }

        doc.setFont('times', 'italic');
        doc.setFontSize(10);
        doc.setTextColor(30, 30, 30);
        doc.text(cLines, marginX + 8, innerY);

        curY += boxHeight + 8;
      });
    }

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
    'P',
    PROLOGUE_DATA.fields || 'Cosmological & Epistemological Inquiry',
    PROLOGUE_DATA.subtitle
  );
  renderChapterNarrative(PROLOGUE_DATA);

  // 4. PARTS I THROUGH X & CHAPTERS 1 THROUGH 28
  for (let pIdx = 0; pIdx < PARTS_DATA.length; pIdx++) {
    const part = PARTS_DATA[pIdx];
    if (onProgress) onProgress(`Compiling ${part.partNumber}: ${part.title}...`);

    // Part Divider Full Page
    renderPartDividerPage(part.partNumber, part.title, part.description);

    // Chapters
    for (let cIdx = 0; cIdx < part.chapters.length; cIdx++) {
      const ch = part.chapters[cIdx];
      if (onProgress) onProgress(`Compiling Chapter ${ch.number}: ${ch.title}...`);

      const wm = typeof ch.number === 'number'
        ? (ch.number < 10 ? `0${ch.number}` : `${ch.number}`)
        : 'C';

      // Chapter Art Page
      renderArtPage(ch.title, wm, ch.fields || 'Ontology & Natural Philosophy', ch.subtitle);

      // Chapter Narrative
      renderChapterNarrative(ch);
    }
  }

  // 5. EPILOGUE SPREAD
  if (onProgress) onProgress('Compiling Epilogue...');
  renderArtPage(
    EPILOGUE_DATA.title,
    'E',
    EPILOGUE_DATA.fields || 'Cosmic Reflection & Philosophical Epilogue',
    EPILOGUE_DATA.subtitle
  );
  renderChapterNarrative(EPILOGUE_DATA);

  // 6. BACK COLOPHON PAGE
  if (onProgress) onProgress('Finalizing Document...');
  doc.addPage();
  pageNumber++;
  doc.setFillColor(10, 10, 10);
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

  doc.setFont('courier', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(120, 120, 120);
  doc.text('Typeset in Playfair Display, Trajan Pro & Merriweather', pageWidth / 2, 260, { align: 'center' });

  // 7. SAVE & DOWNLOAD FILE
  if (onProgress) onProgress('Triggering download...');
  doc.save('why-is-there-something-instead-of-nothing.pdf');
}
