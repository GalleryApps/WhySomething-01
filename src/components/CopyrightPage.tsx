import React from 'react';
import { BOOK_METADATA } from '../data/bookData';

export const CopyrightPage: React.FC = () => {
  return (
    <section
      id="copyright-page"
      className="copyright-page min-h-[90vh] print:min-h-screen w-full max-w-2xl mx-auto py-16 md:py-24 px-6 sm:px-8 text-[#2A2A2A] text-xs sm:text-[13px] leading-relaxed flex flex-col justify-between border-b border-[rgba(0,0,0,0.06)] print:border-none select-text"
      style={{
        pageBreakAfter: 'always',
        breakAfter: 'page'
      }}
    >
      {/* Top Spacer */}
      <div className="hidden sm:block h-8"></div>

      {/* Main Copyright & CIP Data Block */}
      <div className="space-y-6 font-serif">
        {/* Book Title & Imprint Header */}
        <div className="space-y-1">
          <p className="font-display font-bold text-sm tracking-wider uppercase text-[#111111]">
            {BOOK_METADATA.title}
          </p>
          <p className="italic text-[#555555]">
            {BOOK_METADATA.subtitle}
          </p>
        </div>

        {/* Legal Copyright Notice */}
        <div className="space-y-2 pt-2 border-t border-[rgba(0,0,0,0.1)]">
          <p>
            Copyright &copy; {BOOK_METADATA.date} by {BOOK_METADATA.author.replace(/^By\s+/i, '')}. All rights reserved.
          </p>
          <p className="text-justify text-[#444444] text-[11px] sm:text-xs">
            Published by <strong>HarperCollins Publishers</strong>. No part of this book may be used or reproduced in any manner whatsoever without written permission except in the case of brief quotations embodied in critical articles and reviews. For information, address HarperCollins Publishers, 195 Broadway, New York, NY 10007.
          </p>
          <p className="text-[11px] text-[#555555]">
            HarperCollins website: <span className="font-mono">www.harpercollins.com</span>
          </p>
        </div>

        {/* Harper & Collins Imprint Trademark */}
        <div className="pt-2 text-[11px] text-[#666666] space-y-1">
          <p>
            HARPERCOLLINS and the HarperCollins Colophon are registered trademarks of HarperCollins Publishers L.L.C.
          </p>
          <p className="italic">
            First Edition: {BOOK_METADATA.date}
          </p>
        </div>

        {/* Library of Congress Cataloging-in-Publication Data */}
        <div className="p-4 bg-[#F8F7F4] border border-[rgba(0,0,0,0.08)] rounded-sm space-y-2 font-mono text-[10.5px] sm:text-[11px] text-[#333333] leading-normal">
          <p className="font-bold text-[11px] uppercase tracking-wider text-[#1A1A1A] font-sans">
            Library of Congress Cataloging-in-Publication Data
          </p>
          <p>Names: Bulaqueña, Marlon D., author.</p>
          <p>Title: Why is there something instead of nothing? : and why did the universe have to make it so complicated? / Marlon D. Bulaqueña.</p>
          <p>Description: First Harper edition. | New York, NY : HarperCollins Publishers, 2026. | Includes bibliographical references and index.</p>
          <p>Identifiers: ISBN 978-0-06-328901-4 (hardcover) | ISBN 978-0-06-328902-1 (ebook)</p>
          <p>Subjects: LCSH: Cosmology. | Quantum theory. | Ontology. | Philosophy of nature. | Physics—Philosophy. | Information theory.</p>
          <p>Classification: LCC QB981 .B85 2026 | DDC 523.1—dc23</p>
        </div>

        {/* Printing Line & Production Notes */}
        <div className="space-y-1 text-[11px] text-[#555555]">
          <p>
            Book design and typography in <span className="italic">Playfair Display</span>, <span className="italic">Merriweather</span>, and <span className="italic">Trajan Pro / Cinzel</span>.
          </p>
          <p className="font-mono tracking-widest text-[#777777]">
            26 27 28 29 30 &nbsp; / &nbsp; 10 9 8 7 6 5 4 3 2 1
          </p>
          <p>
            Printed in the United States of America on acid-free archival paper.
          </p>
        </div>
      </div>

      {/* Bottom Colophon Logo Representation */}
      <div className="pt-8 flex items-center justify-between text-[11px] text-[#888888] border-t border-[rgba(0,0,0,0.06)]">
        <span className="font-trajan uppercase tracking-widest text-[#8B5A2B] font-semibold">
          HarperCollins Publishers
        </span>
        <span className="font-mono text-[10px]">
          NEW YORK &bull; LONDON &bull; SYDNEY &bull; TORONTO
        </span>
      </div>
    </section>
  );
};
