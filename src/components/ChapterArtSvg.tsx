import React from 'react';

interface ChapterArtSvgProps {
  theme: string;
  className?: string;
}

export const ChapterArtSvg: React.FC<ChapterArtSvgProps> = ({ 
  theme, 
  className = "w-80 h-80 md:w-96 md:h-96 mx-auto" 
}) => {
  const primaryStroke = "#111111"; // Deep Onyx Primary Ink
  const secondaryStroke = "#333333"; // Rich Charcoal Structure
  const guideStroke = "#777777"; // Mid Gray Sacred Harmonizer
  const subtleFaint = "rgba(0, 0, 0, 0.18)"; // Delicate Geometrical Grid
  const accentMark = "#000000";

  switch (theme) {
    /* PROLOGUE: THE FLOWER OF LIFE (Seed & Genesis Matrix) */
    case 'cosmic-egg':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Outer Boundary Concentric Rings */}
          <circle cx="200" cy="200" r="180" stroke={primaryStroke} strokeWidth="2" />
          <circle cx="200" cy="200" r="188" stroke={primaryStroke} strokeWidth="1" strokeDasharray="3 3" />
          <circle cx="200" cy="200" r="172" stroke={guideStroke} strokeWidth="0.8" />
          
          {/* Central Flower of Life (19 Overlapping Circle Petals) */}
          <circle cx="200" cy="200" r="56" stroke={secondaryStroke} strokeWidth="1.4" />
          {[0, 60, 120, 180, 240, 300].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const cx = 200 + 56 * Math.cos(rad);
            const cy = 200 + 56 * Math.sin(rad);
            return (
              <circle key={deg} cx={cx} cy={cy} r="56" stroke={secondaryStroke} strokeWidth="1.4" />
            );
          })}
          {[30, 90, 150, 210, 270, 330].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const cx = 200 + 97 * Math.cos(rad);
            const cy = 200 + 97 * Math.sin(rad);
            return (
              <circle key={deg} cx={cx} cy={cy} r="56" stroke={guideStroke} strokeWidth="1" strokeDasharray="4 2" />
            );
          })}
          {[0, 60, 120, 180, 240, 300].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const cx = 200 + 112 * Math.cos(rad);
            const cy = 200 + 112 * Math.sin(rad);
            return (
              <circle key={deg} cx={cx} cy={cy} r="56" stroke={guideStroke} strokeWidth="1" />
            );
          })}

          {/* Hexagram Sacred Star Overlay */}
          <polygon points="200,28 349,286 51,286" stroke={primaryStroke} strokeWidth="1.2" />
          <polygon points="200,372 349,114 51,114" stroke={primaryStroke} strokeWidth="1.2" />
          
          {/* Center Bindu */}
          <circle cx="200" cy="200" r="4" fill={accentMark} />
        </svg>
      );

    /* CHAPTER 1: METATRON'S CUBE & THE PLATONIC GENESIS */
    case 'parmenides-ouroboros':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Outer Ring */}
          <circle cx="200" cy="200" r="185" stroke={primaryStroke} strokeWidth="1.8" />
          <circle cx="200" cy="200" r="175" stroke={subtleFaint} strokeWidth="1" />

          {/* Metatron's 13 Sacred Spheres */}
          <circle cx="200" cy="200" r="30" stroke={primaryStroke} strokeWidth="1.5" />
          {/* Inner 6 Spheres */}
          {[0, 60, 120, 180, 240, 300].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const cx = 200 + 60 * Math.cos(rad);
            const cy = 200 + 60 * Math.sin(rad);
            return <circle key={deg} cx={cx} cy={cy} r="30" stroke={secondaryStroke} strokeWidth="1.4" />;
          })}
          {/* Outer 6 Spheres */}
          {[30, 90, 150, 210, 270, 330].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const cx = 200 + 120 * Math.cos(rad);
            const cy = 200 + 120 * Math.sin(rad);
            return <circle key={deg} cx={cx} cy={cy} r="30" stroke={secondaryStroke} strokeWidth="1.4" />;
          })}

          {/* Linear Metatron Vector Matrix (Every node connected) */}
          <polygon points="200,80 304,140 304,260 200,320 96,260 96,140" stroke={primaryStroke} strokeWidth="1.5" />
          <polygon points="200,20 356,110 356,290 200,380 44,290 44,110" stroke={primaryStroke} strokeWidth="1.5" />
          <polygon points="200,20 356,290 44,290" stroke={guideStroke} strokeWidth="1.2" />
          <polygon points="200,380 356,110 44,110" stroke={guideStroke} strokeWidth="1.2" />
          
          {/* Hexagonal Cross Diagonal Chords */}
          <line x1="44" y1="110" x2="356" y2="290" stroke={primaryStroke} strokeWidth="1" />
          <line x1="44" y1="290" x2="356" y2="110" stroke={primaryStroke} strokeWidth="1" />
          <line x1="200" y1="20" x2="200" y2="380" stroke={primaryStroke} strokeWidth="1" />
        </svg>
      );

    /* CHAPTER 2: VESICA PISCIS & SACRED DYAD (Emergence from Void) */
    case 'vacuum-geometry':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Master Frame */}
          <circle cx="200" cy="200" r="185" stroke={primaryStroke} strokeWidth="1.8" />
          
          {/* Two Intersecting Circles of Equal Radius through each other's center */}
          <circle cx="140" cy="200" r="120" stroke={primaryStroke} strokeWidth="2" />
          <circle cx="260" cy="200" r="120" stroke={primaryStroke} strokeWidth="2" />
          
          {/* Vertical and Horizontal Lens Axes */}
          <line x1="200" y1="96" x2="200" y2="304" stroke={primaryStroke} strokeWidth="2" />
          <line x1="140" y1="200" x2="260" y2="200" stroke={primaryStroke} strokeWidth="2" />
          
          {/* Double Equilateral Triangles forming the Diamond Matrix */}
          <polygon points="140,200 260,200 200,96" stroke={secondaryStroke} strokeWidth="1.4" />
          <polygon points="140,200 260,200 200,304" stroke={secondaryStroke} strokeWidth="1.4" />
          
          {/* Concentric Nested Vesicas */}
          <ellipse cx="200" cy="200" rx="60" ry="104" stroke={guideStroke} strokeWidth="1.2" strokeDasharray="4 2" />
          <ellipse cx="200" cy="200" rx="30" ry="52" stroke={primaryStroke} strokeWidth="1.2" />

          {/* Polar Star Guide Lines */}
          <circle cx="200" cy="96" r="4" fill={accentMark} />
          <circle cx="200" cy="304" r="4" fill={accentMark} />
          <circle cx="140" cy="200" r="4" fill={accentMark} />
          <circle cx="260" cy="200" r="4" fill={accentMark} />
          <circle cx="200" cy="200" r="3" fill={accentMark} />
        </svg>
      );

    /* CHAPTER 3: THE SEED OF LIFE & SEVENFOLD COSMOGENESIS */
    case 'cosmic-expansion':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Outer Boundary Ring */}
          <circle cx="200" cy="200" r="185" stroke={primaryStroke} strokeWidth="1.8" />
          <circle cx="200" cy="200" r="170" stroke={subtleFaint} strokeWidth="1" strokeDasharray="6 3" />
          
          {/* Center Circle + 6 Perimeter Circles (Exact Radius R=80) */}
          <circle cx="200" cy="200" r="80" stroke={primaryStroke} strokeWidth="2" />
          {[0, 60, 120, 180, 240, 300].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const cx = 200 + 80 * Math.cos(rad);
            const cy = 200 + 80 * Math.sin(rad);
            return (
              <g key={deg}>
                <circle cx={cx} cy={cy} r="80" stroke={primaryStroke} strokeWidth="1.6" />
                <line x1="200" y1="200" x2={cx} y2={cy} stroke={guideStroke} strokeWidth="1" strokeDasharray="3 3" />
              </g>
            );
          })}
          
          {/* 12-Point Outer Star Construction */}
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const x1 = 200 + 160 * Math.cos(rad);
            const y1 = 200 + 160 * Math.sin(rad);
            return (
              <line key={deg} x1="200" y1="200" x2={x1} y2={y1} stroke={subtleFaint} strokeWidth="0.8" />
            );
          })}
          <circle cx="200" cy="200" r="5" fill={accentMark} />
        </svg>
      );

    /* CHAPTER 4: SRI YANTRA (Nine Interlocking Triangles & Cosmic Resonance) */
    case 'casimir-plates':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Outer Bhupura (Square Earth Gate Matrix) */}
          <rect x="25" y="25" width="350" height="350" stroke={primaryStroke} strokeWidth="1.8" />
          <rect x="35" y="35" width="330" height="330" stroke={primaryStroke} strokeWidth="1" />
          
          {/* Concentric Lotus Circles */}
          <circle cx="200" cy="200" r="150" stroke={primaryStroke} strokeWidth="1.6" />
          <circle cx="200" cy="200" r="135" stroke={guideStroke} strokeWidth="1" strokeDasharray="4 2" />
          <circle cx="200" cy="200" r="120" stroke={primaryStroke} strokeWidth="1.4" />

          {/* Nine Interlacing Triangles (4 Upward Shiva, 5 Downward Shakti) */}
          {/* Upward Triangles (Shiva) */}
          <polygon points="200,90 310,270 90,270" stroke={primaryStroke} strokeWidth="1.8" />
          <polygon points="200,120 290,250 110,250" stroke={primaryStroke} strokeWidth="1.5" />
          <polygon points="200,145 270,230 130,230" stroke={secondaryStroke} strokeWidth="1.4" />
          <polygon points="200,170 245,215 155,215" stroke={primaryStroke} strokeWidth="1.2" />

          {/* Downward Triangles (Shakti) */}
          <polygon points="200,310 310,130 90,130" stroke={primaryStroke} strokeWidth="1.8" />
          <polygon points="200,280 290,150 110,150" stroke={primaryStroke} strokeWidth="1.5" />
          <polygon points="200,255 270,170 130,170" stroke={secondaryStroke} strokeWidth="1.4" />
          <polygon points="200,230 245,185 155,185" stroke={primaryStroke} strokeWidth="1.2" />
          <polygon points="200,215 225,192 175,192" stroke={secondaryStroke} strokeWidth="1" />

          {/* Central Bindu (Source Point) */}
          <circle cx="200" cy="200" r="4.5" fill={accentMark} />
        </svg>
      );

    /* CHAPTER 5: MERKABA (3D Star Tetrahedron of Quantum Equilibrium) */
    case 'wave-particle-duality':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Harmonizing Enclosing Sphere */}
          <circle cx="200" cy="200" r="185" stroke={primaryStroke} strokeWidth="1.8" />
          <circle cx="200" cy="200" r="175" stroke={guideStroke} strokeWidth="0.8" strokeDasharray="6 3" />
          
          {/* Upward Ascending Tetrahedron */}
          <polygon points="200,35 345,285 55,285" stroke={primaryStroke} strokeWidth="2.2" />
          <line x1="200" y1="35" x2="200" y2="200" stroke={primaryStroke} strokeWidth="1.5" />
          <line x1="345" y1="285" x2="200" y2="200" stroke={primaryStroke} strokeWidth="1.5" />
          <line x1="55" y1="285" x2="200" y2="200" stroke={primaryStroke} strokeWidth="1.5" />

          {/* Downward Descending Tetrahedron */}
          <polygon points="200,365 345,115 55,115" stroke={primaryStroke} strokeWidth="2.2" />
          <line x1="200" y1="365" x2="200" y2="200" stroke={primaryStroke} strokeWidth="1.5" />
          <line x1="345" y1="115" x2="200" y2="200" stroke={primaryStroke} strokeWidth="1.5" />
          <line x1="55" y1="115" x2="200" y2="200" stroke={primaryStroke} strokeWidth="1.5" />

          {/* Hexagonal Inner Equatorial Plane */}
          <polygon points="200,115 272,158 272,242 200,285 128,242 128,158" stroke={secondaryStroke} strokeWidth="1.4" strokeDasharray="4 2" />
          
          {/* Energy Vector Chords */}
          <circle cx="200" cy="200" r="85" stroke={guideStroke} strokeWidth="1" />
          <circle cx="200" cy="200" r="5" fill={accentMark} />
        </svg>
      );

    /* CHAPTER 6: TORUS / HYPER-DIMENSIONAL VORTEX OF SUPERPOSITION */
    case 'superposition-feline':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Outer Boundary Frame */}
          <circle cx="200" cy="200" r="185" stroke={primaryStroke} strokeWidth="1.8" />
          
          {/* Torus Flow (Overlapping Rotated Elliptical Harmonics) */}
          {[0, 15, 30, 45, 60, 75, 90, 105, 120, 135, 150, 165].map((deg) => (
            <ellipse
              key={deg}
              cx="200"
              cy="200"
              rx="70"
              ry="165"
              stroke={deg % 30 === 0 ? primaryStroke : guideStroke}
              strokeWidth={deg % 30 === 0 ? "1.4" : "0.9"}
              transform={`rotate(${deg} 200 200)`}
            />
          ))}

          {/* Central Vortex Eye */}
          <circle cx="200" cy="200" r="40" stroke={primaryStroke} strokeWidth="2" />
          <circle cx="200" cy="200" r="70" stroke={secondaryStroke} strokeWidth="1.2" strokeDasharray="4 2" />
          <circle cx="200" cy="200" r="100" stroke={primaryStroke} strokeWidth="1.4" />
          <circle cx="200" cy="200" r="4" fill={accentMark} />
        </svg>
      );

    /* CHAPTER 7: GOLDEN SPIRAL & FIBONACCI NAUTILUS */
    case 'synapse-savannah':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Sacred Frame */}
          <rect x="25" y="25" width="350" height="350" stroke={primaryStroke} strokeWidth="1.8" />
          
          {/* Golden Section Nested Rectangles & Radial Arcs */}
          {/* 144 Square */}
          <rect x="50" y="50" width="185" height="185" stroke={primaryStroke} strokeWidth="1.5" />
          <path d="M 50 235 A 185 185 0 0 1 235 50" stroke={primaryStroke} strokeWidth="2.4" />
          
          {/* 89 Square */}
          <rect x="235" y="50" width="115" height="115" stroke={primaryStroke} strokeWidth="1.5" />
          <path d="M 235 50 A 115 115 0 0 1 350 165" stroke={primaryStroke} strokeWidth="2.4" />
          
          {/* 55 Square */}
          <rect x="280" y="165" width="70" height="70" stroke={primaryStroke} strokeWidth="1.5" />
          <path d="M 350 165 A 70 70 0 0 1 280 235" stroke={primaryStroke} strokeWidth="2.4" />
          
          {/* 34 Square */}
          <rect x="235" y="195" width="45" height="45" stroke={primaryStroke} strokeWidth="1.5" />
          <path d="M 280 235 A 45 45 0 0 1 235 190" stroke={primaryStroke} strokeWidth="2.4" />

          {/* 21 & 13 Micro Subdivisions */}
          <rect x="235" y="165" width="30" height="30" stroke={guideStroke} strokeWidth="1.2" />
          <rect x="265" y="165" width="15" height="15" stroke={guideStroke} strokeWidth="1" />
          
          {/* Golden Mean Phi Diagonals */}
          <line x1="50" y1="50" x2="350" y2="235" stroke={guideStroke} strokeWidth="1" strokeDasharray="4 3" />
          <line x1="235" y1="50" x2="235" y2="235" stroke={guideStroke} strokeWidth="1" strokeDasharray="4 3" />
          
          {/* Origin Focus */}
          <circle cx="260" cy="185" r="4" fill={accentMark} />
        </svg>
      );

    /* CHAPTER 8: ICOSAHEDRON (Sacred Water & Universal Symmetries) */
    case 'noether-symmetry':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Circumscribed Sphere */}
          <circle cx="200" cy="200" r="185" stroke={primaryStroke} strokeWidth="1.8" />
          
          {/* Outer Hexagonal Boundary Form */}
          <polygon points="200,40 338,120 338,280 200,360 62,280 62,120" stroke={primaryStroke} strokeWidth="2.2" />
          
          {/* Inner Golden Rectangle Triangle Projections */}
          <polygon points="200,105 282,152 282,248 200,295 118,248 118,152" stroke={secondaryStroke} strokeWidth="1.6" />
          
          {/* Radiating Facet Edges */}
          <line x1="200" y1="40" x2="200" y2="105" stroke={primaryStroke} strokeWidth="1.8" />
          <line x1="338" y1="120" x2="282" y2="152" stroke={primaryStroke} strokeWidth="1.8" />
          <line x1="338" y1="280" x2="282" y2="248" stroke={primaryStroke} strokeWidth="1.8" />
          <line x1="200" y1="360" x2="200" y2="295" stroke={primaryStroke} strokeWidth="1.8" />
          <line x1="62" y1="280" x2="118" y2="248" stroke={primaryStroke} strokeWidth="1.8" />
          <line x1="62" y1="120" x2="118" y2="152" stroke={primaryStroke} strokeWidth="1.8" />

          {/* Central Triangular Triad Web */}
          <line x1="200" y1="105" x2="282" y2="248" stroke={guideStroke} strokeWidth="1.4" />
          <line x1="282" y1="152" x2="118" y2="248" stroke={guideStroke} strokeWidth="1.4" />
          <line x1="200" y1="295" x2="118" y2="152" stroke={guideStroke} strokeWidth="1.4" />

          {/* Interlocking Golden Axis Lines */}
          <line x1="200" y1="40" x2="282" y2="152" stroke={subtleFaint} strokeWidth="1" strokeDasharray="3 3" />
          <line x1="200" y1="40" x2="118" y2="152" stroke={subtleFaint} strokeWidth="1" strokeDasharray="3 3" />
          <circle cx="200" cy="200" r="4.5" fill={accentMark} />
        </svg>
      );

    /* CHAPTER 9: DODECAHEDRON & THE PLATONIC AETHER (Quintessence) */
    case 'platonic-solids':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Celestial Sphere */}
          <circle cx="200" cy="200" r="185" stroke={primaryStroke} strokeWidth="1.8" />
          
          {/* Outer Master Decagon */}
          <polygon points="200,30 300,62 361,147 361,253 300,338 200,370 100,338 39,253 39,147 100,62" stroke={primaryStroke} strokeWidth="2" />
          
          {/* Central Face Regular Pentagon */}
          <polygon points="200,120 276,175 247,265 153,265 124,175" stroke={primaryStroke} strokeWidth="2.2" />
          
          {/* 10 Connecting Chords from Outer Nodes to Pentagon Vertices */}
          <line x1="200" y1="30" x2="200" y2="120" stroke={primaryStroke} strokeWidth="1.8" />
          <line x1="361" y1="147" x2="276" y2="175" stroke={primaryStroke} strokeWidth="1.8" />
          <line x1="300" y1="338" x2="247" y2="265" stroke={primaryStroke} strokeWidth="1.8" />
          <line x1="100" y1="338" x2="153" y2="265" stroke={primaryStroke} strokeWidth="1.8" />
          <line x1="39" y1="147" x2="124" y2="175" stroke={primaryStroke} strokeWidth="1.8" />

          {/* Secondary Golden Ratio Pentagram Inscription */}
          <polygon points="200,120 247,265 124,175 276,175 153,265" stroke={guideStroke} strokeWidth="1.4" />
          
          {/* Sub-Harmonic Pentagon Rings */}
          <circle cx="200" cy="200" r="105" stroke={guideStroke} strokeWidth="1" strokeDasharray="4 3" />
          <circle cx="200" cy="200" r="4.5" fill={accentMark} />
        </svg>
      );

    /* CHAPTER 10: VECTORS OF EQUILIBRIUM (CUBOCТAHEDRON / JITTERBUG) */
    case 'fundamental-constants':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Circumscribed Sphere */}
          <circle cx="200" cy="200" r="185" stroke={primaryStroke} strokeWidth="1.8" />
          
          {/* Buckminster Fuller Vector Equilibrium: 12 Radiating Vertices equal to Radius */}
          {[0, 60, 120, 180, 240, 300].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const x = 200 + 150 * Math.cos(rad);
            const y = 200 + 150 * Math.sin(rad);
            return (
              <g key={deg}>
                <line x1="200" y1="200" x2={x} y2={y} stroke={primaryStroke} strokeWidth="2" />
                <circle cx={x} cy={y} r="6" stroke={primaryStroke} strokeWidth="1.5" fill="#FFFFFF" />
              </g>
            );
          })}
          
          {/* Outer Hexagon of the Equilibrium */}
          <polygon points="350,200 275,330 125,330 50,200 125,70 275,70" stroke={primaryStroke} strokeWidth="2.2" />

          {/* Internal Squares and Triangles */}
          <polygon points="275,70 275,330 125,330 125,70" stroke={secondaryStroke} strokeWidth="1.6" />
          <polygon points="350,200 200,330 50,200 200,70" stroke={guideStroke} strokeWidth="1.4" strokeDasharray="5 3" />
          
          {/* Center Point of Infinite Zero-Phase Potential */}
          <circle cx="200" cy="200" r="7" fill={accentMark} />
        </svg>
      );

    /* CHAPTER 11: TREE OF LIFE / KABBALAH SACRED SEPHIROTH */
    case 'bubble-multiverse':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Outer Mandala Shield */}
          <circle cx="200" cy="200" r="185" stroke={primaryStroke} strokeWidth="1.8" />
          
          {/* 22 Sacred Connecting Paths */}
          {/* Middle Pillar */}
          <line x1="200" y1="50" x2="200" y2="135" stroke={primaryStroke} strokeWidth="1.6" />
          <line x1="200" y1="135" x2="200" y2="235" stroke={primaryStroke} strokeWidth="1.6" />
          <line x1="200" y1="235" x2="200" y2="310" stroke={primaryStroke} strokeWidth="1.6" />
          <line x1="200" y1="310" x2="200" y2="365" stroke={primaryStroke} strokeWidth="1.6" />

          {/* Cross & Diagonal Paths */}
          <line x1="120" y1="90" x2="280" y2="90" stroke={primaryStroke} strokeWidth="1.6" />
          <line x1="120" y1="180" x2="280" y2="180" stroke={primaryStroke} strokeWidth="1.6" />
          <line x1="120" y1="270" x2="280" y2="270" stroke={primaryStroke} strokeWidth="1.6" />

          <line x1="200" y1="50" x2="120" y2="90" stroke={secondaryStroke} strokeWidth="1.4" />
          <line x1="200" y1="50" x2="280" y2="90" stroke={secondaryStroke} strokeWidth="1.4" />
          <line x1="120" y1="90" x2="280" y2="180" stroke={guideStroke} strokeWidth="1.2" />
          <line x1="280" y1="90" x2="120" y2="180" stroke={guideStroke} strokeWidth="1.2" />

          <line x1="120" y1="90" x2="120" y2="180" stroke={primaryStroke} strokeWidth="1.6" />
          <line x1="280" y1="90" x2="280" y2="180" stroke={primaryStroke} strokeWidth="1.6" />
          <line x1="120" y1="180" x2="120" y2="270" stroke={primaryStroke} strokeWidth="1.6" />
          <line x1="280" y1="180" x2="280" y2="270" stroke={primaryStroke} strokeWidth="1.6" />

          <line x1="120" y1="180" x2="200" y2="235" stroke={secondaryStroke} strokeWidth="1.4" />
          <line x1="280" y1="180" x2="200" y2="235" stroke={secondaryStroke} strokeWidth="1.4" />
          <line x1="120" y1="270" x2="200" y2="235" stroke={secondaryStroke} strokeWidth="1.4" />
          <line x1="280" y1="270" x2="200" y2="235" stroke={secondaryStroke} strokeWidth="1.4" />
          <line x1="120" y1="270" x2="200" y2="310" stroke={secondaryStroke} strokeWidth="1.4" />
          <line x1="280" y1="270" x2="200" y2="310" stroke={secondaryStroke} strokeWidth="1.4" />
          <line x1="200" y1="310" x2="200" y2="365" stroke={primaryStroke} strokeWidth="1.6" />

          {/* 10 Sephirothic Spheres (Nodes) */}
          {[
            { x: 200, y: 50, r: 16 }, // Keter
            { x: 280, y: 90, r: 15 }, // Chokhmah
            { x: 120, y: 90, r: 15 }, // Binah
            { x: 280, y: 180, r: 15 }, // Chesed
            { x: 120, y: 180, r: 15 }, // Gevurah
            { x: 200, y: 235, r: 16 }, // Tiferet
            { x: 280, y: 270, r: 15 }, // Netzach
            { x: 120, y: 270, r: 15 }, // Hod
            { x: 200, y: 310, r: 15 }, // Yesod
            { x: 200, y: 365, r: 16 }, // Malkuth
          ].map((n, i) => (
            <g key={i}>
              <circle cx={n.x} cy={n.y} r={n.r} stroke={primaryStroke} strokeWidth="2" fill="#FFFFFF" />
              <circle cx={n.x} cy={n.y} r={n.r - 5} stroke={guideStroke} strokeWidth="1" />
            </g>
          ))}
        </svg>
      );

    /* CHAPTER 12: SIERPINSKI SACRED FRACTAL TRIANGLE */
    case 'fractal-infinity':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Circumscribing Circle */}
          <circle cx="200" cy="200" r="185" stroke={primaryStroke} strokeWidth="1.8" />
          
          {/* Primary Outer Equilateral Triangle */}
          <polygon points="200,35 365,320 35,320" stroke={primaryStroke} strokeWidth="2.4" />
          
          {/* Level 1 Inverted Central Triangle */}
          <polygon points="200,320 282.5,177.5 117.5,177.5" stroke={primaryStroke} strokeWidth="2" />

          {/* Level 2 Sub-Triangles */}
          <polygon points="200,177.5 241.25,106.25 158.75,106.25" stroke={primaryStroke} strokeWidth="1.5" />
          <polygon points="282.5,320 323.75,248.75 241.25,248.75" stroke={primaryStroke} strokeWidth="1.5" />
          <polygon points="117.5,320 158.75,248.75 76.25,248.75" stroke={primaryStroke} strokeWidth="1.5" />

          {/* Level 3 Micro-Fractal Details */}
          {[
            [200, 106.25, 220.6, 70.6, 179.4, 70.6],
            [158.75, 177.5, 179.4, 141.9, 138.1, 141.9],
            [241.25, 177.5, 261.9, 141.9, 220.6, 141.9],
            [282.5, 248.75, 303.1, 213.1, 261.9, 213.1],
            [117.5, 248.75, 138.1, 213.1, 96.9, 213.1],
          ].map((pts, idx) => (
            <polygon
              key={idx}
              points={`${pts[0]},${pts[1]} ${pts[2]},${pts[3]} ${pts[4]},${pts[5]}`}
              stroke={guideStroke}
              strokeWidth="1.1"
            />
          ))}

          {/* Harmonic Concentric Circular Nodes */}
          <circle cx="200" cy="225" r="95" stroke={guideStroke} strokeWidth="0.9" strokeDasharray="3 3" />
        </svg>
      );

    /* CHAPTER 13: 4D TESSERACT (Hypercube of Spacetime Dimensions) */
    case 'spacetime-cone':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Master Celestial Circle */}
          <circle cx="200" cy="200" r="185" stroke={primaryStroke} strokeWidth="1.8" />
          
          {/* Outer Large Cube Projection */}
          <rect x="70" y="70" width="260" height="260" stroke={primaryStroke} strokeWidth="2.2" />
          
          {/* Inner Scaled Cube Projection */}
          <rect x="135" y="135" width="130" height="130" stroke={primaryStroke} strokeWidth="2" />
          
          {/* 8 Hyperspatial Connecting Vertex Vectors */}
          <line x1="70" y1="70" x2="135" y2="135" stroke={primaryStroke} strokeWidth="2" />
          <line x1="330" y1="70" x2="265" y2="135" stroke={primaryStroke} strokeWidth="2" />
          <line x1="330" y1="330" x2="265" y2="265" stroke={primaryStroke} strokeWidth="2" />
          <line x1="70" y1="330" x2="135" y2="265" stroke={primaryStroke} strokeWidth="2" />

          {/* Internal Diamond Matrix Cross Vectors */}
          <polygon points="200,70 330,200 200,330 70,200" stroke={secondaryStroke} strokeWidth="1.4" strokeDasharray="4 2" />
          <polygon points="200,135 265,200 200,265 135,200" stroke={guideStroke} strokeWidth="1.2" />
          
          {/* Center Coordinate Axis Nexus */}
          <line x1="200" y1="70" x2="200" y2="330" stroke={guideStroke} strokeWidth="1" strokeDasharray="3 3" />
          <line x1="70" y1="200" x2="330" y2="200" stroke={guideStroke} strokeWidth="1" strokeDasharray="3 3" />
          <circle cx="200" cy="200" r="5" fill={accentMark} />
        </svg>
      );

    /* CHAPTER 14: ARMED SPIRAL OF ENTROPY & SACRED LABYRINTH */
    case 'entropy-arrow':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Concentric Frame */}
          <circle cx="200" cy="200" r="185" stroke={primaryStroke} strokeWidth="1.8" />
          
          {/* Multi-Arm Archimedean & Logarithmic Sacred Spire */}
          {[0, 120, 240].map((rot) => (
            <g key={rot} transform={`rotate(${rot} 200 200)`}>
              <path
                d="M 200 200 Q 240 180, 260 200 T 320 200 T 370 200"
                stroke={primaryStroke}
                strokeWidth="2.2"
              />
              <path
                d="M 200 200 Q 220 150, 260 160 T 330 140 T 380 120"
                stroke={guideStroke}
                strokeWidth="1.2"
                strokeDasharray="4 2"
              />
            </g>
          ))}

          {/* 7 Concentric Orbital Steps */}
          {[25, 50, 75, 100, 125, 150, 175].map((r, i) => (
            <circle
              key={i}
              cx="200"
              cy="200"
              r={r}
              stroke={i % 2 === 0 ? secondaryStroke : subtleFaint}
              strokeWidth={i % 2 === 0 ? "1.2" : "0.8"}
              strokeDasharray={i % 2 === 0 ? "none" : "3 3"}
            />
          ))}

          {/* Hexagonal Alignment Crosshairs */}
          <line x1="25" y1="200" x2="375" y2="200" stroke={primaryStroke} strokeWidth="1" />
          <line x1="200" y1="25" x2="200" y2="375" stroke={primaryStroke} strokeWidth="1" />
          <circle cx="200" cy="200" r="5" fill={accentMark} />
        </svg>
      );

    /* CHAPTER 15: OUROBOROS COSMIC CIRCULARITY & INFINITY LOOP */
    case 'cosmic-twilight':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Outer Boundary */}
          <circle cx="200" cy="200" r="185" stroke={primaryStroke} strokeWidth="1.8" />
          <circle cx="200" cy="200" r="172" stroke={guideStroke} strokeWidth="0.9" strokeDasharray="5 3" />
          
          {/* Interlocked Lemniscate / Infinity Geometries */}
          <path
            d="M 120 200 C 120 130, 200 130, 200 200 C 200 270, 280 270, 280 200 C 280 130, 200 130, 200 200 C 200 270, 120 270, 120 200 Z"
            stroke={primaryStroke}
            strokeWidth="3.2"
          />
          <path
            d="M 120 200 C 120 145, 200 145, 200 200 C 200 255, 280 255, 280 200 C 280 145, 200 145, 200 200 C 200 255, 120 255, 120 200 Z"
            stroke={secondaryStroke}
            strokeWidth="1.5"
            strokeDasharray="4 2"
          />

          {/* Twin Focal Vortex Nodes */}
          <circle cx="140" cy="200" r="28" stroke={primaryStroke} strokeWidth="1.5" />
          <circle cx="260" cy="200" r="28" stroke={primaryStroke} strokeWidth="1.5" />
          <circle cx="140" cy="200" r="6" fill={accentMark} />
          <circle cx="260" cy="200" r="6" fill={accentMark} />

          {/* Radial Equilibrium Rays */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line
              key={deg}
              x1="200"
              y1="200"
              x2={200 + 172 * Math.cos((deg * Math.PI) / 180)}
              y2={200 + 172 * Math.sin((deg * Math.PI) / 180)}
              stroke={subtleFaint}
              strokeWidth="0.8"
            />
          ))}
        </svg>
      );

    /* CHAPTER 16: EVENT HORIZON ASYMPTOTE & SACRED HYPERBOLA */
    case 'event-horizon':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Frame */}
          <circle cx="200" cy="200" r="185" stroke={primaryStroke} strokeWidth="1.8" />
          
          {/* Schwarzschild Horizon Curvature Asymptotes */}
          <circle cx="200" cy="200" r="60" stroke={primaryStroke} strokeWidth="3.5" />
          <circle cx="200" cy="200" r="90" stroke={secondaryStroke} strokeWidth="1.8" strokeDasharray="6 3" />
          <circle cx="200" cy="200" r="130" stroke={primaryStroke} strokeWidth="1.5" />
          <circle cx="200" cy="200" r="165" stroke={guideStroke} strokeWidth="1" strokeDasharray="3 3" />

          {/* Hyperbolic Infalling Spacetime Geodesics */}
          {[-120, -60, 0, 60, 120].map((offset) => (
            <React.Fragment key={offset}>
              <path
                d={`M ${50 + offset} 40 Q 200 200 200 200`}
                stroke={primaryStroke}
                strokeWidth="1.4"
              />
              <path
                d={`M ${350 - offset} 360 Q 200 200 200 200`}
                stroke={primaryStroke}
                strokeWidth="1.4"
              />
            </React.Fragment>
          ))}

          {/* Central Singularity Bindu */}
          <circle cx="200" cy="200" r="12" fill={accentMark} />
        </svg>
      );

    /* CHAPTER 17: HOLOGRAPHIC ENCODING MATRIX & ENNEAGRAM */
    case 'holographic-boundary':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Boundary 2D Encoding Circle */}
          <circle cx="200" cy="200" r="185" stroke={primaryStroke} strokeWidth="2.2" />
          <circle cx="200" cy="200" r="175" stroke={guideStroke} strokeWidth="1" strokeDasharray="4 2" />

          {/* 9-Point Sacred Enneagram Chords */}
          {[0, 40, 80, 120, 160, 200, 240, 280, 320].map((deg, i) => {
            const rad = (deg * Math.PI) / 180;
            const x = 200 + 175 * Math.cos(rad);
            const y = 200 + 175 * Math.sin(rad);
            return (
              <circle key={i} cx={x} cy={y} r="5" stroke={primaryStroke} strokeWidth="1.5" fill="#FFFFFF" />
            );
          })}

          {/* Enneagram Internal Vector Web (1-4-2-8-5-7 Triangle-Hexad) */}
          <polygon points="200,25 351,288 49,288" stroke={primaryStroke} strokeWidth="1.8" />
          <path
            d="M 334 88 L 88 135 L 260 361 L 200 25 L 140 361 L 312 135 Z"
            stroke={secondaryStroke}
            strokeWidth="1.5"
          />

          {/* Holographic Projection Concentric Lattices */}
          <circle cx="200" cy="200" r="80" stroke={guideStroke} strokeWidth="1.2" strokeDasharray="4 4" />
          <circle cx="200" cy="200" r="30" stroke={primaryStroke} strokeWidth="1.5" />
          <circle cx="200" cy="200" r="4" fill={accentMark} />
        </svg>
      );

    /* CHAPTER 18: TETRAHEDRAL ATOMIC NUCLEOSYNTHESIS MATRIX */
    case 'stellar-nucleosynthesis':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Circumscribed Frame */}
          <circle cx="200" cy="200" r="185" stroke={primaryStroke} strokeWidth="1.8" />
          
          {/* 3D Regular Tetrahedron Isometric Matrix */}
          <polygon points="200,45 340,290 60,290" stroke={primaryStroke} strokeWidth="2.4" />
          <line x1="200" y1="45" x2="200" y2="205" stroke={primaryStroke} strokeWidth="2.2" />
          <line x1="340" y1="290" x2="200" y2="205" stroke={primaryStroke} strokeWidth="2.2" />
          <line x1="60" y1="290" x2="200" y2="205" stroke={primaryStroke} strokeWidth="2.2" />

          {/* Subdivided Elemental Face Triangles */}
          <polygon points="200,125 270,247.5 130,247.5" stroke={secondaryStroke} strokeWidth="1.6" />
          <polygon points="200,205 270,247.5 200,290" stroke={guideStroke} strokeWidth="1.2" />
          <polygon points="200,205 130,247.5 200,290" stroke={guideStroke} strokeWidth="1.2" />

          {/* Concentric Atomic Shell Harmonics */}
          <circle cx="200" cy="200" r="110" stroke={guideStroke} strokeWidth="1" strokeDasharray="4 3" />
          <circle cx="200" cy="200" r="6" fill={accentMark} />
        </svg>
      );

    /* CHAPTER 19: DOUBLE HELIX AS ROTATING PHI CYLINDER */
    case 'dna-double-helix':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Frame */}
          <circle cx="200" cy="200" r="185" stroke={primaryStroke} strokeWidth="1.8" />
          
          {/* Sine & Cosine Interlocking Phi Waves of the Helix */}
          <path
            d="M 120 40 Q 200 90 280 140 T 120 240 T 280 340"
            stroke={primaryStroke}
            strokeWidth="2.6"
          />
          <path
            d="M 280 40 Q 200 90 120 140 T 280 240 T 120 340"
            stroke={primaryStroke}
            strokeWidth="2.6"
          />

          {/* Hydrogen Base Pair Geometric Rungs */}
          {[60, 90, 120, 150, 180, 210, 240, 270, 300, 320].map((y, idx) => (
            <line
              key={idx}
              x1="130"
              y1={y}
              x2="270"
              y2={y}
              stroke={idx % 2 === 0 ? secondaryStroke : guideStroke}
              strokeWidth={idx % 2 === 0 ? "1.6" : "1.1"}
            />
          ))}

          {/* Golden Mean Cylindrical Axis */}
          <line x1="200" y1="30" x2="200" y2="370" stroke={guideStroke} strokeWidth="1" strokeDasharray="4 3" />
          <ellipse cx="200" cy="200" rx="80" ry="165" stroke={subtleFaint} strokeWidth="1" />
        </svg>
      );

    /* CHAPTER 20: SACRED MANDALA OF CONSCIOUSNESS & MULTI-PETAL LOTUS */
    case 'synaptic-cosmos':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Boundary */}
          <circle cx="200" cy="200" r="185" stroke={primaryStroke} strokeWidth="1.8" />
          <circle cx="200" cy="200" r="168" stroke={primaryStroke} strokeWidth="1" strokeDasharray="4 2" />

          {/* 16-Petal Geometric Lotus Wheel */}
          {[0, 22.5, 45, 67.5, 90, 112.5, 135, 157.5, 180, 202.5, 225, 247.5, 270, 292.5, 315, 337.5].map((deg) => (
            <ellipse
              key={deg}
              cx="200"
              cy="120"
              rx="22"
              ry="65"
              stroke={primaryStroke}
              strokeWidth="1.2"
              transform={`rotate(${deg} 200 200)`}
            />
          ))}

          {/* Inner 8-Star Hexadecagram */}
          <polygon points="200,80 285,200 200,320 115,200" stroke={primaryStroke} strokeWidth="1.8" />
          <polygon points="285,115 285,285 115,285 115,115" stroke={secondaryStroke} strokeWidth="1.4" strokeDasharray="3 2" />

          {/* Central Eye of Pure Awareness */}
          <circle cx="200" cy="200" r="32" stroke={primaryStroke} strokeWidth="2" fill="#FFFFFF" />
          <circle cx="200" cy="200" r="14" stroke={primaryStroke} strokeWidth="1.5" />
          <circle cx="200" cy="200" r="5" fill={accentMark} />
        </svg>
      );

    /* CHAPTER 21: NESTED GEOMETRIC POLYHEDRA / PREDICTIVE COGNITION */
    case 'predictive-brain':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Celestial Envelope */}
          <circle cx="200" cy="200" r="185" stroke={primaryStroke} strokeWidth="1.8" />
          
          {/* Concentric Nested Regular Polygons (Decagon, Octagon, Hexagon, Square, Triangle) */}
          {/* Decagon */}
          <polygon points="200,30 288,59 342,133 342,227 288,301 200,330 112,301 58,227 58,133 112,59" stroke={primaryStroke} strokeWidth="1.8" />
          {/* Octagon */}
          <polygon points="200,55 285,90 320,175 285,260 200,295 115,260 80,175 115,90" stroke={secondaryStroke} strokeWidth="1.6" />
          {/* Hexagon */}
          <polygon points="200,85 265,122 265,198 200,235 135,198 135,122" stroke={primaryStroke} strokeWidth="1.8" />
          {/* Square */}
          <rect x="150" y="150" width="100" height="100" stroke={secondaryStroke} strokeWidth="1.6" />
          {/* Triangle */}
          <polygon points="200,150 243,225 157,225" stroke={primaryStroke} strokeWidth="2" />

          {/* Central Focal Dot */}
          <circle cx="200" cy="200" r="5" fill={accentMark} />
        </svg>
      );

    /* CHAPTER 22: GOLIA’S POINT & THE PRIME MOVER (Emanation Cone) */
    case 'prime-mover':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Circular Frame */}
          <circle cx="200" cy="200" r="185" stroke={primaryStroke} strokeWidth="1.8" />
          
          {/* Concentric Divine Spheres of Emanation */}
          {[30, 60, 90, 120, 150, 180].map((r, idx) => (
            <circle
              key={idx}
              cx="200"
              cy="200"
              r={r}
              stroke={primaryStroke}
              strokeWidth={idx === 0 ? "2.4" : "1.3"}
              strokeDasharray={idx % 2 === 0 ? "none" : "5 3"}
            />
          ))}

          {/* Equilateral Triangle of the First Cause */}
          <polygon points="200,30 347,285 53,285" stroke={primaryStroke} strokeWidth="2.2" />
          <polygon points="200,370 347,115 53,115" stroke={guideStroke} strokeWidth="1.4" />

          {/* Central Point of Absolute Origin */}
          <circle cx="200" cy="200" r="8" fill={accentMark} />
        </svg>
      );

    /* CHAPTER 23: MODAL LOGIC TESSERACT & POSSIBLE WORLDS LATTICE */
    case 'modal-logic-mesh':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Frame */}
          <circle cx="200" cy="200" r="185" stroke={primaryStroke} strokeWidth="1.8" />
          
          {/* Isometric Diamond Grid of Symmetrical World States */}
          {[-120, -60, 0, 60, 120].map((offset) => (
            <React.Fragment key={offset}>
              <line x1={80 + offset} y1="80" x2={200 + offset} y2="320" stroke={primaryStroke} strokeWidth="1.2" />
              <line x1={320 - offset} y1="80" x2={200 - offset} y2="320" stroke={primaryStroke} strokeWidth="1.2" />
            </React.Fragment>
          ))}

          {/* Outer Rhombus Matrix */}
          <polygon points="200,45 340,200 200,355 60,200" stroke={primaryStroke} strokeWidth="2.2" />
          <polygon points="200,105 280,200 200,295 120,200" stroke={primaryStroke} strokeWidth="1.8" />

          {/* Interlocking Modal Star */}
          <line x1="60" y1="200" x2="340" y2="200" stroke={primaryStroke} strokeWidth="1.5" />
          <line x1="200" y1="45" x2="200" y2="355" stroke={primaryStroke} strokeWidth="1.5" />
          <circle cx="200" cy="200" r="5" fill={accentMark} />
        </svg>
      );

    /* CHAPTER 24: COMPUTATIONAL MATRIX / ISOMETRIC CELLULAR AUTOMATON */
    case 'simulation-matrix':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Boundary */}
          <circle cx="200" cy="200" r="185" stroke={primaryStroke} strokeWidth="1.8" />
          
          {/* Isometric Cube Array (Metatron Subgrid) */}
          <polygon points="200,40 320,110 320,250 200,320 80,250 80,110" stroke={primaryStroke} strokeWidth="2.2" />
          <line x1="200" y1="40" x2="200" y2="180" stroke={primaryStroke} strokeWidth="2" />
          <line x1="320" y1="250" x2="200" y2="180" stroke={primaryStroke} strokeWidth="2" />
          <line x1="80" y1="250" x2="200" y2="180" stroke={primaryStroke} strokeWidth="2" />

          {/* Sub-Isometric Tessellations */}
          <polygon points="200,110 260,145 200,180 140,145" stroke={secondaryStroke} strokeWidth="1.5" />
          <polygon points="260,145 320,110 320,180 260,215" stroke={secondaryStroke} strokeWidth="1.5" />
          <polygon points="140,145 80,110 80,180 140,215" stroke={secondaryStroke} strokeWidth="1.5" />

          {/* Matrix Binary Geometrical Chords */}
          <circle cx="200" cy="180" r="6" fill={accentMark} />
        </svg>
      );

    /* CHAPTER 25: THE GOLDEN BALANCE OF REASON (Scale of Symmetries) */
    case 'ten-answers-scale':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Frame */}
          <circle cx="200" cy="200" r="185" stroke={primaryStroke} strokeWidth="1.8" />
          
          {/* Sacred Equilibrium Balance Beam */}
          <line x1="60" y1="135" x2="340" y2="135" stroke={primaryStroke} strokeWidth="3.2" strokeLinecap="round" />
          
          {/* Central Fulcrum Pyramid (Golden Triangle) */}
          <polygon points="200,135 170,335 230,335" stroke={primaryStroke} strokeWidth="2.2" fill="#FFFFFF" />
          <circle cx="200" cy="135" r="10" stroke={primaryStroke} strokeWidth="2" fill="#FFFFFF" />
          <circle cx="200" cy="135" r="4" fill={accentMark} />

          {/* Left Sacred Vessel */}
          <line x1="80" y1="135" x2="45" y2="245" stroke={primaryStroke} strokeWidth="1.6" />
          <line x1="80" y1="135" x2="115" y2="245" stroke={primaryStroke} strokeWidth="1.6" />
          <path d="M 35 245 Q 80 285 125 245 Z" stroke={primaryStroke} strokeWidth="2" fill="#FFFFFF" />

          {/* Right Sacred Vessel */}
          <line x1="320" y1="135" x2="285" y2="245" stroke={primaryStroke} strokeWidth="1.6" />
          <line x1="320" y1="135" x2="355" y2="245" stroke={primaryStroke} strokeWidth="1.6" />
          <path d="M 275 245 Q 320 285 365 245 Z" stroke={primaryStroke} strokeWidth="2" fill="#FFFFFF" />

          {/* Background Harmonizing Arcs */}
          <circle cx="200" cy="200" r="140" stroke={guideStroke} strokeWidth="1" strokeDasharray="4 3" />
        </svg>
      );

    /* CHAPTER 26: EPISTEMIC HORIZON & ASYMPTOTIC CONVERGENCE */
    case 'epistemic-horizon':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Master Frame */}
          <circle cx="200" cy="200" r="185" stroke={primaryStroke} strokeWidth="1.8" />
          
          {/* Asymptotic Golden S-Curve Horizon */}
          <path
            d="M 35 340 Q 200 330 200 200 T 365 60"
            stroke={primaryStroke}
            strokeWidth="3.2"
          />
          
          {/* Horizontal Equator Axis */}
          <line x1="30" y1="200" x2="370" y2="200" stroke={primaryStroke} strokeWidth="1.6" strokeDasharray="5 3" />
          <line x1="200" y1="30" x2="200" y2="370" stroke={primaryStroke} strokeWidth="1.6" strokeDasharray="5 3" />

          {/* Converging Geometric Ray Lines */}
          {[30, 60, 90, 120, 150].map((deg) => (
            <line
              key={deg}
              x1="200"
              y1="200"
              x2={200 + 175 * Math.cos((deg * Math.PI) / 180)}
              y2={200 + 175 * Math.sin((deg * Math.PI) / 180)}
              stroke={guideStroke}
              strokeWidth="1.1"
            />
          ))}

          {/* Focal Node */}
          <circle cx="200" cy="200" r="7" stroke={primaryStroke} strokeWidth="2" fill="#FFFFFF" />
          <circle cx="200" cy="200" r="3" fill={accentMark} />
        </svg>
      );

    /* CHAPTER 27: TREFOIL KNOT / LINGUISTIC OUROBOROS */
    case 'linguistic-ouroboros':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Sacred Frame */}
          <circle cx="200" cy="200" r="185" stroke={primaryStroke} strokeWidth="1.8" />
          
          {/* Sacred Trefoil Triquetra Knot (Triune Trinity Loop) */}
          <path
            d="M 200 80 C 130 180, 130 300, 200 250 C 270 300, 270 180, 200 80 Z"
            stroke={primaryStroke}
            strokeWidth="3.2"
          />
          <path
            d="M 200 80 C 130 180, 130 300, 200 250 C 270 300, 270 180, 200 80 Z"
            stroke={primaryStroke}
            strokeWidth="3.2"
            transform="rotate(120 200 200)"
          />
          <path
            d="M 200 80 C 130 180, 130 300, 200 250 C 270 300, 270 180, 200 80 Z"
            stroke={primaryStroke}
            strokeWidth="3.2"
            transform="rotate(240 200 200)"
          />

          {/* Unbroken Central Harmonizing Circle */}
          <circle cx="200" cy="200" r="85" stroke={secondaryStroke} strokeWidth="2.2" />
          <circle cx="200" cy="200" r="5" fill={accentMark} />
        </svg>
      );

    /* CHAPTER 28: ASTROLABE OF THE OPEN FRONTIER */
    case 'cosmic-frontier':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Celestial Outer Astrolabe Rings */}
          <circle cx="200" cy="200" r="185" stroke={primaryStroke} strokeWidth="2.2" />
          <circle cx="200" cy="200" r="170" stroke={primaryStroke} strokeWidth="1.2" strokeDasharray="2 2" />
          <circle cx="200" cy="200" r="140" stroke={secondaryStroke} strokeWidth="1.6" />
          <circle cx="200" cy="200" r="100" stroke={primaryStroke} strokeWidth="1.4" />
          <circle cx="200" cy="200" r="60" stroke={guideStroke} strokeWidth="1.2" strokeDasharray="4 2" />

          {/* 8-Point Compass Rose Diamond Star */}
          <polygon points="200,30 214,186 200,200 186,186" fill={primaryStroke} />
          <polygon points="200,370 214,214 200,200 186,214" fill={primaryStroke} />
          <polygon points="370,200 214,214 200,200 214,186" fill={primaryStroke} />
          <polygon points="30,200 186,214 200,200 186,186" fill={primaryStroke} />

          {/* Intercardinal Diamond Points */}
          <polygon points="320,80 210,190 200,200 190,210" fill={guideStroke} />
          <polygon points="80,320 190,210 200,200 210,190" fill={guideStroke} />
          <polygon points="320,320 210,210 200,200 190,190" fill={guideStroke} />
          <polygon points="80,80 190,190 200,200 210,210" fill={guideStroke} />

          {/* Center Nexus Eye */}
          <circle cx="200" cy="200" r="12" stroke={primaryStroke} strokeWidth="2" fill="#FFFFFF" />
          <circle cx="200" cy="200" r="5" fill={accentMark} />
        </svg>
      );

    /* EPILOGUE: THE GRAND COSMIC MANDALA (Unified Synthesis) */
    case 'cosmic-mandala':
    default:
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Master Rings */}
          <circle cx="200" cy="200" r="185" stroke={primaryStroke} strokeWidth="2.4" />
          <circle cx="200" cy="200" r="172" stroke={guideStroke} strokeWidth="1" strokeDasharray="3 3" />
          <circle cx="200" cy="200" r="150" stroke={primaryStroke} strokeWidth="1.6" />
          <circle cx="200" cy="200" r="120" stroke={secondaryStroke} strokeWidth="1.4" />
          <circle cx="200" cy="200" r="85" stroke={primaryStroke} strokeWidth="1.6" />
          <circle cx="200" cy="200" r="45" stroke={primaryStroke} strokeWidth="2" />

          {/* 12-Star Sacred Geometry Petal Array */}
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <g key={deg} transform={`rotate(${deg} 200 200)`}>
              <ellipse cx="200" cy="110" rx="20" ry="55" stroke={primaryStroke} strokeWidth="1.2" />
              <line x1="200" y1="15" x2="200" y2="45" stroke={primaryStroke} strokeWidth="1.8" />
              <circle cx="200" cy="30" r="3" fill={accentMark} />
            </g>
          ))}

          {/* Overlapping Hexagonal Star Matrix */}
          <polygon points="200,50 330,275 70,275" stroke={primaryStroke} strokeWidth="1.5" />
          <polygon points="200,350 330,125 70,125" stroke={primaryStroke} strokeWidth="1.5" />

          {/* Central Bindu */}
          <circle cx="200" cy="200" r="10" stroke={primaryStroke} strokeWidth="2" fill="#FFFFFF" />
          <circle cx="200" cy="200" r="4.5" fill={accentMark} />
        </svg>
      );
  }
};
