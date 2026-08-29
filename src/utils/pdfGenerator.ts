import jsPDF from 'jspdf';
import { BOOK_METADATA, PROLOGUE_DATA, PARTS_DATA, EPILOGUE_DATA } from '../data/bookData';
import { Chapter, BookPart } from '../types';
import { registerEmbeddedFonts } from './embeddedFonts';

export async function generateBookPDF(onProgress?: (msg: string) => void): Promise<void> {
  if (onProgress) onProgress('Initializing PDF document...');

  // Create standard A4 portrait PDF document (210 x 297 mm)
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  // Register embedded Google Fonts matching HTML (Playfair Display, Cinzel, Merriweather)
  registerEmbeddedFonts(doc);

  const pageWidth = 210;
  const pageHeight = 297;
  const marginX = 20;
  const contentWidth = pageWidth - marginX * 2; // 170 mm
  let pageNumber = 1;

  // Helper: Draw page header/footer for narrative pages
  const drawPageFooter = (pg: number) => {
    doc.setFont('Merriweather', 'italic');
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
  doc.setFont('PlayfairDisplay', 'normal');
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
  doc.setFont('Cinzel', 'normal');
  doc.setFontSize(11);
  doc.setTextColor(225, 185, 65);
  const coverSubLines = doc.splitTextToSize(BOOK_METADATA.subtitle.toUpperCase(), 145);
  doc.text(coverSubLines, pageWidth / 2, 146, { align: 'center' });

  // Author & Date (Demure, spaced, without "By")
  const authorClean = BOOK_METADATA.author.replace(/^By\s+/i, '');
  const authorSpaced = authorClean.toUpperCase().split('').join(' ');
  doc.setFont('Cinzel', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(235, 228, 218);
  doc.text(authorSpaced, pageWidth / 2, 252, { align: 'center' });

  doc.setFont('Cinzel', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(160, 155, 145);
  doc.text(`${BOOK_METADATA.date} EDITION`, pageWidth / 2, 262, { align: 'center' });

  // 2. COPYRIGHT & CIP PAGE (PAGE 2)
  if (onProgress) onProgress('Typesetting HarperCollins Copyright Page...');
  doc.addPage();
  pageNumber++;
  doc.setFillColor(255, 255, 255);
  doc.rect(0, 0, pageWidth, pageHeight, 'F');

  let copyY = 48;
  doc.setFont('PlayfairDisplay', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(17, 17, 17);
  doc.text(BOOK_METADATA.title, marginX, copyY);
  copyY += 6;

  doc.setFont('Merriweather', 'italic');
  doc.setFontSize(10);
  doc.setTextColor(80, 80, 80);
  doc.text(BOOK_METADATA.subtitle, marginX, copyY);
  copyY += 14;

  doc.setDrawColor(200, 200, 200);
  doc.setLineWidth(0.3);
  doc.line(marginX, copyY, pageWidth - marginX, copyY);
  copyY += 10;

  doc.setFont('Merriweather', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(40, 40, 40);
  doc.text(`Copyright © ${BOOK_METADATA.date} by ${BOOK_METADATA.author.replace(/^By\s+/i, '')}. All rights reserved.`, marginX, copyY);
  copyY += 7;

  const rightsText = 'Published by HarperCollins Publishers. No part of this book may be used or reproduced in any manner whatsoever without written permission except in the case of brief quotations embodied in critical articles and reviews. For information, address HarperCollins Publishers, 195 Broadway, New York, NY 10007.';
  const rLines = doc.splitTextToSize(rightsText, contentWidth);
  doc.text(rLines, marginX, copyY);
  copyY += rLines.length * 4.8 + 6;

  doc.setFont('Merriweather', 'italic');
  doc.setFontSize(8.5);
  doc.setTextColor(90, 90, 90);
  doc.text('HARPERCOLLINS and the HarperCollins Colophon are registered trademarks of HarperCollins Publishers L.L.C.', marginX, copyY);
  copyY += 5;
  doc.text(`First Harper Edition: ${BOOK_METADATA.date}`, marginX, copyY);
  copyY += 12;

  // CIP Box
  doc.setFillColor(248, 247, 244);
  doc.setDrawColor(220, 220, 215);
  doc.setLineWidth(0.3);
  doc.roundedRect(marginX, copyY, contentWidth, 54, 1.5, 1.5, 'FD');

  let cipY = copyY + 7;
  doc.setFont('Cinzel', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(30, 30, 30);
  doc.text('LIBRARY OF CONGRESS CATALOGING-IN-PUBLICATION DATA', marginX + 5, cipY);
  cipY += 5.5;

  doc.setFont('Merriweather', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(50, 50, 50);
  doc.text('Names: Bulaqueña, Marlon D., author.', marginX + 5, cipY);
  cipY += 4.5;
  doc.text('Title: Why is there something instead of nothing? / Marlon D. Bulaqueña.', marginX + 5, cipY);
  cipY += 4.5;
  doc.text('Description: First edition. | New York, NY : HarperCollins Publishers, 2026.', marginX + 5, cipY);
  cipY += 4.5;
  doc.text('Identifiers: ISBN 978-0-06-328901-4 (hardcover) | ISBN 978-0-06-328902-1 (ebook)', marginX + 5, cipY);
  cipY += 4.5;
  doc.text('Subjects: LCSH: Cosmology. | Quantum theory. | Ontology. | Philosophy of nature.', marginX + 5, cipY);
  cipY += 4.5;
  doc.text('Classification: LCC QB981 .B85 2026 | DDC 523.1—dc23', marginX + 5, cipY);
  copyY += 64;

  doc.setFont('Merriweather', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(80, 80, 80);
  doc.text('Book design in Playfair Display, Merriweather, and Cinzel.', marginX, copyY);
  copyY += 4.5;
  doc.setFont('Cinzel', 'normal');
  doc.text('26 27 28 29 30  /  10 9 8 7 6 5 4 3 2 1', marginX, copyY);
  copyY += 4.5;
  doc.setFont('Merriweather', 'normal');
  doc.text('Printed in the United States of America on acid-free archival paper.', marginX, copyY);

  // Bottom Harper imprint line
  doc.setFont('PlayfairDisplay', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(139, 90, 43);
  doc.text('HarperCollins Publishers', marginX, pageHeight - 16);
  doc.setFont('Cinzel', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(120, 120, 120);
  doc.text('NEW YORK • LONDON • SYDNEY • TORONTO', pageWidth - marginX, pageHeight - 16, { align: 'right' });

  // 3. RESERVE TABLE OF CONTENTS PAGES (PAGES 3 & 4)
  if (onProgress) onProgress('Reserving Table of Contents folios...');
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
      doc.setFont('Cinzel', 'bold');
      doc.setFontSize(11);
      doc.setTextColor(212, 175, 55);
      doc.text('CHAPTER', pageWidth / 2, curArtY, { align: 'center' });
      curArtY += 16;

      // Huge Magazine Style Arabic Numeral
      doc.setFont('PlayfairDisplay', 'normal');
      doc.setFontSize(54);
      doc.setTextColor(212, 175, 55);
      doc.text(String(chapterNumber), pageWidth / 2, curArtY, { align: 'center' });
      curArtY += 22;
    } else {
      // PROLOGUE / EPILOGUE
      doc.setFont('Cinzel', 'bold');
      doc.setFontSize(18);
      doc.setTextColor(212, 175, 55);
      doc.text(String(chapterNumber).toUpperCase(), pageWidth / 2, curArtY + 10, { align: 'center' });
      curArtY += 28;
    }

    // Chapter Title
    doc.setFont('PlayfairDisplay', 'normal');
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
      doc.setFont('Merriweather', 'italic');
      doc.setFontSize(10.5);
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

    // Top Label: "Part 1" (Cinzel / Playfair Italic, Gold/Bronze)
    const partLabel = formatPartLabel(part.partNumber);
    doc.setFont('Cinzel', 'bold');
    doc.setFontSize(22);
    doc.setTextColor(166, 124, 56); // Warm gold/bronze
    doc.text(partLabel.toUpperCase(), pageWidth / 2, 50, { align: 'center' });

    // Huge Display Part Title (Magazine Poster Headline, Unbolded, High Impact)
    doc.setFont('PlayfairDisplay', 'normal');
    doc.setFontSize(32);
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
    doc.setFont('Merriweather', 'italic');
    doc.setFontSize(11);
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

        doc.setFont('Cinzel', 'bold');
        doc.setFontSize(8.5);
        doc.setTextColor(139, 90, 43);
        doc.text(chLabel, tableLeftX, curY);

        doc.setFont('Merriweather', 'italic');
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
      if (curY + neededHeight > pageHeight - 24) {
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

    doc.setFont('Cinzel', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(139, 90, 43); // Aged Bronze
    doc.text(chapterHeaderLabel, marginX, curY);
    curY += 7.5;

    // Full Chapter Title (Playfair Display, 20pt)
    doc.setFont('PlayfairDisplay', 'normal');
    doc.setFontSize(20);
    doc.setTextColor(26, 26, 26);
    const titleLines = doc.splitTextToSize(chapter.title, contentWidth);
    doc.text(titleLines, marginX, curY);
    curY += titleLines.length * 8.5 + 4;

    // Subtitle if present
    if (chapter.subtitle) {
      doc.setFont('Merriweather', 'italic');
      doc.setFontSize(10.5);
      doc.setTextColor(85, 85, 85);
      const subLines = doc.splitTextToSize(chapter.subtitle, contentWidth);
      doc.text(subLines, marginX, curY);
      curY += subLines.length * 5.8 + 7;
    }

    // Lead paragraph
    doc.setFont('Merriweather', 'normal');
    doc.setFontSize(11);
    doc.setTextColor(17, 17, 17);
    const leadLines = doc.splitTextToSize(chapter.leadParagraph, contentWidth);
    checkNewPage(leadLines.length * 5.8 + 6);
    doc.text(leadLines, marginX, curY);
    curY += leadLines.length * 5.8 + 7;

    // Bullet points
    if (chapter.bulletPoints && chapter.bulletPoints.length > 0) {
      chapter.bulletPoints.forEach((pt) => {
        const ptLines = doc.splitTextToSize(`—  ${pt}`, contentWidth - 4);
        checkNewPage(ptLines.length * 5.4 + 2);
        doc.setFont('Merriweather', 'normal');
        doc.setFontSize(10);
        doc.setTextColor(35, 35, 35);
        doc.text(ptLines, marginX + 4, curY);
        curY += ptLines.length * 5.4 + 2.5;
      });
      curY += 5;
    }

    // Narrative sections
    chapter.narrativeSections.forEach((sec) => {
      if (sec.heading) {
        checkNewPage(18);
        doc.setFont('PlayfairDisplay', 'normal');
        doc.setFontSize(14);
        doc.setTextColor(26, 26, 26);
        doc.text(sec.heading, marginX, curY);
        curY += 6.5;

        // Thin accent underline
        doc.setDrawColor(139, 90, 43);
        doc.setLineWidth(0.3);
        doc.line(marginX, curY, marginX + 40, curY);
        curY += 5.5;
      }

      sec.paragraphs.forEach((p) => {
        const subParas = p.split('\n\n');
        subParas.forEach((subP) => {
          if (!subP.trim()) return;
          const isQuote = subP.startsWith('>') || subP.startsWith(' >');
          const cleaned = subP.replace(/^>\s*/, '').replace(/\*\*(.*?)\*\*/g, '$1').replace(/\*(.*?)\*/g, '$1');
          
          if (isQuote) {
            doc.setFont('Merriweather', 'italic');
            doc.setFontSize(9.5);
            doc.setTextColor(60, 60, 60);
            const pLines = doc.splitTextToSize(cleaned, contentWidth - 12);
            checkNewPage(pLines.length * 5.2 + 4);
            doc.setDrawColor(139, 90, 43);
            doc.setLineWidth(0.4);
            doc.line(marginX + 2, curY, marginX + 2, curY + pLines.length * 5.2);
            doc.text(pLines, marginX + 6, curY + 2);
            curY += pLines.length * 5.2 + 5.5;
          } else {
            doc.setFont('Merriweather', 'normal');
            doc.setFontSize(10);
            doc.setTextColor(26, 26, 26);
            const pLines = doc.splitTextToSize(cleaned, contentWidth);
            checkNewPage(pLines.length * 5.2 + 4);
            doc.text(pLines, marginX, curY);
            curY += pLines.length * 5.2 + 4.5;
          }
        });
      });
    });

    // Callout boxes if present
    if (chapter.callouts && chapter.callouts.length > 0) {
      chapter.callouts.forEach((callout) => {
        const badgeLabel = (callout.type === 'ancient-echo' ? 'ANCIENT ECHO' :
          callout.type === 'thought-experiment' ? 'THOUGHT EXPERIMENT' :
          callout.type === 'cosmic-comedy' ? 'COSMIC COMEDY' :
          callout.type === 'wonder-moment' ? 'WONDER MOMENT' :
          callout.type === 'central-question' ? 'CENTRAL QUESTION' :
          callout.type === 'devils-advocate' ? "DEVIL'S ADVOCATE" :
          callout.type === 'honest-answer' ? 'THE HONEST ANSWER' :
          callout.type === 'final-reflection' ? 'FINAL REFLECTION' : 'CALLOUT');

        const cleanTitle = callout.title.replace(/^(Central Question|Thought Experiment|Ancient Echo|Wonder Moment|Devil's Advocate|Cosmic Comedy|The Honest Answer|Final Reflection):\s*/i, '');
        
        doc.setFont('PlayfairDisplay', 'bold');
        doc.setFontSize(11);
        const titleLines = cleanTitle ? doc.splitTextToSize(cleanTitle, contentWidth - 16) : [];

        doc.setFont('Merriweather', 'italic');
        doc.setFontSize(9);
        const contentLines: string[] = [];
        callout.content.forEach((cp) => {
          const cleaned = cp.replace(/\*\*(.*?)\*\*/g, '$1').replace(/\*(.*?)\*/g, '$1');
          const lines = doc.splitTextToSize(cleaned, contentWidth - 16);
          contentLines.push(...lines);
          contentLines.push('');
        });

        const boxHeight = 12 + (titleLines.length * 5) + (contentLines.length * 4.2) + 6;
        checkNewPage(Math.min(boxHeight + 8, 90));

        const boxTopY = curY;
        doc.setFillColor(248, 247, 244);
        doc.setDrawColor(212, 175, 55);
        doc.setLineWidth(0.4);
        doc.roundedRect(marginX, boxTopY, contentWidth, boxHeight, 1, 1, 'FD');

        let innerY = boxTopY + 6;
        doc.setFont('Cinzel', 'bold');
        doc.setFontSize(8.5);
        doc.setTextColor(139, 90, 43);
        doc.text(badgeLabel, marginX + contentWidth / 2, innerY, { align: 'center' });
        innerY += 5;

        if (cleanTitle) {
          doc.setFont('PlayfairDisplay', 'bold');
          doc.setFontSize(11);
          doc.setTextColor(20, 20, 20);
          doc.text(titleLines, marginX + contentWidth / 2, innerY, { align: 'center' });
          innerY += titleLines.length * 5 + 2;
        }

        doc.setFont('Merriweather', 'italic');
        doc.setFontSize(9);
        doc.setTextColor(40, 40, 40);
        for (let i = 0; i < contentLines.length; i++) {
          if (contentLines[i]) {
            doc.text(contentLines[i], marginX + 8, innerY);
          }
          innerY += 4.2;
        }

        curY = boxTopY + boxHeight + 8;
      });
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
  if (onProgress) onProgress('Finalizing Document Colophon...');
  doc.addPage();
  pageNumber++;
  doc.setFillColor(5, 5, 5);
  doc.rect(0, 0, pageWidth, pageHeight, 'F');
  drawSacredGeometryPattern(pageWidth / 2, pageHeight / 2, 75);

  // Main Section
  doc.setFont('Cinzel', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(197, 160, 89);
  doc.text('THE FINAL CONFESSION', pageWidth / 2, 110, { align: 'center' });

  // Large Main Title (Regular, Never Bold)
  doc.setFont('PlayfairDisplay', 'normal');
  doc.setFontSize(36);
  doc.setTextColor(251, 251, 251);
  doc.text("WE DON'T KNOW", pageWidth / 2, 133, { align: 'center' });

  // Central Gold Rule
  doc.setLineWidth(0.3);
  doc.line(pageWidth / 2 - 30, 141, pageWidth / 2 + 30, 141);

  // Epigraph
  doc.setFont('Merriweather', 'italic');
  doc.setFontSize(11.5);
  doc.setTextColor(216, 212, 206);
  const finalQuote = '“To confess this is not defeatism; it is the highest form of intellectual integrity. Every great leap in human thought began with someone having the courage to stand at the edge of the dark and whisper: I do not know.”';
  const fLines = doc.splitTextToSize(finalQuote, 140);
  doc.text(fLines, pageWidth / 2, 160, { align: 'center' });

  // Secondary Note
  doc.setFont('Merriweather', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(150, 145, 135);
  const finalSubNote = 'The universe is not a solved formula to be cataloged and filed away. It is an unfolding, self-illuminating mystery—and you are its waking eyes.';
  const sLines = doc.splitTextToSize(finalSubNote, 130);
  doc.text(sLines, pageWidth / 2, 190, { align: 'center' });

  // 7. RENDER ACCURATE TABLE OF CONTENTS (PAGES 3 & 4)
  if (onProgress) onProgress('Typesetting Table of Contents with verified page numbers...');

  const drawTocItem = (
    label: string,
    targetPage: number | string,
    y: number,
    isMajor = false,
    indent = 0,
    isPartHeader = false
  ) => {
    if (isPartHeader) {
      doc.setFont('Cinzel', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(139, 90, 43);
    } else if (isMajor) {
      doc.setFont('Cinzel', 'bold');
      doc.setFontSize(10.5);
      doc.setTextColor(26, 26, 26);
    } else {
      doc.setFont('Merriweather', 'normal');
      doc.setFontSize(9.5);
      doc.setTextColor(40, 40, 40);
    }

    const textX = marginX + indent;
    const pageStr = String(targetPage);
    const maxTitleWidth = contentWidth - indent - 22;
    const titleText = doc.splitTextToSize(label, maxTitleWidth)[0];
    doc.text(titleText, textX, y);

    doc.setFont('Cinzel', 'bold');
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

  // Page 3: Prologue + Parts I through V
  doc.setPage(3);
  doc.setFillColor(255, 255, 255);
  doc.rect(0, 0, pageWidth, pageHeight, 'F');

  let tocY = 28;
  doc.setFont('Cinzel', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(139, 90, 43);
  doc.text('HARPERCOLLINS ACADEMIC EDITION', pageWidth / 2, tocY, { align: 'center' });
  tocY += 8;

  doc.setFont('PlayfairDisplay', 'normal');
  doc.setFontSize(20);
  doc.setTextColor(26, 26, 26);
  doc.text('TABLE OF CONTENTS', pageWidth / 2, tocY, { align: 'center' });
  tocY += 14;

  drawTocItem(`PROLOGUE: ${PROLOGUE_DATA.title}`, chapterStartPages['PROLOGUE'] || 5, tocY, true, 0);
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
  drawPageFooter(3);

  // Page 4: Parts VI through X + Epilogue
  doc.setPage(4);
  doc.setFillColor(255, 255, 255);
  doc.rect(0, 0, pageWidth, pageHeight, 'F');

  let tocY2 = 28;
  doc.setFont('Cinzel', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(139, 90, 43);
  doc.text('HARPERCOLLINS ACADEMIC EDITION', pageWidth / 2, tocY2, { align: 'center' });
  tocY2 += 8;

  doc.setFont('PlayfairDisplay', 'normal');
  doc.setFontSize(20);
  doc.setTextColor(26, 26, 26);
  doc.text('TABLE OF CONTENTS (CONTINUED)', pageWidth / 2, tocY2, { align: 'center' });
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

  drawTocItem(`EPILOGUE: ${EPILOGUE_DATA.title}`, chapterStartPages['EPILOGUE'] || 286, tocY2 + 2, true, 0);
  drawPageFooter(4);

  // 8. SAVE & DOWNLOAD FILE
  if (onProgress) onProgress('Triggering download...');
  doc.save('why-is-there-something-instead-of-nothing.pdf');
}

