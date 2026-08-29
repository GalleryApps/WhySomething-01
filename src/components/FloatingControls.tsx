import React, { useState } from 'react';
import { ArrowUp, BookOpen, Sparkles, Download, Printer, FileDown, Loader2, CheckCircle2 } from 'lucide-react';
import { generateBookPDF } from '../utils/pdfGenerator';

export const FloatingControls: React.FC = () => {
  const [showTips, setShowTips] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState<string>('');
  const [isSuccess, setIsSuccess] = useState(false);

  const handlePrintToPdf = () => {
    window.print();
  };

  const handleDirectPdfDownload = async () => {
    if (isExporting) return;
    setIsExporting(true);
    setIsSuccess(false);
    setExportProgress('Starting PDF build...');

    try {
      await generateBookPDF((progressMessage) => {
        setExportProgress(progressMessage);
      });
      setIsSuccess(true);
      setTimeout(() => setIsSuccess(false), 4000);
    } catch (err) {
      console.error('PDF generation error, opening browser print dialog as fallback:', err);
      window.print();
    } finally {
      setIsExporting(false);
      setExportProgress('');
    }
  };

  const handleDownloadHtml = () => {
    // Clone document to prepare clean standalone export
    const clone = document.documentElement.cloneNode(true) as HTMLElement;
    
    // Remove floating controls and non-essential UI from export
    const floatingControls = clone.querySelector('aside[aria-label="Print and export controls"]');
    if (floatingControls) {
      floatingControls.remove();
    }

    // Remove client scripts to prevent offline execution warnings
    const scripts = clone.querySelectorAll('script');
    scripts.forEach((s) => s.remove());

    // Ensure all active stylesheets & computed styles are embedded inside <head>
    const head = clone.querySelector('head') || clone.insertBefore(document.createElement('head'), clone.firstChild);
    
    // Copy any runtime styles from document.head
    document.querySelectorAll('style').forEach((styleEl) => {
      if (styleEl.textContent) {
        const styleCopy = document.createElement('style');
        styleCopy.textContent = styleEl.textContent;
        head.appendChild(styleCopy);
      }
    });

    const docHtml = `<!DOCTYPE html>\n` + clone.outerHTML;
    const blob = new Blob([docHtml], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'why-is-there-something-instead-of-nothing.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <aside aria-label="Print and export controls" className="fixed top-6 right-6 z-50 flex flex-col items-end space-y-2 print:hidden">
      {/* Main Action Bar */}
      <div className="flex items-center space-x-2 bg-[#0A0A0A]/95 backdrop-blur-md border border-[rgba(255,255,255,0.18)] shadow-2xl p-2 rounded-full">
        
        {/* Direct PDF File Export Button */}
        <button
          id="btn-export-pdf"
          onClick={handleDirectPdfDownload}
          disabled={isExporting}
          className={`flex items-center space-x-2 px-4 py-2 text-xs font-trajan uppercase tracking-wider rounded-full transition-all duration-200 font-bold ${
            isSuccess
              ? 'bg-emerald-700 text-white'
              : 'bg-[#8B5A2B] hover:bg-[#A66E38] text-white'
          } disabled:opacity-60 cursor-pointer`}
          title="Direct Download .PDF File"
        >
          {isExporting ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin text-[#D4AF37]" />
              <span className="max-w-[170px] truncate">{exportProgress || 'Generating...'}</span>
            </>
          ) : isSuccess ? (
            <>
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
              <span>Downloaded!</span>
            </>
          ) : (
            <>
              <FileDown className="w-3.5 h-3.5" />
              <span>Export to PDF</span>
            </>
          )}
        </button>

        {/* Print / Save as PDF via Browser Native Engine */}
        <button
          id="btn-print-pdf"
          onClick={handlePrintToPdf}
          className="flex items-center space-x-1.5 px-3 py-2 text-white hover:bg-[rgba(255,255,255,0.1)] transition-colors rounded-full text-xs font-trajan tracking-wider cursor-pointer"
          title="Open Native Print / PDF Dialog"
        >
          <Printer className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span className="hidden sm:inline">Print Dialog</span>
        </button>

        {/* Download Standalone HTML */}
        <button
          id="btn-download-html"
          onClick={handleDownloadHtml}
          className="p-2 text-white hover:bg-[rgba(255,255,255,0.1)] transition-colors rounded-full cursor-pointer"
          title="Download Complete Standalone Document"
        >
          <Download className="w-3.5 h-3.5" />
        </button>

        {/* Print Guide Info */}
        <button
          id="btn-pdf-tips"
          onClick={() => setShowTips(!showTips)}
          className="p-2 text-white hover:bg-[rgba(255,255,255,0.1)] transition-colors rounded-full cursor-pointer"
          title="PDF Options & Guidelines"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
        </button>

        {/* Return to Top */}
        <button
          id="btn-scroll-top"
          onClick={scrollToTop}
          className="p-2 text-white hover:bg-[rgba(255,255,255,0.1)] transition-colors rounded-full cursor-pointer"
          title="Return to Cover"
        >
          <ArrowUp className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Print Help Drawer / Tooltip */}
      {showTips && (
        <div className="w-80 bg-[#0A0A0A] text-white border border-[rgba(255,255,255,0.15)] p-5 text-left font-serif text-xs space-y-2.5 shadow-2xl rounded-xl animate-fadeIn">
          <div className="flex items-center justify-between pb-2 border-b border-[rgba(255,255,255,0.15)]">
            <span className="font-trajan text-xs uppercase tracking-wider text-[#D4AF37] font-bold flex items-center space-x-1.5">
              <BookOpen className="w-3.5 h-3.5" />
              <span>PDF Export Guide</span>
            </span>
            <button
              onClick={() => setShowTips(false)}
              className="text-gray-400 hover:text-white font-mono text-xs px-1 cursor-pointer"
            >
              ✕
            </button>
          </div>
          <ul className="space-y-1.5 list-disc pl-4 text-[#CCCCCC] leading-relaxed">
            <li><strong>Export to PDF:</strong> Compiles and downloads the complete monograph directly as a standalone vector <code>.pdf</code> file.</li>
            <li><strong>Print Dialog:</strong> Select <em>"Save as PDF"</em> for native browser vector printing.</li>
            <li><strong>Layout:</strong> Single-column portrait format with dedicated full-page sacred geometry spreads.</li>
          </ul>
        </div>
      )}
    </aside>
  );
};
