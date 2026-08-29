export interface FigureMetadata {
  figureNumber: string;
  title: string;
  subtitle: string;
  formula?: string;
  caption: string;
}

export const SCIENTIFIC_FIGURES_DATA: Record<string, FigureMetadata> = {
  'cosmic-egg': {
    figureNumber: 'Figure P.1',
    title: 'The Primordial Quantum Phase Transition',
    subtitle: 'Planck Scale Quantum Geometry & Inflationary Inception',
    formula: 't_p = \\sqrt{\\frac{\\hbar G}{c^5}} \\approx 5.39 \\times 10^{-44} \\text{ s}',
    caption: 'Schematic representation of the pre-geometric singularity undergoing spontaneous symmetry breaking at the Planck threshold. Quantum foam fluctuations nucleate into macroscopic spatial manifolds.'
  },
  'parmenides-ouroboros': {
    figureNumber: 'Figure 1.1',
    title: "The Parmenidean Invariance & Causal Regress",
    subtitle: 'Ontological Conservation vs. Infinite Regress Loops',
    formula: '\\text{Ex nihilo nihil fit} \\iff \\forall t, \\; \\mathcal{E}(t) = \\text{const}',
    caption: 'Parmenides’ sphere of immutable Being mapped against an Aristotelian uncaused first cause. The causal chain terminates either in self-necessity or circular self-causation.'
  },
  'vacuum-geometry': {
    figureNumber: 'Figure 2.1',
    title: 'Quantum Vacuum Zero-Point Fluctuations',
    subtitle: 'Heisenberg Energy-Time Uncertainty & Virtual Pair Creation',
    formula: '\\Delta E \\cdot \\Delta t \\ge \\frac{\\hbar}{2}',
    caption: 'The quantum ground state (|0⟩) is not an inert void but a seething dynamical lattice where particle-antiparticle pairs spontaneously fluctuate into existence within the Planck time.'
  },
  'cosmic-expansion': {
    figureNumber: 'Figure 3.1',
    title: 'FLRW Metric Metric Spacetime Expansion',
    subtitle: 'Hubble-Lemaître Flow & Horizon Redshift',
    formula: 'ds^2 = -c^2 dt^2 + a(t)^2 \\left[ \\frac{dr^2}{1-kr^2} + r^2 d\\Omega^2 \\right]',
    caption: 'Conformal spacetime grid illustrating cosmological scale factor a(t) expansion. Galaxies remain locally at rest while the metric fabric of space stretches between coordinate vertices.'
  },
  'casimir-plates': {
    figureNumber: 'Figure 4.1',
    title: 'The Casimir Cavity & Radiation Mode Suppression',
    subtitle: 'Boundary Conditions in Vacuum Electrodynamics',
    formula: '\\frac{F}{A} = -\\frac{\\pi^2 \\hbar c}{240 d^4}',
    caption: 'Between two uncharged conducting plates at separation d, electromagnetic vacuum modes with wavelengths λ > 2d are excluded. The greater external mode density exerts a net inward radiation pressure.'
  },
  'wave-particle-duality': {
    figureNumber: 'Figure 5.1',
    title: 'Double-Slit Wavefunction Interference',
    subtitle: 'Superposition Probability Density vs. Detector Collapse',
    formula: '|\\psi_{\\text{total}}|^2 = |\\psi_1 + \\psi_2|^2 = |\\psi_1|^2 + |\\psi_2|^2 + 2\\text{Re}(\\psi_1^* \\psi_2)',
    caption: 'Coherent single-photon wavepackets propagate through dual slits, generating sinusoidal interference fringes on the detector screen. Measurement of which-way paths collapses the interference term.'
  },
  'superposition-feline': {
    figureNumber: 'Figure 6.1',
    title: "Schrödinger's Entangled State & Decoherence Frontier",
    subtitle: 'Microscopic-Macroscopic Superposition Boundary',
    formula: '|\\Psi(t)\\rangle = \\frac{1}{\\sqrt{2}} |\\text{decay}\\rangle |\\text{dead}\\rangle + \\frac{1}{\\sqrt{2}} |\\text{undecayed}\\rangle |\\text{alive}\\rangle',
    caption: 'Unitary Schrödinger evolution entangles a quantum decay state with a macroscopic feline state until environmental phase decoherence disperses phase coherence into the surrounding thermodynamic bath.'
  },
  'synapse-savannah': {
    figureNumber: 'Figure 7.1',
    title: 'Delayed-Choice Quantum Eraser Optics',
    subtitle: 'Wheeler Entanglement Circuit & Retrocausal Illusion',
    formula: 'R_{01} \\propto \\cos^2(\\Delta\\phi), \\quad R_{02} \\propto \\sin^2(\\Delta\\phi)',
    caption: 'Entangled signal and idler photons created via spontaneous parametric down-conversion (BBO). Information erasure at beam splitters restores interference fringes in coincidence counts without retrocausal signaling.'
  },
  'noether-symmetry': {
    figureNumber: 'Figure 8.1',
    title: "Everett's Universal Wavefunction Branching Tree",
    subtitle: 'Unitary Many-Worlds Hilbert Space Decomposition',
    formula: '|\\Psi_{\\text{univ}}\\rangle = \\sum_i c_i |\\Phi_i^{\\text{sys}}\\rangle \\otimes |\\mathcal{E}_i^{\\text{env}}\\rangle',
    caption: 'Non-collapsing unitary evolution of the cosmic state vector. Environmental decoherence diagonalizes the reduced density matrix into dynamically isolated, non-interfering parallel branches of reality.'
  },
  'platonic-solids': {
    figureNumber: 'Figure 9.1',
    title: 'The Cosmological Fine-Tuning Parameter Landscape',
    subtitle: 'Dimensionless Physical Constants & Habitable Anthropic Windows',
    formula: '\\alpha = \\frac{e^2}{4\\pi \\varepsilon_0 \\hbar c} \\approx \\frac{1}{137.036}, \\quad \\Lambda \\approx 1.1 \\times 10^{-52} \\text{ m}^{-2}',
    caption: 'A 3D parameter coordinate space plotting the fine-structure constant (α), cosmological constant (Λ), and strong coupling (α_s). The gold habitable zone permits stable nucleosynthesis and stellar formation.'
  },
  'fundamental-constants': {
    figureNumber: 'Figure 10.1',
    title: 'Minkowski Spacetime Light Cone & Null Geodesics',
    subtitle: 'Relativistic Invariant Interval & Causal Horizon',
    formula: 's^2 = -c^2 \\Delta t^2 + \\Delta x^2 + \\Delta y^2 + \\Delta z^2',
    caption: 'Future and past light cones defined by photons propagating at velocity c = 1. Spacelike separated events remain causally disconnected, while timelike trajectories govern observer worldlines.'
  },
  'bubble-multiverse': {
    figureNumber: 'Figure 11.1',
    title: 'Eternal Inflation & False Vacuum Bubble Nucleation',
    subtitle: 'Inflaton Potential Rolling & Quantum Tunneling Pockets',
    formula: 'V(\\phi) \\implies H^2 = \\frac{8\\pi G}{3} V(\\phi), \\quad \\Gamma \\propto e^{-S_E}',
    caption: 'An inflating false vacuum continues expanding faster than bubbles can collide, continuously spawning isolated pocket universes through quantum tunneling down the inflaton potential slope.'
  },
  'mathematical-universe': {
    figureNumber: 'Figure 12.1',
    title: "Tegmark's Level IV Mathematical Structure Hierarchy",
    subtitle: 'Gödel Incompleteness, Computability & Ontological Isomorphism',
    formula: '\\text{Physical Reality} \\cong \\text{Self-Consistent Mathematical Structure}',
    caption: 'All mathematically computable structures possess physical existence. Formal axiomatic systems map onto ontological reality where laws are identity relations rather than external commands.'
  },
  'block-universe': {
    figureNumber: 'Figure 13.1',
    title: 'The 4D Relativistic Spacetime Block',
    subtitle: 'Relativity of Simultaneity & The Illusion of Passage',
    formula: 't\' = \\gamma \\left( t - \\frac{v x}{c^2} \\right), \\quad \\gamma = \\frac{1}{\\sqrt{1-v^2/c^2}}',
    caption: 'A 4D spacetime continuum containing all past, present, and future events simultaneously. Different inertial observers slice the block along tilted hyperplanes of simultaneity.'
  },
  'entropy-arrow': {
    figureNumber: 'Figure 14.1',
    title: 'Boltzmann Phase Space Partition & Thermodynamic Arrow',
    subtitle: 'Microstate Counting & The Low-Entropy Past Hypothesis',
    formula: 'S = k_B \\ln W, \\quad \\frac{dS}{dt} \\ge 0',
    caption: 'Phase space partition displaying astronomical macrostates. A system initialized in an exceptionally tiny microstate volume naturally diffuses into overwhelmingly larger phase space volumes over time.'
  },
  'cosmic-twilight': {
    figureNumber: 'Figure 15.1',
    title: 'Cosmic Chronology Across Logarithmic Deep Time',
    subtitle: 'Stelliferous Era to the Degenerate & Black Hole Epochs',
    formula: '\\tau_{\\text{Hawking}} = \\frac{5120 \\pi G^2 M^3}{\\hbar c^4} \\approx 10^{67} \\left( \\frac{M}{M_\\odot} \\right)^3 \\text{ yr}',
    caption: 'Logarithmic cosmic timeline: Stelliferous Era (10^6 - 10^14 yr), Degenerate Era (10^15 - 10^39 yr), Black Hole Era (10^40 - 10^100 yr), followed by the asymptotically silent Dark Era.'
  },
  'event-horizon': {
    figureNumber: 'Figure 16.1',
    title: 'Schwarzschild Black Hole Geometry & Photon Sphere',
    subtitle: 'Penrose Conformal Diagram & Infalling Geodesics',
    formula: 'r_s = \\frac{2GM}{c^2}, \\quad r_{\\text{ph}} = \\frac{3GM}{c^2} = 1.5 r_s',
    caption: 'Spacetime curvature surrounding a non-rotating black hole showing the photon sphere, static limit, event horizon, and light ray deflection angles asymptotic to the singularity at r = 0.'
  },
  'holographic-boundary': {
    figureNumber: 'Figure 17.1',
    title: 'The Holographic Principle & AdS/CFT Boundary Duality',
    subtitle: 'Bulk Quantum Gravity Mapped to Boundary Conformal Field',
    formula: 'S_{\\text{BH}} = \\frac{k_B c^3 A}{4 G \\hbar} = \\frac{k_B A}{4 \\ell_P^2}',
    caption: 'A 3-dimensional Anti-de Sitter bulk gravitational spacetime is completely encoded without information loss on its 2-dimensional conformal boundary, obeying the Bekenstein-Hawking area law.'
  },
  'stellar-nucleosynthesis': {
    figureNumber: 'Figure 18.1',
    title: 'Stellar Fusion Cycles & The Periodic Cosmic Forge',
    subtitle: 'Triple-Alpha Resonance & Supernova r-Process Pathways',
    formula: '3 \\, ^4\\text{He} \\to ^{12}\\text{C} + 7.27 \\text{ MeV}, \\quad ^{12}\\text{C} + ^4\\text{He} \\to ^{16}\\text{O}',
    caption: 'Hoyle resonance nuclear fusion pathway in red giants converting primordial helium into carbon and oxygen, forging all building blocks of planetary geology and organic biochemistry.'
  },
  'dna-double-helix': {
    figureNumber: 'Figure 19.1',
    title: 'Prebiotic Bioenergetics & The Proton-Motive Membrane',
    subtitle: 'Alkaline Hydrothermal Vent Catalytic Gradients',
    formula: '\\Delta p = \\Delta \\psi - \\frac{2.303 RT}{F} \\Delta \\text{pH}',
    caption: 'Natural geochemical proton gradients across thin iron-sulfur inorganic membranes in hydrothermal vents driving the prebiotic phosphorylation of ADP to ATP before the advent of genomic evolution.'
  },
  'synaptic-cosmos': {
    figureNumber: 'Figure 20.1',
    title: 'Integrated Information Theory (IIT) Network Topology',
    subtitle: 'Complex Multi-Node Feedback Loops & Phi (Φ) Quantification',
    formula: '\\Phi = D_{\\text{KL}}\\big( p(x) \\, \\big\\| \\, \\prod_{k} p(x_{M_k}) \\big)',
    caption: 'High-density recurrent thalamocortical complexes maximizing irreducibility and integrated information (Φ) compared to non-integrated modular feedforward circuits.'
  },
  'predictive-brain': {
    figureNumber: 'Figure 21.1',
    title: 'Hierarchical Bayesian Active Inference Loop',
    subtitle: 'Top-Down Generative Priors vs. Bottom-Up Prediction Errors',
    formula: 'F = \\mathbb{E}_{q}[\\ln q(\\vartheta) - \\ln p(y, \\vartheta)] \\ge -\\ln p(y)',
    caption: 'The brain as a Helmholtz predictive engine: cortical hierarchies project generative hypotheses downward while sensory mismatch signals (errors) ascend to minimize variational free energy.'
  },
  'prime-mover': {
    figureNumber: 'Figure 22.1',
    title: 'Cosmological Regress Trees & The Principle of Sufficient Reason',
    subtitle: 'Contingent Hierarchies vs. Self-Grounding Axioms',
    formula: '\\forall x \\, (\\text{Contingent}(x) \\implies \\exists y \\, \\text{Explains}(y, x))',
    caption: 'Branching tree of contingent causal dependencies requiring an unconditioned necessary foundation to terminate infinite explanatory regress without ontological circularity.'
  },
  'modal-logic-mesh': {
    figureNumber: 'Figure 23.1',
    title: 'Kripke Possible-Worlds Accessibility Lattice',
    subtitle: 'Modal Relational Frames & Ontological Necessity',
    formula: 'w \\models \\Box P \\iff \\forall v \\, (w R v \\implies v \\models P)',
    caption: 'Kripke relational graph linking possible worlds W under accessibility relation R. A proposition is necessary (□) if true across all accessible nodes, and impossible if empty in all states.'
  },
  'simulation-matrix': {
    figureNumber: 'Figure 24.1',
    title: 'Computational Discretization & Bekenstein Information Limit',
    subtitle: 'Planck Volume Bit-Density & Bostrom Probability Branching',
    formula: 'I \\le \\frac{2 \\pi R E}{\\hbar c \\ln 2} \\implies \\rho_{\\text{bit}} \\le \\frac{c^3}{4 G \\hbar}',
    caption: 'Lattice discretization of spacetime exhibiting computational quantization limits, holographic bit packing, and nested simulation probability bifurcations.'
  },
  'fermi-paradox-dish': {
    figureNumber: 'Figure 25.1',
    title: 'The Great Filter Evolutionary Funnel & Drake Parameter Gate',
    subtitle: 'Probabilistic Bottlenecks from Prebiotic Soup to Interstellar Scale',
    formula: 'N = R_* \\cdot f_p \\cdot n_e \\cdot f_l \\cdot f_i \\cdot f_c \\cdot L',
    caption: 'The Great Filter probability gate showing critical evolutionary transitions: abiogenesis, eukaryogenesis, encephalization, technological threshold, and existential survival barrier.'
  },
  'pantheism-web': {
    figureNumber: 'Figure 26.1',
    title: "Spinoza's Monistic Substance & Infinite Attributes",
    subtitle: 'Deus Sive Natura & The Indivisible Cosmic Wavefunction',
    formula: '\\text{Substantia} = \\{ \\text{Extension}, \\text{Thought}, \\dots, \\infty \\text{ Attributes} \\}',
    caption: 'Spinoza’s single infinite ontological substance expressing itself through modes of physical extension and mental awareness—an early philosophical precursor to quantum holism.'
  },
  'anthropic-lens': {
    figureNumber: 'Figure 27.1',
    title: 'The Anthropic Observer Selection Window',
    subtitle: 'Self-Sampling Assumption & Cosmological Multiverse Filtering',
    formula: 'P(\\text{Universe}|\\text{Observer}) \\propto P(\\text{Observer}|\\text{Universe}) \\cdot P(\\text{Universe})',
    caption: 'Observer selection bias acting as a cognitive aperture: observers only measure values of fundamental parameters compatible with the biological prerequisites for observing.'
  },
  'ten-answers-scale': {
    figureNumber: 'Figure 25.1',
    title: 'The Assessment Matrix of Metaphysical Hypotheses',
    subtitle: 'Comparative Ontological Weighing & Presupposition Audit',
    formula: '\\sum_{i=1}^{10} \\mathcal{H}_i \\quad \\text{where} \\quad \\mathcal{H}_i = \\{ \\text{Assumptions}, \\text{Explanatory Power}, \\text{Testability} \\}',
    caption: 'Comparative assessment matrix of ten grand ontological hypotheses, auditing the foundational axioms, uncaused primitives, and empirical falsifiability of each candidate framework.'
  },
  'epistemic-horizon': {
    figureNumber: 'Figure 26.1',
    title: 'The Gödelian Incompleteness & Epistemic Horizon',
    subtitle: 'Formal System Boundary & Limits of Self-Explanation',
    formula: 'G \\iff \\neg \\text{Prov}(\\ulcorner G \\urcorner) \\implies \\mathcal{T} \\not\\vdash \\text{Con}(\\mathcal{T})',
    caption: 'Gödelian epistemic boundary demonstrating that any consistent, sufficiently rich formal system cannot prove its own consistency from within its own axiomatic vocabulary.'
  },
  'linguistic-ouroboros': {
    figureNumber: 'Figure 27.1',
    title: 'The Category Error of Bedrock Causality & Semantic Boundary',
    subtitle: 'Wittgensteinian Language Games & Interdependent Co-Arising',
    formula: '\\text{Why}(\\text{Universe}) \\notin \\text{Domain}(\\text{Language}_{\\text{empirical}})',
    caption: 'Semantic mapping showing how linguistic categories forged for local physical interactions fail when applied to existence as a totality, echoing Buddhist Pratītyasamutpāda.'
  },
  'cosmic-frontier': {
    figureNumber: 'Figure 28.1',
    title: 'The Open Frontier of Cosmic Inquiry & Intellectual Humility',
    subtitle: 'Known Physics, Empirical Horizons & The Unanswered Ground',
    formula: '\\mathcal{L}_{\\text{Known}} \\subset \\mathcal{M}_{\\text{Cosmos}} \\quad \\text{with} \\quad \\Delta_{\\text{Mystery}} > 0',
    caption: 'The expanding sphere of empirical knowledge against the vast backdrop of the unknown, highlighting cosmic humility as the essential engine of continuing discovery.'
  },
  'ouroboros-epilogue': {
    figureNumber: 'Figure E.1',
    title: 'The Self-Referential Ouroboros of Cosmic Inquiry',
    subtitle: 'Wheeler Participatory Loop & Epistemic Humility',
    formula: '\\text{Universe} \\to \\text{Physics} \\to \\text{Chemistry} \\to \\text{Consciousness} \\to \\text{Inquiry} \\to \\text{Universe}',
    caption: 'Wheeler’s participatory "U" where the universe generates conscious observers through billions of years of cosmic evolution, who in turn look back to ask why the universe exists.'
  }
};

export function getFigureMetadata(theme: string): FigureMetadata {
  return SCIENTIFIC_FIGURES_DATA[theme] || {
    figureNumber: 'Figure 1.1',
    title: 'Cosmological Schematic & Mathematical Topology',
    subtitle: 'Theoretical Physics & Ontological Geometry',
    caption: 'Precision vector schematic depicting boundary conditions and dynamical evolution of physical manifolds.'
  };
}
