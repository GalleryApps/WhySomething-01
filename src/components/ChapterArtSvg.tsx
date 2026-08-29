import React from 'react';

interface ChapterArtSvgProps {
  theme: string;
  className?: string;
  colorMode?: 'light' | 'dark';
}

export const ChapterArtSvg: React.FC<ChapterArtSvgProps> = ({ 
  theme, 
  className = "w-full max-w-[420px] h-auto mx-auto",
  colorMode = 'light' 
}) => {
  // Editorial palette for scientific diagrams
  const isDark = colorMode === 'dark';
  
  const primaryStroke = isDark ? "#FFFFFF" : "#1A1A1A";
  const secondaryStroke = isDark ? "#D4AF37" : "#8B5A2B";
  const guideStroke = isDark ? "rgba(255, 255, 255, 0.4)" : "rgba(139, 90, 43, 0.35)";
  const subtleFaint = isDark ? "rgba(255, 255, 255, 0.15)" : "rgba(0, 0, 0, 0.12)";
  const gridLine = isDark ? "rgba(255, 255, 255, 0.08)" : "rgba(0, 0, 0, 0.06)";
  const accentMark = isDark ? "#E5C158" : "#8B5A2B";
  const nodeFill = isDark ? "#111111" : "#FFFFFF";
  const textFill = isDark ? "#E0E0E0" : "#222222";
  const textMuted = isDark ? "#AAAAAA" : "#666666";

  switch (theme) {
    /* PROLOGUE: THE PRIMORDIAL QUANTUM PHASE TRANSITION & PLANCK THRESHOLD */
    case 'cosmic-egg':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Background Coordinate Metric */}
          <circle cx="200" cy="200" r="180" stroke={gridLine} strokeWidth="1" />
          <circle cx="200" cy="200" r="140" stroke={gridLine} strokeWidth="1" />
          <circle cx="200" cy="200" r="100" stroke={gridLine} strokeWidth="1" />
          
          {/* Crosshairs & Planck Scale Radius */}
          <line x1="200" y1="20" x2="200" y2="380" stroke={subtleFaint} strokeWidth="1" strokeDasharray="3 3" />
          <line x1="20" y1="200" x2="380" y2="200" stroke={subtleFaint} strokeWidth="1" strokeDasharray="3 3" />
          
          {/* Expanding Quantum Wavefronts (Logarithmic Spiral / Shock) */}
          <path d="M 200 200 m 0 -20 a 20 20 0 1 1 0 40 a 20 20 0 1 1 0 -40" stroke={primaryStroke} strokeWidth="1.8" />
          <path d="M 200 200 m 0 -50 a 50 50 0 1 1 0 100 a 50 50 0 1 1 0 -100" stroke={secondaryStroke} strokeWidth="1.5" strokeDasharray="4 2" />
          <path d="M 200 200 m 0 -90 a 90 90 0 1 1 0 180 a 90 90 0 1 1 0 -180" stroke={primaryStroke} strokeWidth="1.2" />
          <path d="M 200 200 m 0 -135 a 135 135 0 1 1 0 270 a 135 135 0 1 1 0 -270" stroke={guideStroke} strokeWidth="1.2" strokeDasharray="6 3" />
          <path d="M 200 200 m 0 -170 a 170 170 0 1 1 0 340 a 170 170 0 1 1 0 -340" stroke={primaryStroke} strokeWidth="1.6" />

          {/* Radiating Symmetry Breaking Vectors */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const x1 = 200 + 40 * Math.cos(rad);
            const y1 = 200 + 40 * Math.sin(rad);
            const x2 = 200 + 160 * Math.cos(rad);
            const y2 = 200 + 160 * Math.sin(rad);
            return <line key={deg} x1={x1} y1={y1} x2={x2} y2={y2} stroke={guideStroke} strokeWidth="1" />;
          })}

          {/* Planck Core Singularity */}
          <circle cx="200" cy="200" r="6" fill={accentMark} />
          
          {/* Scientific Labels & Formula */}
          <text x="200" y="55" fill={textMuted} fontSize="9" fontFamily="monospace" textAnchor="middle" letterSpacing="0.1em">PLANCK THRESHOLD t_p = 5.39×10⁻⁴⁴ s</text>
          <text x="320" y="215" fill={textFill} fontSize="10" fontFamily="serif" fontStyle="italic">a(t) ~ e^{`{Ht}`}</text>
          <text x="80" y="215" fill={textFill} fontSize="10" fontFamily="serif" fontStyle="italic">∇²Φ - c⁻²∂²Φ/∂t²</text>
          <text x="200" y="360" fill={textMuted} fontSize="9" fontFamily="monospace" textAnchor="middle" letterSpacing="0.15em">PRIMORDIAL QUANTUM INCEPTION</text>
        </svg>
      );

    /* CHAPTER 1: PARMENIDEAN SPHERE & CAUSAL REGRESS LATTICE */
    case 'parmenides-ouroboros':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Parmenides Immutable Sphere of Being */}
          <circle cx="200" cy="170" r="120" stroke={primaryStroke} strokeWidth="2" />
          <ellipse cx="200" cy="170" rx="120" ry="45" stroke={guideStroke} strokeWidth="1.2" strokeDasharray="4 2" />
          <ellipse cx="200" cy="170" rx="50" ry="120" stroke={guideStroke} strokeWidth="1.2" strokeDasharray="4 2" />
          
          {/* Self-Causation / Causal Loop Chord */}
          <circle cx="200" cy="170" r="5" fill={accentMark} />
          <line x1="200" y1="50" x2="200" y2="290" stroke={secondaryStroke} strokeWidth="1.5" />
          <line x1="80" y1="170" x2="320" y2="170" stroke={secondaryStroke} strokeWidth="1.5" />

          {/* Causal Regress Tree (Aristotle / Aquinas Regress) */}
          <path d="M 200 290 L 140 340 M 200 290 L 260 340 M 140 340 L 110 375 M 140 340 L 170 375 M 260 340 L 230 375 M 260 340 L 290 375" stroke={primaryStroke} strokeWidth="1.4" />
          
          {/* Nodes */}
          <circle cx="200" cy="290" r="4" fill={nodeFill} stroke={primaryStroke} strokeWidth="1.5" />
          <circle cx="140" cy="340" r="3.5" fill={nodeFill} stroke={primaryStroke} strokeWidth="1.5" />
          <circle cx="260" cy="340" r="3.5" fill={nodeFill} stroke={primaryStroke} strokeWidth="1.5" />
          <circle cx="110" cy="375" r="2.5" fill={accentMark} />
          <circle cx="170" cy="375" r="2.5" fill={accentMark} />
          <circle cx="230" cy="375" r="2.5" fill={accentMark} />
          <circle cx="290" cy="375" r="2.5" fill={accentMark} />

          {/* Labels */}
          <text x="200" y="35" fill={textMuted} fontSize="9" fontFamily="monospace" textAnchor="middle" letterSpacing="0.1em">PARMENIDEAN SPHERE OF BEING</text>
          <text x="200" y="165" fill={textFill} fontSize="11" fontFamily="serif" fontStyle="italic" textAnchor="middle">Ex Nihilo Nihil Fit</text>
          <text x="200" y="315" fill={textMuted} fontSize="8.5" fontFamily="monospace" textAnchor="middle">FIRST CAUSE / AXIOMATIC BASELINE</text>
        </svg>
      );

    /* CHAPTER 2: QUANTUM VACUUM ZERO-POINT FLUCTUATIONS */
    case 'vacuum-geometry':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Vacuum Ground State Boundary */}
          <rect x="30" y="30" width="340" height="340" stroke={primaryStroke} strokeWidth="1.8" />
          
          {/* Energy-Time Coordinate Axes */}
          <line x1="50" y1="200" x2="350" y2="200" stroke={subtleFaint} strokeWidth="1.5" />
          <line x1="200" y1="50" x2="200" y2="350" stroke={subtleFaint} strokeWidth="1.5" />
          <polygon points="355,200 345,196 345,204" fill={textMuted} />
          <polygon points="200,45 196,55 204,55" fill={textMuted} />
          
          {/* Quantum Harmonic Oscillator Zero-Point Wavepacket (E_0 = 1/2 hbar omega) */}
          <path d="M 50 200 Q 80 140, 110 200 T 170 200 T 230 200 T 290 200 T 350 200" stroke={guideStroke} strokeWidth="1.4" fill="none" />
          <path d="M 50 200 Q 95 270, 140 200 T 230 200 T 320 200" stroke={secondaryStroke} strokeWidth="1.6" fill="none" />
          
          {/* Virtual Particle-Antiparticle Spontaneous Creation Loop (Feynman Loop) */}
          <circle cx="200" cy="140" r="30" stroke={primaryStroke} strokeWidth="1.8" strokeDasharray="5 3" />
          <circle cx="170" cy="140" r="4" fill={accentMark} />
          <circle cx="230" cy="140" r="4" fill={nodeFill} stroke={primaryStroke} strokeWidth="1.5" />
          <path d="M 170 140 A 30 30 0 0 1 230 140" stroke={primaryStroke} strokeWidth="2" />
          <path d="M 230 140 A 30 30 0 0 1 170 140" stroke={primaryStroke} strokeWidth="2" />

          {/* Labels & Uncertainty Principle */}
          <text x="200" y="235" fill={textFill} fontSize="12" fontFamily="serif" fontStyle="italic" textAnchor="middle">ΔE · Δt ≥ ℏ / 2</text>
          <text x="200" y="260" fill={textMuted} fontSize="9" fontFamily="monospace" textAnchor="middle">VACUUM GROUND STATE |0⟩ ≠ ∅</text>
          <text x="140" y="130" fill={textMuted} fontSize="8.5" fontFamily="monospace">e⁻ (matter)</text>
          <text x="240" y="130" fill={textMuted} fontSize="8.5" fontFamily="monospace">e⁺ (antimatter)</text>
          <text x="330" y="190" fill={textMuted} fontSize="8.5" fontFamily="monospace">t</text>
          <text x="210" y="60" fill={textMuted} fontSize="8.5" fontFamily="monospace">E</text>
        </svg>
      );

    /* CHAPTER 3: FLRW METRIC & COSMIC SCALE FACTOR EXPANSION */
    case 'cosmic-expansion':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Expanding Metric Manifold Grid */}
          {[60, 110, 170, 240, 320].map((r, i) => (
            <circle key={i} cx="200" cy="200" r={r / 2} stroke={i % 2 === 0 ? primaryStroke : guideStroke} strokeWidth={i === 4 ? "1.8" : "1.2"} strokeDasharray={i % 2 === 1 ? "4 3" : undefined} />
          ))}

          {/* Radial Metric Geodesic Lines */}
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const x2 = 200 + 175 * Math.cos(rad);
            const y2 = 200 + 175 * Math.sin(rad);
            return <line key={deg} x1="200" y1="200" x2={x2} y2={y2} stroke={subtleFaint} strokeWidth="1" />;
          })}

          {/* Comoving Observers / Galaxies at Nodes */}
          {[45, 135, 225, 315].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const x = 200 + 120 * Math.cos(rad);
            const y = 200 + 120 * Math.sin(rad);
            return (
              <g key={deg}>
                <circle cx={x} cy={y} r="5" fill={nodeFill} stroke={secondaryStroke} strokeWidth="2" />
                <line x1={x} y1={y} x2={x + 18 * Math.cos(rad)} y2={y + 18 * Math.sin(rad)} stroke={accentMark} strokeWidth="1.8" />
                <polygon points={`${x + 22 * Math.cos(rad)},${y + 22 * Math.sin(rad)} ${x + 14 * Math.cos(rad) - 4 * Math.sin(rad)},${y + 14 * Math.sin(rad) + 4 * Math.cos(rad)} ${x + 14 * Math.cos(rad) + 4 * Math.sin(rad)},${y + 14 * Math.sin(rad) - 4 * Math.cos(rad)}`} fill={accentMark} />
              </g>
            );
          })}

          {/* Center Observer */}
          <circle cx="200" cy="200" r="5" fill={accentMark} />

          {/* FLRW Metric Equation */}
          <text x="200" y="45" fill={textFill} fontSize="10.5" fontFamily="serif" fontStyle="italic" textAnchor="middle">ds² = -c²dt² + a(t)² [ dr²/(1-kr²) + r²dΩ² ]</text>
          <text x="200" y="375" fill={textMuted} fontSize="9" fontFamily="monospace" textAnchor="middle" letterSpacing="0.12em">HUBBLE-LEMAÎTRE FLOW: v = H₀ · d</text>
        </svg>
      );

    /* CHAPTER 4: CASIMIR CAVITY & BOUNDARY MODE EXCLUSION */
    case 'casimir-plates':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Conducting Parallel Plates */}
          <rect x="130" y="50" width="12" height="300" fill={nodeFill} stroke={primaryStroke} strokeWidth="2" />
          <rect x="258" y="50" width="12" height="300" fill={nodeFill} stroke={primaryStroke} strokeWidth="2" />

          {/* External Vacuum Modes (Unrestricted high mode density) */}
          <path d="M 40 100 Q 60 70, 80 100 T 125 100" stroke={guideStroke} strokeWidth="1.2" />
          <path d="M 40 140 Q 55 120, 70 140 T 100 140 T 125 140" stroke={guideStroke} strokeWidth="1.2" />
          <path d="M 40 200 Q 62 170, 85 200 T 125 200" stroke={guideStroke} strokeWidth="1.2" />
          <path d="M 40 260 Q 55 240, 70 260 T 100 260 T 125 260" stroke={guideStroke} strokeWidth="1.2" />
          <path d="M 40 300 Q 60 270, 80 300 T 125 300" stroke={guideStroke} strokeWidth="1.2" />

          <path d="M 275 100 Q 295 70, 315 100 T 360 100" stroke={guideStroke} strokeWidth="1.2" />
          <path d="M 275 140 Q 290 120, 305 140 T 335 140 T 360 140" stroke={guideStroke} strokeWidth="1.2" />
          <path d="M 275 200 Q 297 170, 320 200 T 360 200" stroke={guideStroke} strokeWidth="1.2" />
          <path d="M 275 260 Q 290 240, 305 260 T 335 260 T 360 260" stroke={guideStroke} strokeWidth="1.2" />
          <path d="M 275 300 Q 295 270, 315 300 T 360 300" stroke={guideStroke} strokeWidth="1.2" />

          {/* Internal Cavity Resonant Standing Wave (Excluded Modes λ > 2d) */}
          <path d="M 142 160 Q 200 110, 258 160" stroke={secondaryStroke} strokeWidth="2" fill="none" />
          <path d="M 142 160 Q 200 210, 258 160" stroke={secondaryStroke} strokeWidth="1.4" strokeDasharray="4 2" fill="none" />
          <path d="M 142 240 Q 171 210, 200 240 T 258 240" stroke={primaryStroke} strokeWidth="1.8" fill="none" />

          {/* Net Inward Radiation Pressure Arrows */}
          <line x1="80" y1="200" x2="120" y2="200" stroke={accentMark} strokeWidth="2.5" />
          <polygon points="125,200 115,195 115,205" fill={accentMark} />
          
          <line x1="320" y1="200" x2="280" y2="200" stroke={accentMark} strokeWidth="2.5" />
          <polygon points="275,200 285,195 285,205" fill={accentMark} />

          {/* Separation Distance Marker */}
          <line x1="142" y1="365" x2="258" y2="365" stroke={primaryStroke} strokeWidth="1.2" />
          <line x1="142" y1="360" x2="142" y2="370" stroke={primaryStroke} strokeWidth="1.2" />
          <line x1="258" y1="360" x2="258" y2="370" stroke={primaryStroke} strokeWidth="1.2" />
          <text x="200" y="380" fill={textFill} fontSize="10" fontFamily="serif" fontStyle="italic" textAnchor="middle">cavity width d</text>

          {/* Casimir Formula */}
          <text x="200" y="38" fill={textFill} fontSize="11" fontFamily="serif" fontStyle="italic" textAnchor="middle">F/A = - (π² ℏ c) / (240 d⁴)</text>
          <text x="200" y="290" fill={textMuted} fontSize="8.5" fontFamily="monospace" textAnchor="middle">NEGATIVE VACUUM PRESSURE</text>
        </svg>
      );

    /* CHAPTER 5: DOUBLE-SLIT INTERFERENCE & WAVE-PARTICLE DUALITY */
    case 'wave-particle-duality':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Incident Plane Wave */}
          {[40, 65, 90, 115].map((x) => (
            <line key={x} x1={x} y1="60" x2={x} y2="340" stroke={guideStroke} strokeWidth="1.2" />
          ))}

          {/* Double Slit Barrier */}
          <line x1="130" y1="40" x2="130" y2="160" stroke={primaryStroke} strokeWidth="3" />
          <line x1="130" y1="180" x2="130" y2="220" stroke={primaryStroke} strokeWidth="3" />
          <line x1="130" y1="240" x2="130" y2="360" stroke={primaryStroke} strokeWidth="3" />

          {/* Diffracting Circular Wavefronts from Slit 1 (y=170) & Slit 2 (y=230) */}
          {[30, 60, 90, 120, 150].map((r) => (
            <g key={r}>
              <path d={`M 130 ${170 - r} A ${r} ${r} 0 0 1 130 ${170 + r}`} stroke={subtleFaint} strokeWidth="1" />
              <path d={`M 130 ${230 - r} A ${r} ${r} 0 0 1 130 ${230 + r}`} stroke={subtleFaint} strokeWidth="1" />
            </g>
          ))}

          {/* Detection Screen */}
          <line x1="300" y1="40" x2="300" y2="360" stroke={primaryStroke} strokeWidth="2" />

          {/* Interference Intensity Curve: I(y) ~ cos^2(y) */}
          <path d="M 300 60 Q 310 80, 300 100 Q 330 130, 300 160 Q 360 200, 300 240 Q 330 270, 300 300 Q 310 320, 300 340" stroke={secondaryStroke} strokeWidth="2" fill="none" />
          
          {/* Intensity peaks */}
          <circle cx="360" cy="200" r="3.5" fill={accentMark} />
          <circle cx="330" cy="145" r="3" fill={accentMark} />
          <circle cx="330" cy="255" r="3" fill={accentMark} />

          {/* Slit Labels & Equation */}
          <text x="130" y="30" fill={textMuted} fontSize="9" fontFamily="monospace" textAnchor="middle">DOUBLE SLIT</text>
          <text x="300" y="30" fill={textMuted} fontSize="9" fontFamily="monospace" textAnchor="middle">DETECTOR SCREEN</text>
          <text x="210" y="380" fill={textFill} fontSize="11" fontFamily="serif" fontStyle="italic" textAnchor="middle">|ψ_total|² = |ψ₁ + ψ₂|²</text>
        </svg>
      );

    /* CHAPTER 6: SCHRÖDINGER'S SUPERPOSITION & DECOHERENCE */
    case 'superposition-feline':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Quantum Bloch Sphere / Phase Space */}
          <circle cx="200" cy="180" r="120" stroke={primaryStroke} strokeWidth="1.8" />
          <ellipse cx="200" cy="180" rx="120" ry="40" stroke={guideStroke} strokeWidth="1.2" strokeDasharray="4 2" />
          <line x1="200" y1="50" x2="200" y2="310" stroke={subtleFaint} strokeWidth="1.5" />
          <line x1="70" y1="180" x2="330" y2="180" stroke={subtleFaint} strokeWidth="1.5" />

          {/* North Pole |0⟩ Undecayed / Alive */}
          <circle cx="200" cy="60" r="5" fill={nodeFill} stroke={primaryStroke} strokeWidth="2" />
          <text x="200" y="45" fill={textFill} fontSize="11" fontFamily="serif" fontStyle="italic" textAnchor="middle">|0⟩ Undecayed (Alive)</text>

          {/* South Pole |1⟩ Decayed / Dead */}
          <circle cx="200" cy="300" r="5" fill={nodeFill} stroke={primaryStroke} strokeWidth="2" />
          <text x="200" y="325" fill={textFill} fontSize="11" fontFamily="serif" fontStyle="italic" textAnchor="middle">|1⟩ Decayed (Dead)</text>

          {/* Superposition State Vector |Ψ⟩ on Equator */}
          <line x1="200" y1="180" x2="290" y2="140" stroke={secondaryStroke} strokeWidth="2.5" />
          <polygon points="295,138 284,136 288,146" fill={accentMark} />
          <circle cx="200" cy="180" r="4" fill={accentMark} />

          {/* Decoherence Damping Ellipse */}
          <path d="M 290 140 C 270 170, 240 180, 200 180" stroke={accentMark} strokeWidth="1.4" strokeDasharray="3 3" />

          {/* Superposition Wavefunction Formula */}
          <text x="200" y="360" fill={textFill} fontSize="11" fontFamily="serif" fontStyle="italic" textAnchor="middle">|Ψ⟩ = 1/√2 |Alive⟩ + 1/√2 |Dead⟩</text>
          <text x="200" y="380" fill={textMuted} fontSize="8.5" fontFamily="monospace" textAnchor="middle">ENVIRONMENTAL PHASE DECOHERENCE: τ_d ≪ 10⁻²⁰ s</text>
        </svg>
      );

    /* CHAPTER 7: DELAYED-CHOICE QUANTUM ERASER INTERFEROMETER */
    case 'synapse-savannah':
    case 'quantum-eraser':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Laser Source & BBO Crystal */}
          <rect x="40" y="180" width="35" height="40" fill={nodeFill} stroke={primaryStroke} strokeWidth="1.8" />
          <text x="57" y="205" fill={textMuted} fontSize="8" fontFamily="monospace" textAnchor="middle">BBO</text>

          {/* Signal & Idler Photon Paths */}
          <line x1="75" y1="190" x2="160" y2="110" stroke={primaryStroke} strokeWidth="1.5" />
          <line x1="75" y1="210" x2="160" y2="290" stroke={primaryStroke} strokeWidth="1.5" />

          {/* Signal Primary Detector D0 */}
          <rect x="160" y="90" width="30" height="40" fill={nodeFill} stroke={secondaryStroke} strokeWidth="1.8" />
          <text x="175" y="115" fill={accentMark} fontSize="9" fontFamily="monospace" textAnchor="middle">D₀</text>

          {/* Beam Splitters (BSa, BSb, BSc) for Idler Path */}
          <line x1="150" y1="280" x2="170" y2="300" stroke={primaryStroke} strokeWidth="2.5" />
          <line x1="240" y1="200" x2="260" y2="220" stroke={secondaryStroke} strokeWidth="2.5" />
          <line x1="240" y1="320" x2="260" y2="340" stroke={secondaryStroke} strokeWidth="2.5" />

          {/* Which-Way Detectors (D3, D4) & Eraser Detectors (D1, D2) */}
          <rect x="310" y="150" width="28" height="30" fill={nodeFill} stroke={primaryStroke} strokeWidth="1.5" />
          <text x="324" y="170" fill={textFill} fontSize="8.5" fontFamily="monospace" textAnchor="middle">D₁</text>

          <rect x="310" y="210" width="28" height="30" fill={nodeFill} stroke={primaryStroke} strokeWidth="1.5" />
          <text x="324" y="230" fill={textFill} fontSize="8.5" fontFamily="monospace" textAnchor="middle">D₂</text>

          <rect x="310" y="270" width="28" height="30" fill={nodeFill} stroke={primaryStroke} strokeWidth="1.5" />
          <text x="324" y="290" fill={textFill} fontSize="8.5" fontFamily="monospace" textAnchor="middle">D₃</text>

          <rect x="310" y="330" width="28" height="30" fill={nodeFill} stroke={primaryStroke} strokeWidth="1.5" />
          <text x="324" y="350" fill={textFill} fontSize="8.5" fontFamily="monospace" textAnchor="middle">D₄</text>

          {/* Connecting Interlocking Quantum Tracks */}
          <path d="M 165 295 L 250 210 L 310 165" stroke={guideStroke} strokeWidth="1.2" strokeDasharray="3 3" />
          <path d="M 165 295 L 250 330 L 310 345" stroke={guideStroke} strokeWidth="1.2" strokeDasharray="3 3" />
          <path d="M 250 210 L 310 225" stroke={guideStroke} strokeWidth="1.2" strokeDasharray="3 3" />
          <path d="M 250 330 L 310 285" stroke={guideStroke} strokeWidth="1.2" strokeDasharray="3 3" />

          {/* Labels */}
          <text x="200" y="45" fill={textFill} fontSize="10.5" fontFamily="serif" fontStyle="italic" textAnchor="middle">R₀₁ ∝ cos²(Δφ) — Erasure Restores Interference</text>
          <text x="200" y="385" fill={textMuted} fontSize="8.5" fontFamily="monospace" textAnchor="middle">WHEELER DELAYED-CHOICE COINCIDENCE CIRCUIT</text>
        </svg>
      );

    /* CHAPTER 8: EVERETT'S MANY-WORLDS BRANCHING WAVEFUNCTION */
    case 'noether-symmetry':
    case 'quantum-multiverse':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Root Universal Wavefunction |Ψ_0⟩ */}
          <line x1="50" y1="200" x2="130" y2="200" stroke={primaryStroke} strokeWidth="2.5" />
          <circle cx="50" cy="200" r="6" fill={accentMark} />
          <circle cx="130" cy="200" r="5" fill={nodeFill} stroke={primaryStroke} strokeWidth="2" />

          {/* First Decoherence Bifurcation */}
          <path d="M 130 200 Q 170 120, 220 120" stroke={primaryStroke} strokeWidth="2" fill="none" />
          <path d="M 130 200 Q 170 280, 220 280" stroke={primaryStroke} strokeWidth="2" fill="none" />
          <circle cx="220" cy="120" r="4.5" fill={nodeFill} stroke={secondaryStroke} strokeWidth="2" />
          <circle cx="220" cy="280" r="4.5" fill={nodeFill} stroke={secondaryStroke} strokeWidth="2" />

          {/* Second Order Branching into Orthogonal Hilbert Subspaces */}
          <path d="M 220 120 Q 270 70, 330 70" stroke={guideStroke} strokeWidth="1.6" fill="none" />
          <path d="M 220 120 Q 270 150, 330 150" stroke={guideStroke} strokeWidth="1.6" fill="none" />
          <path d="M 220 280 Q 270 230, 330 230" stroke={guideStroke} strokeWidth="1.6" fill="none" />
          <path d="M 220 280 Q 270 310, 330 310" stroke={guideStroke} strokeWidth="1.6" fill="none" />

          {/* Branch Endpoints */}
          <circle cx="330" cy="70" r="4" fill={accentMark} />
          <circle cx="330" cy="150" r="4" fill={accentMark} />
          <circle cx="330" cy="230" r="4" fill={accentMark} />
          <circle cx="330" cy="310" r="4" fill={accentMark} />

          {/* World Labels */}
          <text x="345" y="74" fill={textFill} fontSize="9" fontFamily="serif" fontStyle="italic">|World A₁⟩</text>
          <text x="345" y="154" fill={textFill} fontSize="9" fontFamily="serif" fontStyle="italic">|World A₂⟩</text>
          <text x="345" y="234" fill={textFill} fontSize="9" fontFamily="serif" fontStyle="italic">|World B₁⟩</text>
          <text x="345" y="314" fill={textFill} fontSize="9" fontFamily="serif" fontStyle="italic">|World B₂⟩</text>

          {/* Unitary Wavefunction Formula */}
          <text x="200" y="35" fill={textFill} fontSize="11" fontFamily="serif" fontStyle="italic" textAnchor="middle">|Ψ_univ⟩ = ∑ c_i |Φ_i^sys⟩ ⊗ |E_i^env⟩</text>
          <text x="200" y="375" fill={textMuted} fontSize="8.5" fontFamily="monospace" textAnchor="middle">UNITARY DECOHERENCE: ⟨World_i | World_j⟩ = δ_ij</text>
        </svg>
      );

    /* CHAPTER 9: ANTHROPIC FINE-TUNING PARAMETER SPACE */
    case 'platonic-solids':
    case 'fine-tuning-dial':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* 3D Coordinate Axis System (alpha, Lambda, alpha_s) */}
          <line x1="60" y1="320" x2="350" y2="320" stroke={primaryStroke} strokeWidth="1.8" />
          <line x1="60" y1="320" x2="60" y2="50" stroke={primaryStroke} strokeWidth="1.8" />
          <line x1="60" y1="320" x2="160" y2="240" stroke={primaryStroke} strokeWidth="1.8" />

          {/* Axis Labels */}
          <text x="340" y="340" fill={textFill} fontSize="11" fontFamily="serif" fontStyle="italic">Cosmological Constant Λ</text>
          <text x="30" y="55" fill={textFill} fontSize="11" fontFamily="serif" fontStyle="italic">Fine-Structure α</text>
          <text x="170" y="235" fill={textFill} fontSize="11" fontFamily="serif" fontStyle="italic">Strong Force α_s</text>

          {/* Multiverse Parameter Desert (Uninhabitable Phase Space) */}
          <rect x="70" y="70" width="270" height="230" stroke={gridLine} strokeWidth="1" strokeDasharray="5 5" />
          
          {/* Microscopic Anthropic Goldilocks Island */}
          <ellipse cx="200" cy="180" rx="35" ry="25" fill={isDark ? "rgba(212,175,55,0.25)" : "rgba(139,90,43,0.15)"} stroke={secondaryStroke} strokeWidth="2" />
          <circle cx="200" cy="180" r="4.5" fill={accentMark} />
          
          {/* Arrows pointing to the fine-tuned value */}
          <line x1="270" y1="120" x2="215" y2="170" stroke={accentMark} strokeWidth="1.5" />
          <polygon points="212,173 222,168 218,162" fill={accentMark} />
          <text x="275" y="115" fill={textFill} fontSize="9.5" fontFamily="serif" fontStyle="italic">Our Universe (α ≈ 1/137)</text>

          {/* Formula */}
          <text x="200" y="375" fill={textMuted} fontSize="8.5" fontFamily="monospace" textAnchor="middle">ANTHROPIC PARAMETER APERTURE ΔΛ/M_Pl⁴ ≤ 10⁻¹²⁰</text>
        </svg>
      );

    /* CHAPTER 10: MINKOWSKI SPACETIME LIGHT CONE & CAUSAL STRUCTURE */
    case 'fundamental-constants':
    case 'spacetime-cone':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Time (t) and Space (x) Axes */}
          <line x1="200" y1="30" x2="200" y2="370" stroke={primaryStroke} strokeWidth="1.8" />
          <line x1="30" y1="200" x2="370" y2="200" stroke={primaryStroke} strokeWidth="1.8" />
          <polygon points="200,25 196,35 204,35" fill={textFill} />
          <polygon points="375,200 365,196 365,204" fill={textFill} />

          {/* Future Light Cone (c=1, ±45 degrees) */}
          <polygon points="200,200 320,80 80,80" fill={isDark ? "rgba(255,255,255,0.05)" : "rgba(139,90,43,0.06)"} stroke={secondaryStroke} strokeWidth="2" />
          <ellipse cx="200" cy="80" rx="120" ry="25" stroke={guideStroke} strokeWidth="1.2" />

          {/* Past Light Cone */}
          <polygon points="200,200 320,320 80,320" fill={isDark ? "rgba(255,255,255,0.05)" : "rgba(139,90,43,0.06)"} stroke={secondaryStroke} strokeWidth="2" />
          <ellipse cx="200" cy="320" rx="120" ry="25" stroke={guideStroke} strokeWidth="1.2" />

          {/* Observer Worldline (Timelike Geodesic inside cone) */}
          <path d="M 200 320 Q 185 260, 200 200 Q 215 140, 200 80" stroke={primaryStroke} strokeWidth="2.2" fill="none" />
          
          {/* Present Origin Event (Here and Now) */}
          <circle cx="200" cy="200" r="5" fill={accentMark} />

          {/* Photon Null Geodesic Lines c=1 */}
          <text x="310" y="65" fill={textMuted} fontSize="9" fontFamily="monospace">PHOTON (c=1)</text>
          <text x="200" y="20" fill={textFill} fontSize="11" fontFamily="serif" fontStyle="italic" textAnchor="middle">Time (ct)</text>
          <text x="380" y="215" fill={textFill} fontSize="11" fontFamily="serif" fontStyle="italic">Space (x)</text>
          <text x="200" y="110" fill={textFill} fontSize="10" fontFamily="serif" fontStyle="italic" textAnchor="middle">FUTURE LIGHT CONE</text>
          <text x="200" y="295" fill={textFill} fontSize="10" fontFamily="serif" fontStyle="italic" textAnchor="middle">PAST LIGHT CONE</text>
          <text x="300" y="180" fill={textMuted} fontSize="8.5" fontFamily="monospace">SPACELIKE (ELSEWHERE)</text>
        </svg>
      );

    /* CHAPTER 11: ETERNAL INFLATION & BUBBLE MULTIVERSE TREE */
    case 'bubble-multiverse':
    case 'eternal-inflation-tree':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Expanding False Vacuum Manifold */}
          <path d="M 80 40 C 140 180, 260 180, 320 40 L 370 360 C 260 300, 140 300, 30 360 Z" stroke={guideStroke} strokeWidth="1.4" fill="none" />

          {/* Inflaton Potential Rolling Curve */}
          <path d="M 50 100 Q 150 90, 200 180 T 350 320" stroke={primaryStroke} strokeWidth="2.2" fill="none" />

          {/* Nucleating Bubble Pocket Universes */}
          <circle cx="120" cy="140" r="28" fill={nodeFill} stroke={secondaryStroke} strokeWidth="2" />
          <ellipse cx="120" cy="140" rx="28" ry="10" stroke={guideStroke} strokeWidth="1" strokeDasharray="3 2" />
          <circle cx="120" cy="140" r="3" fill={accentMark} />

          <circle cx="280" cy="120" r="35" fill={nodeFill} stroke={secondaryStroke} strokeWidth="2" />
          <ellipse cx="280" cy="120" rx="35" ry="12" stroke={guideStroke} strokeWidth="1" strokeDasharray="3 2" />
          <circle cx="280" cy="120" r="3.5" fill={accentMark} />

          <circle cx="200" cy="260" r="45" fill={nodeFill} stroke={primaryStroke} strokeWidth="2.2" />
          <ellipse cx="200" cy="260" rx="45" ry="16" stroke={guideStroke} strokeWidth="1.2" strokeDasharray="4 2" />
          <circle cx="200" cy="260" r="4" fill={accentMark} />

          {/* Pocket Universe Labels */}
          <text x="200" y="264" fill={textFill} fontSize="9" fontFamily="serif" fontStyle="italic" textAnchor="middle">Our Bubble (Λ &gt; 0)</text>
          <text x="120" y="143" fill={textMuted} fontSize="7.5" fontFamily="monospace" textAnchor="middle">Pocket α</text>
          <text x="280" y="123" fill={textMuted} fontSize="7.5" fontFamily="monospace" textAnchor="middle">Pocket β</text>
          
          <text x="200" y="380" fill={textMuted} fontSize="8.5" fontFamily="monospace" textAnchor="middle">ETERNAL INFLATIONARY NUCLEATION: Γ ∝ e^{`{-S_E}`}</text>
        </svg>
      );

    /* CHAPTER 12: TEGMARK'S LEVEL IV MATHEMATICAL UNIVERSE */
    case 'fractal-infinity':
    case 'mathematical-universe':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Formal Axiomatic Lattice (Category Theory / Topology Mesh) */}
          <polygon points="200,50 330,130 330,270 200,350 70,270 70,130" stroke={primaryStroke} strokeWidth="2" />
          <polygon points="200,100 285,150 285,250 200,300 115,250 115,150" stroke={guideStroke} strokeWidth="1.4" strokeDasharray="4 2" />

          {/* Internal Isomorphism Mappings */}
          <line x1="200" y1="50" x2="200" y2="350" stroke={secondaryStroke} strokeWidth="1.6" />
          <line x1="70" y1="130" x2="330" y2="270" stroke={secondaryStroke} strokeWidth="1.6" />
          <line x1="70" y1="270" x2="330" y2="130" stroke={secondaryStroke} strokeWidth="1.6" />

          {/* Nodes (Structures) */}
          <circle cx="200" cy="50" r="5" fill={nodeFill} stroke={primaryStroke} strokeWidth="2" />
          <circle cx="330" cy="130" r="5" fill={nodeFill} stroke={primaryStroke} strokeWidth="2" />
          <circle cx="330" cy="270" r="5" fill={nodeFill} stroke={primaryStroke} strokeWidth="2" />
          <circle cx="200" cy="350" r="5" fill={nodeFill} stroke={primaryStroke} strokeWidth="2" />
          <circle cx="70" cy="270" r="5" fill={nodeFill} stroke={primaryStroke} strokeWidth="2" />
          <circle cx="70" cy="130" r="5" fill={nodeFill} stroke={primaryStroke} strokeWidth="2" />
          <circle cx="200" cy="200" r="6" fill={accentMark} />

          {/* Isomorphism Notation */}
          <text x="200" y="190" fill={textFill} fontSize="14" fontFamily="serif" fontStyle="italic" textAnchor="middle">Physical Reality ≅ Math Structure</text>
          <text x="200" y="380" fill={textMuted} fontSize="8.5" fontFamily="monospace" textAnchor="middle">TEGMARK LEVEL IV: ONTOLOGICAL ISOMORPHISM</text>
        </svg>
      );

    /* CHAPTER 13: 4D RELATIVISTIC BLOCK UNIVERSE */
    case 'block-universe':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Isometric 4D Spacetime Block */}
          <polygon points="120,60 320,60 280,180 80,180" stroke={primaryStroke} strokeWidth="1.8" fill={isDark ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.03)"} />
          <polygon points="80,180 280,180 280,340 80,340" stroke={primaryStroke} strokeWidth="1.8" fill={isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.05)"} />
          <polygon points="320,60 320,220 280,340 280,180" stroke={primaryStroke} strokeWidth="1.8" fill={isDark ? "rgba(255,255,255,0.02)" : "rgba(0,0,0,0.02)"} />

          {/* Observer Worldlines Traversing from Past to Future */}
          <path d="M 140 320 Q 180 220, 160 100" stroke={secondaryStroke} strokeWidth="2" fill="none" />
          <path d="M 220 320 Q 200 240, 240 100" stroke={guideStroke} strokeWidth="1.8" strokeDasharray="4 2" fill="none" />

          {/* Tilted Planes of Simultaneity for Moving Observers (Relativity of Simultaneity) */}
          <line x1="60" y1="240" x2="300" y2="200" stroke={accentMark} strokeWidth="2" />
          <text x="310" y="200" fill={accentMark} fontSize="9" fontFamily="serif" fontStyle="italic">Observer A "Now"</text>

          <line x1="60" y1="210" x2="300" y2="250" stroke={primaryStroke} strokeWidth="1.5" strokeDasharray="3 2" />
          <text x="310" y="255" fill={textMuted} fontSize="9" fontFamily="serif" fontStyle="italic">Observer B "Now"</text>

          {/* Past / Future Labels */}
          <text x="180" y="330" fill={textMuted} fontSize="9" fontFamily="monospace">PAST BOUNDARY (t = 0)</text>
          <text x="220" y="80" fill={textMuted} fontSize="9" fontFamily="monospace">FUTURE (t → ∞)</text>
          <text x="200" y="380" fill={textMuted} fontSize="8.5" fontFamily="monospace" textAnchor="middle">ETERNAL 4D BLOCK: RELATIVITY OF SIMULTANEITY</text>
        </svg>
      );

    /* CHAPTER 14: BOLTZMANN ENTROPY & PHASE SPACE MICROSTATE VOLUME */
    case 'entropy-arrow':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Phase Space Partition Grid (Energy Surface Ω) */}
          <rect x="40" y="40" width="320" height="300" stroke={primaryStroke} strokeWidth="2" />
          
          {/* Macrostate Partition Cell Boundaries */}
          <line x1="120" y1="40" x2="120" y2="340" stroke={guideStroke} strokeWidth="1.2" />
          <line x1="220" y1="40" x2="220" y2="340" stroke={guideStroke} strokeWidth="1.2" />
          <line x1="40" y1="140" x2="360" y2="140" stroke={guideStroke} strokeWidth="1.2" />
          <line x1="40" y1="230" x2="360" y2="230" stroke={guideStroke} strokeWidth="1.2" />

          {/* Tiny Low-Entropy Initial Macrostate Cell W_0 (Past Hypothesis) */}
          <rect x="40" y="40" width="80" height="100" fill={isDark ? "rgba(212,175,55,0.3)" : "rgba(139,90,43,0.2)"} stroke={secondaryStroke} strokeWidth="2" />
          <circle cx="70" cy="80" r="4" fill={accentMark} />
          <text x="80" y="70" fill={accentMark} fontSize="9" fontFamily="monospace" fontWeight="bold">W_initial (Low S)</text>

          {/* Phase Space Diffusion Trajectory over Time */}
          <path d="M 70 80 Q 150 100, 180 180 T 290 280" stroke={primaryStroke} strokeWidth="2.2" fill="none" />
          <polygon points="295,283 283,284 288,274" fill={primaryStroke} />

          {/* Vast High-Entropy Thermal Equilibrium Macrostate W_max */}
          <text x="290" y="270" fill={textFill} fontSize="10" fontFamily="serif" fontStyle="italic" textAnchor="middle">W_max (Thermal Chaos)</text>

          {/* Boltzmann Formula */}
          <text x="200" y="370" fill={textFill} fontSize="13" fontFamily="serif" fontStyle="italic" textAnchor="middle">S = k_B · ln W,   dS/dt ≥ 0</text>
        </svg>
      );

    /* CHAPTER 15: COSMIC DEEP TIME LOGARITHMIC ERAS */
    case 'cosmic-twilight':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Logarithmic Cosmic Timeline Bar */}
          <line x1="40" y1="200" x2="360" y2="200" stroke={primaryStroke} strokeWidth="2.5" />
          
          {/* Era Milestone Ticks & Sectors */}
          {[
            { x: 70, label: "10⁶ yr", name: "Primordial" },
            { x: 130, label: "10¹⁴ yr", name: "Stelliferous" },
            { x: 210, label: "10⁴⁰ yr", name: "Degenerate" },
            { x: 290, label: "10¹⁰⁰ yr", name: "Black Hole" },
            { x: 350, label: "∞", name: "Dark Era" }
          ].map((era, i) => (
            <g key={i}>
              <line x1={era.x} y1="185" x2={era.x} y2="215" stroke={secondaryStroke} strokeWidth="2" />
              <circle cx={era.x} cy="200" r="4.5" fill={accentMark} />
              <text x={era.x} y="175" fill={textFill} fontSize="8.5" fontFamily="monospace" textAnchor="middle">{era.label}</text>
              <text x={era.x} y="235" fill={textMuted} fontSize="8.5" fontFamily="serif" fontStyle="italic" textAnchor="middle">{era.name}</text>
            </g>
          ))}

          {/* Decaying Black Hole Hawking Curve */}
          <path d="M 130 130 Q 210 120, 290 80 T 350 200" stroke={guideStroke} strokeWidth="1.5" strokeDasharray="4 2" fill="none" />
          
          {/* Hawking Evaporation Formula */}
          <text x="200" y="60" fill={textFill} fontSize="10.5" fontFamily="serif" fontStyle="italic" textAnchor="middle">τ_Hawking = (5120 π G² M³) / (ℏ c⁴)</text>
          <text x="200" y="375" fill={textMuted} fontSize="8.5" fontFamily="monospace" textAnchor="middle">LOGARITHMIC TIMELINE OF COSMIC EXTINCTION</text>
        </svg>
      );

    /* CHAPTER 16: BLACK HOLE SPHERE & EVENT HORIZON */
    case 'event-horizon':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Singularity Core (r=0) */}
          <circle cx="200" cy="200" r="5" fill={accentMark} />

          {/* Event Horizon (Schwarzschild Radius r_s = 2GM/c^2) */}
          <circle cx="200" cy="200" r="60" stroke={primaryStroke} strokeWidth="2.5" fill={isDark ? "#000000" : "rgba(0,0,0,0.85)"} />
          
          {/* Photon Sphere (r = 1.5 r_s = 90px) */}
          <circle cx="200" cy="200" r="90" stroke={secondaryStroke} strokeWidth="1.8" strokeDasharray="5 3" />

          {/* Innermost Stable Circular Orbit ISCO (r = 3 r_s = 180px) */}
          <circle cx="200" cy="200" r="140" stroke={guideStroke} strokeWidth="1.2" />

          {/* Infalling Light Geodesic Trajectories */}
          <path d="M 40 80 Q 150 140, 200 200" stroke={accentMark} strokeWidth="1.5" />
          <path d="M 360 80 Q 250 140, 200 200" stroke={accentMark} strokeWidth="1.5" />
          <path d="M 50 280 Q 140 230, 200 200" stroke={accentMark} strokeWidth="1.5" />

          {/* Scientific Labels */}
          <text x="200" y="195" fill="#FFFFFF" fontSize="8.5" fontFamily="monospace" textAnchor="middle">SINGULARITY (r=0)</text>
          <text x="200" y="275" fill={textFill} fontSize="9.5" fontFamily="serif" fontStyle="italic" textAnchor="middle">Event Horizon r_s = 2GM/c²</text>
          <text x="200" y="305" fill={textMuted} fontSize="8.5" fontFamily="monospace" textAnchor="middle">PHOTON SPHERE r = 1.5 r_s</text>
          <text x="200" y="375" fill={textMuted} fontSize="8.5" fontFamily="monospace" textAnchor="middle">SCHWARZSCHILD SPACETIME METRIC GEODESICS</text>
        </svg>
      );

    /* CHAPTER 17: THE HOLOGRAPHIC PRINCIPLE & ADS/CFT DUALITY */
    case 'holographic-boundary':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Conformal Boundary Cylinder (2D CFT Boundary) */}
          <ellipse cx="200" cy="80" rx="140" ry="35" stroke={primaryStroke} strokeWidth="2" fill="none" />
          <ellipse cx="200" cy="320" rx="140" ry="35" stroke={primaryStroke} strokeWidth="2" fill="none" />
          <line x1="60" y1="80" x2="60" y2="320" stroke={primaryStroke} strokeWidth="2" />
          <line x1="340" y1="80" x2="340" y2="320" stroke={primaryStroke} strokeWidth="2" />

          {/* 3D Bulk Gravity Interior (AdS Spacetime) */}
          <ellipse cx="200" cy="200" rx="140" ry="35" stroke={guideStroke} strokeWidth="1.2" strokeDasharray="4 3" />
          <path d="M 100 80 Q 200 200, 300 320" stroke={secondaryStroke} strokeWidth="1.8" fill="none" />
          <path d="M 300 80 Q 200 200, 100 320" stroke={secondaryStroke} strokeWidth="1.8" fill="none" />

          {/* Boundary Entanglement Bit Mapping (Ryu-Takayanagi Minimal Surface) */}
          <circle cx="60" cy="200" r="4" fill={accentMark} />
          <circle cx="340" cy="200" r="4" fill={accentMark} />
          <path d="M 60 200 Q 200 240, 340 200" stroke={accentMark} strokeWidth="2" fill="none" />

          {/* Bekenstein-Hawking Boundary Area Law */}
          <text x="200" y="45" fill={textFill} fontSize="11" fontFamily="serif" fontStyle="italic" textAnchor="middle">S_BH = (k_B c³ A) / (4 G ℏ) = A / (4 ℓ_P²)</text>
          <text x="200" y="200" fill={textMuted} fontSize="9" fontFamily="monospace" textAnchor="middle">3D AdS BULK GRAVITY</text>
          <text x="200" y="375" fill={textMuted} fontSize="8.5" fontFamily="monospace" textAnchor="middle">HOLOGRAPHIC ENCODING ON 2D CFT BOUNDARY</text>
        </svg>
      );

    /* CHAPTER 18: STELLAR NUCLEOSYNTHESIS & CNO FUSION CYCLES */
    case 'stellar-nucleosynthesis':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Central Hoyle State Carbon-12 Core */}
          <circle cx="200" cy="200" r="40" fill={nodeFill} stroke={primaryStroke} strokeWidth="2.2" />
          <text x="200" y="205" fill={textFill} fontSize="13" fontFamily="serif" fontStyle="bold" textAnchor="middle">¹²C</text>

          {/* Triple-Alpha Resonance Inflow (3 × ⁴He) */}
          {[0, 120, 240].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const x = 200 + 110 * Math.cos(rad);
            const y = 200 + 110 * Math.sin(rad);
            return (
              <g key={deg}>
                <line x1={x} y1={y} x2={200 + 45 * Math.cos(rad)} y2={200 + 45 * Math.sin(rad)} stroke={secondaryStroke} strokeWidth="2" />
                <circle cx={x} cy={y} r="22" fill={nodeFill} stroke={secondaryStroke} strokeWidth="1.8" />
                <text x={x} y={y + 5} fill={accentMark} fontSize="11" fontFamily="serif" fontStyle="bold" textAnchor="middle">⁴He</text>
              </g>
            );
          })}

          {/* Fusion Energy Yield Reaction */}
          <text x="200" y="45" fill={textFill} fontSize="11" fontFamily="serif" fontStyle="italic" textAnchor="middle">3 × ⁴He → ¹²C* (7.65 MeV) → ¹²C + γ</text>
          <text x="200" y="375" fill={textMuted} fontSize="8.5" fontFamily="monospace" textAnchor="middle">HOYLE RESONANCE & THERMONUCLEAR FUSION</text>
        </svg>
      );

    /* CHAPTER 19: PREBIOTIC HYDROTHERMAL VENT MEMBRANE & PROTON GRADIENT */
    case 'dna-double-helix':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Inorganic Thin Iron-Sulfur Vent Membrane */}
          <line x1="200" y1="40" x2="200" y2="340" stroke={primaryStroke} strokeWidth="3.5" />

          {/* Alkaline Vent Interior (pH 10, low H+) */}
          <text x="110" y="70" fill={textFill} fontSize="10" fontFamily="monospace" fontWeight="bold">ALKALINE FLUID</text>
          <text x="110" y="90" fill={textMuted} fontSize="9" fontFamily="serif">pH ≈ 10 (OH⁻ rich)</text>
          
          {/* Acidic Hadean Ocean (pH 6, high H+) */}
          <text x="290" y="70" fill={textFill} fontSize="10" fontFamily="monospace" fontWeight="bold">ACIDIC OCEAN</text>
          <text x="290" y="90" fill={textMuted} fontSize="9" fontFamily="serif">pH ≈ 6 (H⁺ rich)</text>

          {/* Proton Inflow Vectors Across Natural Micropores */}
          {[130, 170, 210, 250, 290].map((y) => (
            <g key={y}>
              <line x1="260" y1={y} x2="140" y2={y} stroke={accentMark} strokeWidth="2" />
              <polygon points={`135,${y} 145,${y - 4} 145,${y + 4}`} fill={accentMark} />
              <circle cx="270" cy={y} r="6" fill={nodeFill} stroke={accentMark} strokeWidth="1.2" />
              <text x="270" y={y + 3.5} fill={accentMark} fontSize="8" fontFamily="monospace" textAnchor="middle">H⁺</text>
            </g>
          ))}

          {/* Proton-Motive Force Formula */}
          <text x="200" y="370" fill={textFill} fontSize="11" fontFamily="serif" fontStyle="italic" textAnchor="middle">Δp = Δψ - (2.303 RT / F) · ΔpH</text>
        </svg>
      );

    /* CHAPTER 20: INTEGRATED INFORMATION THEORY (IIT) PHI NETWORK */
    case 'synaptic-cosmos':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* 5-Node Recurrent Complex Network (Thalamocortical Loop) */}
          {[
            { id: 'A', x: 200, y: 70 },
            { id: 'B', x: 310, y: 150 },
            { id: 'C', x: 270, y: 280 },
            { id: 'D', x: 130, y: 280 },
            { id: 'E', x: 90, y: 150 }
          ].map((n, i, arr) => (
            <g key={n.id}>
              {arr.map((target) => (
                <line key={target.id} x1={n.x} y1={n.y} x2={target.x} y2={target.y} stroke={guideStroke} strokeWidth="1.4" />
              ))}
              <circle cx={n.x} cy={n.y} r="18" fill={nodeFill} stroke={primaryStroke} strokeWidth="2" />
              <text x={n.x} y={n.y + 4.5} fill={textFill} fontSize="11" fontFamily="serif" fontStyle="bold" textAnchor="middle">{n.id}</text>
            </g>
          ))}

          {/* Central Integrated Information Metric (Phi Φ) */}
          <circle cx="200" cy="185" r="28" fill={isDark ? "rgba(212,175,55,0.25)" : "rgba(139,90,43,0.15)"} stroke={secondaryStroke} strokeWidth="2" />
          <text x="200" y="193" fill={accentMark} fontSize="20" fontFamily="serif" fontStyle="bold" textAnchor="middle">Φ</text>

          {/* IIT Metric Formula */}
          <text x="200" y="350" fill={textFill} fontSize="11" fontFamily="serif" fontStyle="italic" textAnchor="middle">Φ = D_KL( p(x) || ∏ p(x_M_k) ) &gt; 0</text>
          <text x="200" y="375" fill={textMuted} fontSize="8.5" fontFamily="monospace" textAnchor="middle">RECURRENT CAUSAL INTEGRATION</text>
        </svg>
      );

    /* CHAPTER 21: PREDICTIVE BRAIN & BAYESIAN INFERENCE LOOP */
    case 'predictive-brain':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Hierarchical Generative Layers */}
          <rect x="80" y="50" width="240" height="45" fill={nodeFill} stroke={primaryStroke} strokeWidth="2" />
          <text x="200" y="78" fill={textFill} fontSize="10.5" fontFamily="serif" fontStyle="bold" textAnchor="middle">Prior Beliefs / Generative Model μ</text>

          <rect x="80" y="180" width="240" height="45" fill={nodeFill} stroke={secondaryStroke} strokeWidth="2" />
          <text x="200" y="208" fill={accentMark} fontSize="10.5" fontFamily="serif" fontStyle="bold" textAnchor="middle">Prediction Error Node ε = y - g(μ)</text>

          <rect x="80" y="300" width="240" height="45" fill={nodeFill} stroke={primaryStroke} strokeWidth="2" />
          <text x="200" y="328" fill={textFill} fontSize="10.5" fontFamily="serif" fontStyle="bold" textAnchor="middle">Sensory Inputs y (World Signals)</text>

          {/* Top-Down Prediction Vector Downward */}
          <line x1="140" y1="95" x2="140" y2="180" stroke={primaryStroke} strokeWidth="2" />
          <polygon points="140,180 136,170 144,170" fill={primaryStroke} />
          <text x="95" y="140" fill={textMuted} fontSize="8.5" fontFamily="monospace">Top-Down</text>

          {/* Bottom-Up Error Signal Ascending */}
          <line x1="260" y1="300" x2="260" y2="225" stroke={accentMark} strokeWidth="2" />
          <polygon points="260,225 256,235 264,235" fill={accentMark} />
          <text x="270" y="265" fill={accentMark} fontSize="8.5" fontFamily="monospace">Error ε</text>

          <line x1="260" y1="180" x2="260" y2="95" stroke={accentMark} strokeWidth="2" />
          <polygon points="260,95 256,105 264,105" fill={accentMark} />

          {/* Variational Free Energy Formula */}
          <text x="200" y="375" fill={textFill} fontSize="10.5" fontFamily="serif" fontStyle="italic" textAnchor="middle">F = E_q[ ln q(ϑ) - ln p(y, ϑ) ] ≥ -ln p(y)</text>
        </svg>
      );

    /* CHAPTER 22: THE COSMOLOGICAL FIRST CAUSE REGRESS TREE */
    case 'prime-mover':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Necessary Ground of Being (Axiomatic Root) */}
          <circle cx="200" cy="60" r="25" fill={nodeFill} stroke={secondaryStroke} strokeWidth="2.5" />
          <text x="200" y="65" fill={accentMark} fontSize="10" fontFamily="serif" fontStyle="bold" textAnchor="middle">Necessary</text>

          {/* Branching Contingent Causal Tree */}
          <line x1="200" y1="85" x2="120" y2="150" stroke={primaryStroke} strokeWidth="1.8" />
          <line x1="200" y1="85" x2="280" y2="150" stroke={primaryStroke} strokeWidth="1.8" />

          <circle cx="120" cy="150" r="16" fill={nodeFill} stroke={primaryStroke} strokeWidth="1.6" />
          <circle cx="280" cy="150" r="16" fill={nodeFill} stroke={primaryStroke} strokeWidth="1.6" />

          <line x1="120" y1="166" x2="70" y2="240" stroke={guideStroke} strokeWidth="1.4" />
          <line x1="120" y1="166" x2="170" y2="240" stroke={guideStroke} strokeWidth="1.4" />
          <line x1="280" y1="166" x2="230" y2="240" stroke={guideStroke} strokeWidth="1.4" />
          <line x1="280" y1="166" x2="330" y2="240" stroke={guideStroke} strokeWidth="1.4" />

          {[70, 170, 230, 330].map((x) => (
            <circle key={x} cx={x} cy={240} r="12" fill={nodeFill} stroke={primaryStroke} strokeWidth="1.4" />
          ))}

          {/* Infinite Regress Paradox Notation */}
          <text x="200" y="320" fill={textFill} fontSize="11" fontFamily="serif" fontStyle="italic" textAnchor="middle">Principle of Sufficient Reason (PSR)</text>
          <text x="200" y="345" fill={textMuted} fontSize="9" fontFamily="monospace" textAnchor="middle">CONTINGENT HIERARCHY REQUIRES UNCAUSED BASELINE</text>
        </svg>
      );

    /* CHAPTER 23: KRIPKE POSSIBLE-WORLDS ACCESSIBILITY LATTICE */
    case 'modal-logic-mesh':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Actual World w_0 */}
          <circle cx="200" cy="180" r="32" fill={nodeFill} stroke={secondaryStroke} strokeWidth="2.5" />
          <text x="200" y="185" fill={accentMark} fontSize="13" fontFamily="serif" fontStyle="bold" textAnchor="middle">w₀ (Actual)</text>

          {/* Accessible Possible Worlds w1, w2, w3, w4 */}
          {[
            { id: 'w₁', x: 90, y: 90 },
            { id: 'w₂', x: 310, y: 90 },
            { id: 'w₃', x: 310, y: 280 },
            { id: 'w₄', x: 90, y: 280 }
          ].map((w) => (
            <g key={w.id}>
              <line x1="200" y1="180" x2={w.x} y2={w.y} stroke={guideStroke} strokeWidth="1.6" strokeDasharray="4 2" />
              <circle cx={w.x} cy={w.y} r="22" fill={nodeFill} stroke={primaryStroke} strokeWidth="1.8" />
              <text x={w.x} y={w.y + 5} fill={textFill} fontSize="11" fontFamily="serif" fontStyle="bold" textAnchor="middle">{w.id}</text>
            </g>
          ))}

          {/* Modal Necessity Operator Formula */}
          <text x="200" y="40" fill={textFill} fontSize="12" fontFamily="serif" fontStyle="italic" textAnchor="middle">w ⊨ □P ⟺ ∀v (w R v ⟹ v ⊨ P)</text>
          <text x="200" y="370" fill={textMuted} fontSize="8.5" fontFamily="monospace" textAnchor="middle">KRIPKE FRAME ⟨W, R⟩ &amp; MODAL ACCESSIBILITY</text>
        </svg>
      );

    /* CHAPTER 24: SIMULATION HYPOTHESIS & COMPUTATIONAL LATTICE */
    case 'simulation-matrix':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Discretized Spacetime Coordinate Grid */}
          {[60, 110, 160, 210, 260, 310].map((coord) => (
            <g key={coord}>
              <line x1={coord} y1="60" x2={coord} y2="320" stroke={gridLine} strokeWidth="1" />
              <line x1="60" y1={coord} x2="320" y2={coord} stroke={gridLine} strokeWidth="1" />
            </g>
          ))}

          {/* Discrete Bit Nodes at Planck Scale Vertices */}
          {[110, 160, 210, 260].map((x) =>
            [110, 160, 210, 260].map((y) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r="3" fill={accentMark} />
            ))
          )}

          {/* Bostrom Trilemma Probability Formula */}
          <text x="200" y="45" fill={textFill} fontSize="11" fontFamily="serif" fontStyle="italic" textAnchor="middle">I ≤ (2π R E) / (ℏ c ln 2)  [Bekenstein Bit Limit]</text>
          <text x="200" y="360" fill={textMuted} fontSize="9" fontFamily="monospace" textAnchor="middle">BOSTROM TRILEMMA: f_sim ≈ 1</text>
        </svg>
      );

    /* CHAPTER 25: TEN ANSWERS SCALE & ASSESSMENT MATRIX */
    case 'ten-answers-scale':
    case 'fermi-paradox-dish':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Balance Scale Center Pillar & Fulcrum */}
          <line x1="200" y1="90" x2="200" y2="330" stroke={primaryStroke} strokeWidth="3" />
          <polygon points="175,340 225,340 200,310" fill={accentMark} stroke={secondaryStroke} strokeWidth="1.5" />
          <circle cx="200" cy="90" r="7" fill={accentMark} />

          {/* Balance Beam */}
          <line x1="80" y1="120" x2="320" y2="120" stroke={secondaryStroke} strokeWidth="2.5" />
          
          {/* Left Pan (Empirical Physics / Brute Fact / Vacuum) */}
          <line x1="80" y1="120" x2="50" y2="200" stroke={guideStroke} strokeWidth="1.2" />
          <line x1="80" y1="120" x2="110" y2="200" stroke={guideStroke} strokeWidth="1.2" />
          <path d="M 40 200 Q 80 230 120 200 Z" fill={isDark ? "rgba(212,175,55,0.15)" : "rgba(139,90,43,0.1)"} stroke={primaryStroke} strokeWidth="1.8" />
          <text x="80" y="225" fill={textFill} fontSize="9" fontFamily="serif" fontStyle="italic" textAnchor="middle">Physical Primitives</text>

          {/* Right Pan (Ontological Necessity / Math / Teleology) */}
          <line x1="320" y1="120" x2="290" y2="200" stroke={guideStroke} strokeWidth="1.2" />
          <line x1="320" y1="120" x2="350" y2="200" stroke={guideStroke} strokeWidth="1.2" />
          <path d="M 280 200 Q 320 230 360 200 Z" fill={isDark ? "rgba(212,175,55,0.15)" : "rgba(139,90,43,0.1)"} stroke={primaryStroke} strokeWidth="1.8" />
          <text x="320" y="225" fill={textFill} fontSize="9" fontFamily="serif" fontStyle="italic" textAnchor="middle">Axiomatic Necessity</text>

          {/* Calibration Metric Rings */}
          <circle cx="200" cy="90" r="35" stroke={guideStroke} strokeWidth="1" strokeDasharray="3 3" />
          <text x="200" y="45" fill={textFill} fontSize="11" fontFamily="serif" fontStyle="italic" textAnchor="middle">∑ H_i = (Assumptions, Explanatory Power, Testability)</text>
          <text x="200" y="375" fill={textMuted} fontSize="8.5" fontFamily="monospace" textAnchor="middle">ONTOLOGICAL HYPOTHESIS ASSESSMENT MATRIX</text>
        </svg>
      );

    /* CHAPTER 26: GÖDELIAN INCOMPLETENESS & EPISTEMIC HORIZON */
    case 'epistemic-horizon':
    case 'pantheism-web':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Concentric Epistemic Horizons */}
          <circle cx="200" cy="190" r="140" stroke={guideStroke} strokeWidth="1.2" strokeDasharray="6 3" />
          <circle cx="200" cy="190" r="100" stroke={primaryStroke} strokeWidth="2" />
          <circle cx="200" cy="190" r="60" stroke={secondaryStroke} strokeWidth="1.8" />
          
          {/* Gödel Sentence Knot / Unprovable Truth */}
          <circle cx="200" cy="190" r="14" fill={nodeFill} stroke={accentMark} strokeWidth="2.2" />
          <text x="200" y="194" fill={accentMark} fontSize="11" fontFamily="serif" fontStyle="bold" textAnchor="middle">G</text>

          {/* Escape Vectors */}
          {[30, 90, 150, 210, 270, 330].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const x1 = 200 + 60 * Math.cos(rad);
            const y1 = 190 + 60 * Math.sin(rad);
            const x2 = 200 + 135 * Math.cos(rad);
            const y2 = 190 + 135 * Math.sin(rad);
            return <line key={deg} x1={x1} y1={y1} x2={x2} y2={y2} stroke={guideStroke} strokeWidth="1.2" strokeDasharray="4 2" />;
          })}

          <text x="200" y="42" fill={textFill} fontSize="11" fontFamily="serif" fontStyle="italic" textAnchor="middle">G ⟺ ¬Prov(⌜G⌝) ⟹ T ⊬ Con(T)</text>
          <text x="200" y="115" fill={textMuted} fontSize="8" fontFamily="monospace" textAnchor="middle">FORMAL AXIOMATIC VOCABULARY</text>
          <text x="200" y="375" fill={textMuted} fontSize="8.5" fontFamily="monospace" textAnchor="middle">GÖDELIAN LIMIT &amp; EPISTEMIC CLOSURE BOUNDARY</text>
        </svg>
      );

    /* CHAPTER 27: CATEGORY ERROR & LINGUISTIC OUROBOROS */
    case 'linguistic-ouroboros':
    case 'anthropic-lens':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Dual Entwined Linguistic & Physical Manifolds */}
          <ellipse cx="200" cy="190" rx="140" ry="70" stroke={primaryStroke} strokeWidth="2" />
          <ellipse cx="200" cy="190" rx="70" ry="140" stroke={secondaryStroke} strokeWidth="1.8" strokeDasharray="5 3" />
          
          {/* Interaction Nodes */}
          <circle cx="200" cy="190" r="16" fill={nodeFill} stroke={accentMark} strokeWidth="2" />
          <text x="200" y="194" fill={accentMark} fontSize="9" fontFamily="serif" fontStyle="bold" textAnchor="middle">Why?</text>

          {/* Semantic Category Labels */}
          <text x="345" y="195" fill={textFill} fontSize="9" fontFamily="serif" fontStyle="italic">Physical Domain (How)</text>
          <text x="55" y="195" fill={textFill} fontSize="9" fontFamily="serif" fontStyle="italic">Grammar Domain (Why)</text>
          
          <circle cx="200" cy="50" r="4" fill={accentMark} />
          <circle cx="200" cy="330" r="4" fill={accentMark} />
          <circle cx="60" cy="190" r="4" fill={primaryStroke} />
          <circle cx="340" cy="190" r="4" fill={primaryStroke} />

          <text x="200" y="38" fill={textFill} fontSize="11" fontFamily="serif" fontStyle="italic" textAnchor="middle">Why(Universe) ∉ Domain(Language_empirical)</text>
          <text x="200" y="375" fill={textMuted} fontSize="8.5" fontFamily="monospace" textAnchor="middle">CATEGORY ERROR OF BEDROCK CAUSALITY</text>
        </svg>
      );

    /* CHAPTER 28: THE OPEN COSMIC FRONTIER */
    case 'cosmic-frontier':
    case 'cosmic-synthesis':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Master 5-Pillar Ontological Pentagon & Expanding Frontier */}
          {[
            { label: 'Matter', x: 200, y: 60 },
            { label: 'Geometry', x: 330, y: 150 },
            { label: 'Information', x: 280, y: 300 },
            { label: 'Consciousness', x: 120, y: 300 },
            { label: 'Logic', x: 70, y: 150 }
          ].map((n, i, arr) => (
            <g key={n.label}>
              {arr.map((target) => (
                <line key={target.label} x1={n.x} y1={n.y} x2={target.x} y2={target.y} stroke={guideStroke} strokeWidth="1.2" />
              ))}
              <circle cx={n.x} cy={n.y} r="20" fill={nodeFill} stroke={primaryStroke} strokeWidth="2" />
              <text x={n.x} y={n.y + 4} fill={textFill} fontSize="8.5" fontFamily="serif" fontStyle="bold" textAnchor="middle">{n.label}</text>
            </g>
          ))}

          {/* Central Ground of Existence Bindu */}
          <circle cx="200" cy="190" r="10" fill={accentMark} />
          <text x="200" y="225" fill={accentMark} fontSize="12" fontFamily="serif" fontStyle="bold" textAnchor="middle">Being</text>

          {/* Outer Unbounded Frontier Horizon */}
          <circle cx="200" cy="190" r="175" stroke={guideStroke} strokeWidth="1.2" strokeDasharray="4 4" />

          {/* Synthesis Master Formula */}
          <text x="200" y="380" fill={textMuted} fontSize="8.5" fontFamily="monospace" textAnchor="middle">THE OPEN FRONTIER OF COSMIC INQUIRY</text>
        </svg>
      );

    /* CHAPTER 5: THE SHAPE OF THE FIDGET (VACUUM TORUS) */
    case 'vacuum-torus':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Toroidal Vacuum Field & Energy Density Mesh */}
          <ellipse cx="200" cy="200" rx="150" ry="75" stroke={primaryStroke} strokeWidth="2" />
          <ellipse cx="200" cy="200" rx="60" ry="30" stroke={primaryStroke} strokeWidth="1.8" />
          
          {/* Poloidal and Toroidal Flux Field Lines */}
          <path d="M 50 200 C 50 130, 140 130, 140 200 C 140 270, 50 270, 50 200" stroke={secondaryStroke} strokeWidth="1.4" strokeDasharray="3 2" />
          <path d="M 260 200 C 260 130, 350 130, 350 200 C 350 270, 260 270, 260 200" stroke={secondaryStroke} strokeWidth="1.4" strokeDasharray="3 2" />
          <ellipse cx="200" cy="180" rx="120" ry="50" stroke={guideStroke} strokeWidth="1" strokeDasharray="4 3" />
          <ellipse cx="200" cy="220" rx="120" ry="50" stroke={guideStroke} strokeWidth="1" strokeDasharray="4 3" />

          {/* Virtual Particle Pair Spontaneous Creation & Annihilation */}
          <circle cx="100" cy="170" r="4" fill={accentMark} />
          <circle cx="120" cy="160" r="4" fill={nodeFill} stroke={primaryStroke} strokeWidth="1.5" />
          <path d="M 100 170 Q 110 145, 120 160" stroke={accentMark} strokeWidth="1.2" strokeDasharray="2 2" />
          
          <circle cx="300" cy="230" r="4" fill={accentMark} />
          <circle cx="280" cy="240" r="4" fill={nodeFill} stroke={primaryStroke} strokeWidth="1.5" />
          <path d="M 300 230 Q 290 255, 280 240" stroke={accentMark} strokeWidth="1.2" strokeDasharray="2 2" />

          {/* Core Zero-Point Energy Hole Marker */}
          <circle cx="200" cy="200" r="8" fill={nodeFill} stroke={secondaryStroke} strokeWidth="1.5" />
          <line x1="200" y1="120" x2="200" y2="280" stroke={guideStroke} strokeWidth="1" strokeDasharray="2 2" />

          {/* Annotations */}
          <text x="200" y="45" fill={textMuted} fontSize="9" fontFamily="monospace" textAnchor="middle" letterSpacing="0.1em">QUANTUM VACUUM GROUND STATE: TOROIDAL TOPOLOGY</text>
          <text x="200" y="370" fill={textFill} fontSize="10" fontFamily="serif" fontStyle="italic" textAnchor="middle">⟨0| T_μν |0⟩ ≠ 0  •  Maximal Torus T ⊂ G</text>
        </svg>
      );

    /* CHAPTER 15: DOUGHNUT-SHAPED MULTIVERSE */
    case 'toroidal-multiverse':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* 3-Torus Compactification Fundamental Domain */}
          <rect x="90" y="90" width="220" height="220" stroke={primaryStroke} strokeWidth="2" strokeDasharray="6 3" />
          <line x1="90" y1="90" x2="150" y2="40" stroke={guideStroke} strokeWidth="1.2" />
          <line x1="310" y1="90" x2="370" y2="40" stroke={guideStroke} strokeWidth="1.2" />
          <line x1="310" y1="310" x2="370" y2="260" stroke={guideStroke} strokeWidth="1.2" />
          <polygon points="150,40 370,40 370,260 310,310 90,310 90,90" stroke={guideStroke} strokeWidth="1" fill="none" />
          <line x1="150" y1="40" x2="370" y2="40" stroke={primaryStroke} strokeWidth="1.5" />
          <line x1="370" y1="40" x2="370" y2="260" stroke={primaryStroke} strokeWidth="1.5" />

          {/* Periodic Boundary Translation Identifications (Opposite Faces Glued) */}
          <path d="M 200 90 L 200 70 M 195 75 L 200 70 L 205 75" stroke={accentMark} strokeWidth="1.8" />
          <path d="M 200 310 L 200 330 M 195 325 L 200 330 L 205 325" stroke={accentMark} strokeWidth="1.8" />
          <path d="M 90 200 L 70 200 M 75 195 L 70 200 L 75 205" stroke={secondaryStroke} strokeWidth="1.8" />
          <path d="M 310 200 L 330 200 M 325 195 L 330 200 L 325 205" stroke={secondaryStroke} strokeWidth="1.8" />

          {/* Re-entering Cosmic Geodesic Ray */}
          <path d="M 120 280 L 280 120 M 280 120 L 310 90 M 90 310 L 120 280" stroke={primaryStroke} strokeWidth="1.5" />
          <circle cx="200" cy="200" r="5" fill={accentMark} />

          {/* Labels */}
          <text x="200" y="35" fill={textMuted} fontSize="9" fontFamily="monospace" textAnchor="middle" letterSpacing="0.1em">T³ COMPACT COSMIC TOPOLOGY (S¹ × S¹ × S¹)</text>
          <text x="200" y="365" fill={textFill} fontSize="9.5" fontFamily="serif" fontStyle="italic" textAnchor="middle">Boundary Identification: (x,y,z) ∼ (x+L, y+L, z+L)</text>
        </svg>
      );

    /* CHAPTER 20: KERR BLACK HOLE & ERGOTORUS */
    case 'kerr-ring-singularity':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Axis of Rotation */}
          <line x1="200" y1="30" x2="200" y2="370" stroke={guideStroke} strokeWidth="1.2" strokeDasharray="4 3" />
          
          {/* Oblate Ergosurface (Outer Boundary of Ergosphere) */}
          <ellipse cx="200" cy="200" rx="160" ry="110" stroke={secondaryStroke} strokeWidth="1.8" />
          
          {/* Outer Event Horizon (Spherical) */}
          <circle cx="200" cy="200" r="95" stroke={primaryStroke} strokeWidth="2" strokeDasharray="5 3" />
          
          {/* Inner (Cauchy) Horizon */}
          <circle cx="200" cy="200" r="50" stroke={guideStroke} strokeWidth="1.2" />

          {/* Ring Singularity (r=0, θ=π/2) */}
          <ellipse cx="200" cy="200" rx="32" ry="7" stroke={accentMark} strokeWidth="2.5" fill="none" />
          <circle cx="168" cy="200" r="3.5" fill={accentMark} />
          <circle cx="232" cy="200" r="3.5" fill={accentMark} />

          {/* Frame Dragging Lense-Thirring Vortex Swirl */}
          <path d="M 80 180 C 100 130, 200 130, 220 170" stroke={guideStroke} strokeWidth="1.2" strokeDasharray="3 2" />
          <path d="M 320 220 C 300 270, 200 270, 180 230" stroke={guideStroke} strokeWidth="1.2" strokeDasharray="3 2" />

          {/* Labels */}
          <text x="200" y="45" fill={textMuted} fontSize="9" fontFamily="monospace" textAnchor="middle" letterSpacing="0.1em">KERR METRIC: ERGOTORUS & RING SINGULARITY</text>
          <text x="315" y="115" fill={accentMark} fontSize="8.5" fontFamily="monospace">ERGOSPHERE (Penrose Process)</text>
          <text x="200" y="360" fill={textFill} fontSize="9.5" fontFamily="serif" fontStyle="italic" textAnchor="middle">Ring Radius a = J/Mc  •  Passable Timelike Ring</text>
        </svg>
      );

    /* CHAPTER 24: BIOLOGICAL VORTEX & ROTARY MOTORS */
    case 'biological-vortex':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* ATP Synthase Rotor Core & Toroidal Stator Ring */}
          <circle cx="200" cy="200" r="120" stroke={guideStroke} strokeWidth="1.5" strokeDasharray="4 3" />
          <circle cx="200" cy="200" r="70" stroke={primaryStroke} strokeWidth="2" />
          <circle cx="200" cy="200" r="25" fill={nodeFill} stroke={secondaryStroke} strokeWidth="2" />

          {/* 12-Subunit c-Ring Rotor Markers */}
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const x = 200 + 70 * Math.cos(rad);
            const y = 200 + 70 * Math.sin(rad);
            return <circle key={deg} cx={x} cy={y} r="4.5" fill={accentMark} />;
          })}

          {/* Cardiac Toroidal Vortex Streamlines */}
          <path d="M 80 200 C 80 120, 160 140, 175 190" stroke={primaryStroke} strokeWidth="1.5" />
          <path d="M 320 200 C 320 120, 240 140, 225 190" stroke={primaryStroke} strokeWidth="1.5" />
          <path d="M 80 200 C 80 280, 160 260, 175 210" stroke={secondaryStroke} strokeWidth="1.5" />
          <path d="M 320 200 C 320 280, 240 260, 225 210" stroke={secondaryStroke} strokeWidth="1.5" />

          {/* Proton Translocation Vector Inflow */}
          <line x1="200" y1="40" x2="200" y2="100" stroke={accentMark} strokeWidth="2" />
          <path d="M 195 90 L 200 100 L 205 90" fill={accentMark} />
          <text x="220" y="70" fill={accentMark} fontSize="9" fontFamily="monospace">H⁺ FLUX (Δμ_H⁺)</text>

          {/* Labels */}
          <text x="200" y="30" fill={textMuted} fontSize="9" fontFamily="monospace" textAnchor="middle" letterSpacing="0.1em">TOROIDAL DYNAMICS OF METABOLISM</text>
          <text x="200" y="365" fill={textFill} fontSize="9.5" fontFamily="serif" fontStyle="italic" textAnchor="middle">ATP Synthase F₀ Rotor & Left-Ventricular Vortex Flow</text>
        </svg>
      );

    /* CHAPTER 26: NEURAL TORUS (GRID CELLS) */
    case 'grid-cell-torus':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Continuous Attractor Toroidal Manifold */}
          <ellipse cx="200" cy="190" rx="140" ry="75" stroke={primaryStroke} strokeWidth="2" />
          <ellipse cx="200" cy="190" rx="55" ry="30" stroke={primaryStroke} strokeWidth="1.6" />

          {/* Neural Activity Bump Geodesic Trajectory */}
          <path d="M 60 190 C 60 130, 150 140, 165 190 C 175 230, 110 240, 75 210" stroke={accentMark} strokeWidth="2" />
          <circle cx="165" cy="190" r="6" fill={accentMark} />
          
          {/* Hexagonal Grid Phase Coordinate Overlay */}
          <ellipse cx="200" cy="170" rx="110" ry="45" stroke={guideStroke} strokeWidth="1" strokeDasharray="3 2" />
          <ellipse cx="200" cy="210" rx="110" ry="45" stroke={guideStroke} strokeWidth="1" strokeDasharray="3 2" />
          
          {/* Entorhinal Cortex Grid Cell Phase Angle Indicators */}
          <line x1="200" y1="190" x2="280" y2="150" stroke={secondaryStroke} strokeWidth="1.4" />
          <line x1="200" y1="190" x2="280" y2="230" stroke={secondaryStroke} strokeWidth="1.4" />
          <text x="290" y="150" fill={secondaryStroke} fontSize="9" fontFamily="serif" fontStyle="italic">θ₁ (Phase X)</text>
          <text x="290" y="235" fill={secondaryStroke} fontSize="9" fontFamily="serif" fontStyle="italic">θ₂ (Phase Y)</text>

          {/* Labels */}
          <text x="200" y="45" fill={textMuted} fontSize="9" fontFamily="monospace" textAnchor="middle" letterSpacing="0.1em">ENTORHINAL GRID CELL MANIFOLD: T² EMBEDDING</text>
          <text x="200" y="365" fill={textFill} fontSize="9.5" fontFamily="serif" fontStyle="italic" textAnchor="middle">Continuous Attractor Network Topology: ℝ² → T² = S¹ × S¹</text>
        </svg>
      );

    /* CHAPTER 30: OUROBOROS OF REASON (TOROIDAL METAPHYSICS) */
    case 'toroidal-ouroboros':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Braided Metaphysical Torus (Bootstrap Logic / Self-Substantiation) */}
          <circle cx="200" cy="200" r="130" stroke={primaryStroke} strokeWidth="2.2" />
          <circle cx="200" cy="200" r="80" stroke={primaryStroke} strokeWidth="1.8" />
          
          {/* Interlocking Causal Strands */}
          <path d="M 120 200 C 120 140, 200 140, 200 200 C 200 260, 280 260, 280 200" stroke={secondaryStroke} strokeWidth="2" strokeDasharray="5 3" />
          <path d="M 280 200 C 280 140, 200 140, 200 200 C 200 260, 120 260, 120 200" stroke={accentMark} strokeWidth="2" />

          {/* Ontological Anchor Points */}
          <circle cx="200" cy="70" r="6" fill={nodeFill} stroke={primaryStroke} strokeWidth="2" />
          <text x="200" y="55" fill={textFill} fontSize="9" fontFamily="serif" fontStyle="bold" textAnchor="middle">GROUND (Axiom)</text>

          <circle cx="200" cy="330" r="6" fill={nodeFill} stroke={primaryStroke} strokeWidth="2" />
          <text x="200" y="355" fill={textFill} fontSize="9" fontFamily="serif" fontStyle="bold" textAnchor="middle">CONSEQUENCE (Being)</text>

          <circle cx="70" cy="200" r="5" fill={accentMark} />
          <circle cx="330" cy="200" r="5" fill={accentMark} />

          {/* Central Hole (The Void of Necessary Existence) */}
          <circle cx="200" cy="200" r="14" fill={nodeFill} stroke={guideStroke} strokeWidth="1" />
          <text x="200" y="204" fill={textMuted} fontSize="8" fontFamily="monospace" textAnchor="middle">∅</text>

          {/* Labels */}
          <text x="200" y="25" fill={textMuted} fontSize="9" fontFamily="monospace" textAnchor="middle" letterSpacing="0.1em">SELF-SUBSISTENT CAUSAL BOOTSTRAP</text>
          <text x="200" y="380" fill={textMuted} fontSize="8.5" fontFamily="monospace" textAnchor="middle">NON-REGRESSIVE CLOSED CAUSAL GEOMETRY</text>
        </svg>
      );

    /* CHAPTER 32: TOPOLOGICAL GENESIS */
    case 'topological-genesis':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Phase 0 (Null Void) transforming into Toroidal Genus-1 Manifold */}
          <circle cx="90" cy="200" r="40" stroke={guideStroke} strokeWidth="1.2" strokeDasharray="3 3" />
          <text x="90" y="204" fill={textMuted} fontSize="11" fontFamily="monospace" textAnchor="middle">∅ (Genus 0)</text>

          {/* Topological Transition Arrow */}
          <path d="M 145 200 L 175 200 M 168 194 L 176 200 L 168 206" stroke={accentMark} strokeWidth="1.8" />
          <text x="160" y="185" fill={accentMark} fontSize="8" fontFamily="monospace">χ = 0</text>

          {/* Genus 1 Torus (Non-Contractible Hole = Stable Topological Excitations) */}
          <ellipse cx="275" cy="200" rx="95" ry="55" stroke={primaryStroke} strokeWidth="2" />
          <ellipse cx="275" cy="200" rx="35" ry="18" stroke={primaryStroke} strokeWidth="1.6" />

          {/* Fundamental Group Generators α and β (π₁(T) = ℤ × ℤ) */}
          <path d="M 240 200 C 240 160, 310 160, 310 200" stroke={secondaryStroke} strokeWidth="1.6" strokeDasharray="3 2" />
          <ellipse cx="225" cy="200" rx="15" ry="35" stroke={accentMark} strokeWidth="1.6" strokeDasharray="3 2" />
          <text x="275" y="150" fill={secondaryStroke} fontSize="9" fontFamily="serif" fontStyle="italic" textAnchor="middle">Loop α (Toroidal)</text>
          <text x="195" y="235" fill={accentMark} fontSize="9" fontFamily="serif" fontStyle="italic">Loop β (Poloidal)</text>

          {/* Labels */}
          <text x="200" y="45" fill={textMuted} fontSize="9" fontFamily="monospace" textAnchor="middle" letterSpacing="0.1em">TOPOLOGICAL GENESIS: EMERGENCE VIA HOLE</text>
          <text x="200" y="365" fill={textFill} fontSize="9.5" fontFamily="serif" fontStyle="italic" textAnchor="middle">π₁(T²) = ℤ ⊕ ℤ  •  Euler Characteristic χ(T²) = 0</text>
        </svg>
      );

    /* CHAPTER 36: UNIVERSAL TORUS GEOMETRY */
    case 'universal-torus-geometry':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Universal Nested Toroidal Shells */}
          <ellipse cx="200" cy="200" rx="160" ry="85" stroke={primaryStroke} strokeWidth="2" />
          <ellipse cx="200" cy="200" rx="120" ry="60" stroke={secondaryStroke} strokeWidth="1.5" strokeDasharray="4 2" />
          <ellipse cx="200" cy="200" rx="70" ry="35" stroke={primaryStroke} strokeWidth="1.8" />
          <ellipse cx="200" cy="200" rx="30" ry="14" stroke={guideStroke} strokeWidth="1.2" strokeDasharray="2 2" />

          {/* Recirculating Poloidal Magnetic Dipole Flow Vectors */}
          <path d="M 200 60 C 90 60, 60 140, 130 200 C 160 225, 200 225, 200 200" stroke={accentMark} strokeWidth="1.4" />
          <path d="M 200 60 C 310 60, 340 140, 270 200 C 240 225, 200 225, 200 200" stroke={accentMark} strokeWidth="1.4" />
          <path d="M 200 340 C 90 340, 60 260, 130 200 C 160 175, 200 175, 200 200" stroke={guideStroke} strokeWidth="1.2" />
          <path d="M 200 340 C 310 340, 340 260, 270 200 C 240 175, 200 175, 200 200" stroke={guideStroke} strokeWidth="1.2" />

          {/* Central Polar Dynamo Axis */}
          <line x1="200" y1="20" x2="200" y2="380" stroke={primaryStroke} strokeWidth="1.5" strokeDasharray="4 4" />
          <circle cx="200" cy="200" r="5" fill={accentMark} />

          {/* Scale Anchors */}
          <text x="45" y="100" fill={textMuted} fontSize="8" fontFamily="monospace">PLANCK SCALE</text>
          <text x="300" y="100" fill={textMuted} fontSize="8" fontFamily="monospace">TOKAMAK / ATOM</text>
          <text x="45" y="310" fill={textMuted} fontSize="8" fontFamily="monospace">PLANETARY DYNAMO</text>
          <text x="300" y="310" fill={textMuted} fontSize="8" fontFamily="monospace">GALACTIC HALO</text>

          {/* Labels */}
          <text x="200" y="40" fill={textMuted} fontSize="9" fontFamily="monospace" textAnchor="middle" letterSpacing="0.1em">THE SCALE-INVARIANT RECIRCULATION ARCHETYPE</text>
          <text x="200" y="370" fill={textFill} fontSize="9.5" fontFamily="serif" fontStyle="italic" textAnchor="middle">Helmholtz Vortex Equation: ∂ω/∂t + (u·∇)ω = (ω·∇)u + ν∇²ω</text>
        </svg>
      );

    /* CHAPTER 37: COSMIC TORUS WEB */
    case 'cosmic-torus-web':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Macroscopic Toroidal Grid Coordinate Shells */}
          <circle cx="200" cy="200" r="160" stroke={gridLine} strokeWidth="1" />
          <circle cx="200" cy="200" r="110" stroke={gridLine} strokeWidth="1" />
          <circle cx="200" cy="200" r="60" stroke={gridLine} strokeWidth="1" />

          {/* Cosmic Web Filaments with Toroidal Circulation */}
          <path d="M 60 140 Q 130 190, 200 140 T 340 140" stroke={primaryStroke} strokeWidth="1.6" />
          <path d="M 60 260 Q 130 210, 200 260 T 340 260" stroke={primaryStroke} strokeWidth="1.6" />
          <path d="M 140 60 Q 190 130, 140 200 T 140 340" stroke={secondaryStroke} strokeWidth="1.4" />
          <path d="M 260 60 Q 210 130, 260 200 T 260 340" stroke={secondaryStroke} strokeWidth="1.4" />

          {/* Galaxy Cluster Nodes at Filament Intersections */}
          {[
            { x: 140, y: 140 }, { x: 260, y: 140 },
            { x: 140, y: 260 }, { x: 260, y: 260 },
            { x: 200, y: 200 }, { x: 90, y: 200 },
            { x: 310, y: 200 }, { x: 200, y: 90 }, { x: 200, y: 310 }
          ].map((pt, idx) => (
            <circle key={idx} cx={pt.x} cy={pt.y} r={pt.x === 200 && pt.y === 200 ? 5 : 3.5} fill={pt.x === 200 && pt.y === 200 ? accentMark : nodeFill} stroke={primaryStroke} strokeWidth="1.4" />
          ))}

          {/* Labels */}
          <text x="200" y="35" fill={textMuted} fontSize="9" fontFamily="monospace" textAnchor="middle" letterSpacing="0.1em">LARGE-SCALE STRUCTURE: TOROIDAL FILAMENT TOPOLOGY</text>
          <text x="200" y="370" fill={textFill} fontSize="9.5" fontFamily="serif" fontStyle="italic" textAnchor="middle">Cosmic Genus Statistic: G(ν) = -1/(8π²) (1-ν²) e^{-ν²/2}</text>
        </svg>
      );

    /* CHAPTER 38: THE SELF-OBSERVING DOUGHNUT */
    case 'self-observing-torus':
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Clifford Torus 4D Projection / Hopf Fibration Loop */}
          <circle cx="200" cy="200" r="145" stroke={primaryStroke} strokeWidth="2.2" />
          <ellipse cx="200" cy="200" rx="145" ry="55" stroke={guideStroke} strokeWidth="1.2" strokeDasharray="4 2" />
          <ellipse cx="200" cy="200" rx="55" ry="145" stroke={guideStroke} strokeWidth="1.2" strokeDasharray="4 2" />

          {/* Self-Observing Eye Embedded at the Horizon of the Torus */}
          <ellipse cx="200" cy="200" rx="65" ry="32" stroke={secondaryStroke} strokeWidth="1.8" />
          <circle cx="200" cy="200" r="14" fill={nodeFill} stroke={primaryStroke} strokeWidth="2" />
          <circle cx="200" cy="200" r="6" fill={accentMark} />

          {/* Closed Conscious Feedback Loop Streamlines */}
          <path d="M 100 200 C 100 110, 180 110, 200 186" stroke={accentMark} strokeWidth="1.6" />
          <path d="M 300 200 C 300 290, 220 290, 200 214" stroke={secondaryStroke} strokeWidth="1.6" />
          <line x1="200" y1="55" x2="200" y2="345" stroke={guideStroke} strokeWidth="1" strokeDasharray="3 3" />

          {/* Annotations */}
          <text x="200" y="35" fill={textMuted} fontSize="9" fontFamily="monospace" textAnchor="middle" letterSpacing="0.1em">THE SELF-OBSERVING TORUS: THE CLOSURE OF BEING</text>
          <text x="200" y="375" fill={textFill} fontSize="10" fontFamily="serif" fontStyle="italic" textAnchor="middle">Subject ≡ Object  •  Geometry Observes Its Own Curve</text>
        </svg>
      );

    /* EPILOGUE: THE PARTICIPATORY OUROBOROS OF INQUIRY */
    case 'ouroboros-epilogue':
    default:
      return (
        <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Wheeler Participatory Loop (The Universe Looking Back at Itself) */}
          <circle cx="200" cy="200" r="140" stroke={primaryStroke} strokeWidth="2.2" />
          <circle cx="200" cy="200" r="115" stroke={guideStroke} strokeWidth="1.2" strokeDasharray="5 3" />
          
          {/* Cosmic Evolution Stages on the Ring */}
          {[
            { label: "Big Bang", deg: 270 },
            { label: "Stars & Chemistry", deg: 0 },
            { label: "Consciousness", deg: 90 },
            { label: "Cosmic Inquiry", deg: 180 }
          ].map((stage) => {
            const rad = (stage.deg * Math.PI) / 180;
            const x = 200 + 140 * Math.cos(rad);
            const y = 200 + 140 * Math.sin(rad);
            return (
              <g key={stage.label}>
                <circle cx={x} cy={y} r="7" fill={nodeFill} stroke={secondaryStroke} strokeWidth="2" />
                <text x={x + (x > 200 ? 15 : x < 200 ? -15 : 0)} y={y + (y > 200 ? 18 : -10)} fill={textFill} fontSize="9" fontFamily="serif" fontStyle="italic" textAnchor={x > 200 ? "start" : x < 200 ? "end" : "middle"}>{stage.label}</text>
              </g>
            );
          })}

          {/* Central Observing Eye / Wheeler Self-Contemplation */}
          <path d="M 140 200 Q 200 150, 260 200 Q 200 250, 140 200 Z" stroke={secondaryStroke} strokeWidth="2" fill="none" />
          <circle cx="200" cy="200" r="16" fill={nodeFill} stroke={primaryStroke} strokeWidth="2" />
          <circle cx="200" cy="200" r="7" fill={accentMark} />

          {/* Formula */}
          <text x="200" y="380" fill={textMuted} fontSize="8.5" fontFamily="monospace" textAnchor="middle">WHEELER PARTICIPATORY UNIVERSE: IT FROM BIT</text>
        </svg>
      );
  }
};
