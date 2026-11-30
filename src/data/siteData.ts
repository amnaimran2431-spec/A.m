export const SITE_IMAGES = {
  heroLuxuryVilla: '/src/assets/images/hero_luxury_villa_1796030914299.jpg',
  siteConstruction: '/src/assets/images/site_construction_timelapse_1796030914751.jpg',
  engineersReview: '/src/assets/images/engineers_site_review_1796030914669.jpg',
  luxuryInterior: '/src/assets/images/luxury_interior_living_1796030914296.jpg',
  elevation3D: '/src/assets/images/architectural_3d_elevation_1796030915637.jpg',
  commercialExterior: '/src/assets/images/commercial_building_exterior_1796030915545.jpg',
} as const;

export const BRAND = {
  name: 'A.M. BUILDERS',
  businessType: 'Home Construction Company',
  mainTagline: 'Your Home is Safe with Us',
  secondaryTagline: 'Quality You Can Trust',
  brandPromise: 'Trust Our Engineers',
} as const;

export const CONTACT_INFO = {
  phones: [
    {
      label: 'Primary Engineering Desk',
      display: '0321-4441474',
      telHref: 'tel:+923214441474',
      whatsappHref: 'https://wa.me/923214441474',
      rawDigits: '923214441474',
    },
    {
      label: 'Project Coordination Line',
      display: '0322-4108229',
      telHref: 'tel:+923224108229',
      whatsappHref: 'https://wa.me/923224108229',
      rawDigits: '923224108229',
    },
  ],
  email: 'cfs4441474@gmail.com',
  emailHref: 'mailto:cfs4441474@gmail.com',
} as const;

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  image: string;
  imageAlt: string;
  iconKey: 'building' | 'layers' | 'sparkles' | 'compass';
  highlights: string[];
  engineeringScope: string;
  deliverables: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'residential-commercial',
    number: '01',
    title: 'Residential & Commercial Construction',
    shortDesc:
      'Complete construction solutions for residential and commercial buildings.',
    image: SITE_IMAGES.commercialExterior,
    imageAlt:
      'Modern multi-storey commercial and residential architectural building constructed by A.M. BUILDERS',
    iconKey: 'building',
    highlights: [
      'Turnkey home and commercial plaza delivery',
      'Engineer-supervised structural execution',
      'Transparent milestone-based scheduling',
    ],
    engineeringScope:
      'End-to-end civil execution covering soil bearing assessment, reinforced concrete framing, MEP integration, and turnkey handover for modern residences and multi-storey commercial structures.',
    deliverables: [
      'Site layout & excavation supervision',
      'RCC frame, beam, and slab engineering',
      'Plumbing, electrical & HVAC rough-ins',
      'Turnkey interior and exterior completion',
    ],
  },
  {
    id: 'grey-structure-finishing',
    number: '02',
    title: 'Grey Structure & Complete Finishing',
    shortDesc:
      'Professional grey structure construction and complete finishing services.',
    image: SITE_IMAGES.siteConstruction,
    imageAlt:
      'Active grey structure construction site with concrete columns, brick walls, and site engineers',
    iconKey: 'layers',
    highlights: [
      'Precision brick masonry & RCC columns',
      'Damp-proofing & thermal roof insulation',
      'Tile, woodwork, glazing & architectural paint',
    ],
    engineeringScope:
      'Built for generational durability from the ground up—combining A-grade steel reinforcement, calibrated concrete mixes, and laser-leveled masonry with refined interior and exterior finishing.',
    deliverables: [
      'Anti-termite & moisture-barrier foundation',
      'First-class brick masonry & cement plaster',
      'Imported-grade tiling, stone & ceiling work',
      'Aluminum glazing, doors & weather-shield paint',
    ],
  },
  {
    id: 'renovation-interior',
    number: '03',
    title: 'Home Renovation & Interior Design',
    shortDesc:
      'Transform existing homes into beautiful, modern and luxurious spaces.',
    image: SITE_IMAGES.luxuryInterior,
    imageAlt:
      'Luxury modern double-height living room interior with marble flooring and recessed lighting',
    iconKey: 'sparkles',
    highlights: [
      'Structural remodeling & facade modernization',
      'Custom kitchens, wardrobes & feature walls',
      'Recessed cove lighting & flooring upgrades',
    ],
    engineeringScope:
      'Thoughtful spatial re-engineering that revitalizes older properties—opening up floor plans safely under structural engineering oversight while introducing contemporary luxury finishes.',
    deliverables: [
      'Load-bearing assessment & space reconfiguration',
      'Bespoke cabinetry, joinery & ceiling design',
      'Bathroom & kitchen complete modernization',
      'Architectural lighting & stone surface installation',
    ],
  },
  {
    id: 'plan-map-elevation',
    number: '04',
    title: '3D Plan Map & Elevation Designing',
    shortDesc:
      'Professional 3D house maps, architectural planning and exterior elevation designs.',
    image: SITE_IMAGES.elevation3D,
    imageAlt:
      'Photorealistic 3D architectural exterior elevation design of a contemporary luxury residence',
    iconKey: 'compass',
    highlights: [
      'Optimized 2D working floor plans',
      'Photorealistic 3D daylight & night elevations',
      'Structural, electrical & plumbing drawings',
    ],
    engineeringScope:
      'Every extraordinary build starts with accurate geometry. Our design engineers prepare complete 2D submission and working drawings paired with vivid 3D exterior elevations before breaking ground.',
    deliverables: [
      'Space-efficient 2D architectural floor plans',
      'Detailed structural reinforcement drawings',
      '3D exterior elevation renders with material specs',
      'Complete electrical & plumbing layout blueprints',
    ],
  },
];

export interface JourneyStage {
  step: string;
  id: string;
  title: string;
  shortLabel: string;
  phaseSummary: string;
  engineeringFocus: string;
  inspectionNote: string;
  materials: string[];
  visualMode:
    | 'empty-plot'
    | 'excavation'
    | 'foundation'
    | 'grey-structure'
    | 'brickwork'
    | 'roof-pillars'
    | 'finishing'
    | 'final-home';
}

export const JOURNEY_STAGES: JourneyStage[] = [
  {
    step: '01',
    id: 'empty-plot',
    title: 'Empty Plot & Site Survey',
    shortLabel: 'Empty Plot',
    phaseSummary:
      'Laser boundary demarcation, soil level surveying, and architectural orientation planning on your raw residential or commercial plot.',
    engineeringFocus: 'Plot boundaries, road datum level, and utility access verification.',
    inspectionNote: 'Engineer signs off on exact plot dimensions and benchmark elevation.',
    materials: ['Total Station Survey', 'Boundary Demarcation', 'Soil Assessment'],
    visualMode: 'empty-plot',
  },
  {
    step: '02',
    id: 'land-excavation',
    title: 'Land Excavation & Earthwork',
    shortLabel: 'Land Excavation',
    phaseSummary:
      'Precision mechanical excavation to engineered footing depth, trench grading, and compacted sub-base preparation.',
    engineeringFocus: 'Safe trench slope stability and accurate footing bed depth.',
    inspectionNote: 'Base compaction and anti-termite chemical treatment verified.',
    materials: ['Excavation Grading', 'Anti-Termite Shield', 'Compacted Bed'],
    visualMode: 'excavation',
  },
  {
    step: '03',
    id: 'foundation',
    title: 'Reinforced Foundation',
    shortLabel: 'Foundation',
    phaseSummary:
      'PCC lean concrete bedding, high-tensile steel rebar footing cages, plinth beams, and damp-proof course protection.',
    engineeringFocus: 'Load-bearing footing geometry and moisture isolation.',
    inspectionNote: 'Rebar spacing, concrete slump, and curing verified by site engineers.',
    materials: ['Deformed Steel Rebar', 'PCC & RCC Footings', 'Bitumen DPC Layer'],
    visualMode: 'foundation',
  },
  {
    step: '04',
    id: 'grey-structure',
    title: 'Grey Structure Framing',
    shortLabel: 'Grey Structure',
    phaseSummary:
      'Primary structural skeleton rising rapidly with engineered columns, tie beams, and precision-aligned floor layouts.',
    engineeringFocus: 'Vertical plumb accuracy and structural frame continuity.',
    inspectionNote: 'Column alignment and concrete curing schedules audited daily.',
    materials: ['RCC Columns', 'Structural Tie Beams', 'Curing Membranes'],
    visualMode: 'grey-structure',
  },
  {
    step: '05',
    id: 'brickwork',
    title: 'Precision Brickwork & Masonry',
    shortLabel: 'Brickwork',
    phaseSummary:
      'First-class kiln brick masonry walls laid with calibrated mortar joints, window lintels, and concealed conduit chases.',
    engineeringFocus: 'True vertical wall courses and crisp door/window openings.',
    inspectionNote: 'Plumb-bob alignment and mortar ratio checked per course.',
    materials: ['A-Grade Masonry', 'RCC Lintels', 'Concealed MEP Conduits'],
    visualMode: 'brickwork',
  },
  {
    step: '06',
    id: 'roof-pillars',
    title: 'Roof Slab & Pillars',
    shortLabel: 'Roof & Pillars',
    phaseSummary:
      'Upper-storey RCC pillars, steel shuttering formwork, dense roof slab reinforcement mesh, and continuous concrete pour.',
    engineeringFocus: 'Slab load distribution, water-tightness, and roof insulation prep.',
    inspectionNote: 'Full pre-pour rebar audit conducted before concrete placement.',
    materials: ['Steel Formwork', 'Double-Mesh Slab Steel', 'Thermal Insulation'],
    visualMode: 'roof-pillars',
  },
  {
    step: '07',
    id: 'complete-finishing',
    title: 'Complete Finishing & Interiors',
    shortLabel: 'Complete Finishing',
    phaseSummary:
      'Smooth cement plaster, false ceilings, marble and porcelain tiling, bespoke woodwork, glass elevations, and architectural lighting.',
    engineeringFocus: 'Millimeter-accurate surface levels and luxury material craft.',
    inspectionNote: 'Plumbing pressure tests and electrical load balancing certified.',
    materials: ['Marble & Porcelain', 'Custom Joinery', 'Architectural Glazing'],
    visualMode: 'finishing',
  },
  {
    step: '08',
    id: 'final-luxury-home',
    title: 'Final Luxury Home Handover',
    shortLabel: 'Final Luxury Home',
    phaseSummary:
      'Exterior weather-shield coatings, landscaped frontage, illuminated facade detailing, and keys handed over ready to live.',
    engineeringFocus: 'Final multi-point architectural & systems walkthrough.',
    inspectionNote: 'Your Home is Safe with Us — complete handover dossier delivered.',
    materials: ['Exterior Cladding', 'Landscape Lighting', 'Turnkey Handover'],
    visualMode: 'final-home',
  },
];

export type PortfolioCategory =
  | 'All'
  | 'Luxury Houses'
  | 'Double-Storey & Villas'
  | 'Residential & Commercial'
  | 'Renovation & Interiors'
  | '3D Elevations';

export interface PortfolioProject {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  typeTag: string;
  scope: string;
  visualType: 'photo' | 'cad-blueprint' | 'elevation-wireframe';
  image?: string;
  imageAlt: string;
  summary: string;
  highlights: string[];
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'twilight-modern-residence',
    title: 'Modern Double-Storey Luxury Residence',
    category: 'Luxury Houses',
    typeTag: 'Modern Luxury House',
    scope: 'Turnkey Architecture & Build',
    visualType: 'photo',
    image: SITE_IMAGES.heroLuxuryVilla,
    imageAlt: 'Modern double-storey luxury house with glass balconies and warm architectural lighting',
    summary:
      'Contemporary double-storey family residence pairing pure white cantilevered volumes with slate stone cladding, frameless glass terraces, and recessed warm soffit lighting.',
    highlights: [
      'Cantilevered upper terrace with structural steel framing',
      'Double-height glass entrance foyer',
      'Complete turnkey exterior & landscape execution',
    ],
  },
  {
    id: 'contemporary-cantilever-villa',
    title: 'Contemporary Villa — 3D Elevation & Build',
    category: '3D Elevations',
    typeTag: '3D Architectural Elevation',
    scope: '3D Elevation & Structural Design',
    visualType: 'photo',
    image: SITE_IMAGES.elevation3D,
    imageAlt: '3D architectural exterior elevation render of a contemporary villa with timber soffits',
    summary:
      'Photorealistic 3D architectural exterior visualization translated into build-ready engineering drawings featuring warm timber soffits, navy aluminum glazing, and clean geometric lines.',
    highlights: [
      'Daylight & dusk 3D visualization package',
      'Thermal-break navy aluminum window framing',
      'Integrated pergola terrace and courtyard pool deck',
    ],
  },
  {
    id: 'double-height-interior-suite',
    title: 'Bespoke Double-Height Living & Renovation',
    category: 'Renovation & Interiors',
    typeTag: 'Modern Interior Design',
    scope: 'Home Renovation & Interior Architecture',
    visualType: 'photo',
    image: SITE_IMAGES.luxuryInterior,
    imageAlt: 'Luxury modern living room interior with marble floor and navy wall paneling',
    summary:
      'Complete interior transformation featuring polished light-silver marble flooring, bespoke navy and walnut wall paneling, recessed cove illumination, and panoramic courtyard glazing.',
    highlights: [
      'Full structural remodeling of main living volume',
      'Custom architectural millwork and concealed lighting',
      'Acoustic glass curtain wall opening to courtyard',
    ],
  },
  {
    id: 'corporate-commercial-plaza',
    title: 'Multi-Storey Commercial Corporate Plaza',
    category: 'Residential & Commercial',
    typeTag: 'Commercial Building',
    scope: 'Commercial RCC Frame & Facade',
    visualType: 'photo',
    image: SITE_IMAGES.commercialExterior,
    imageAlt: 'Modern four-storey commercial building with glass curtain wall and travertine panels',
    summary:
      'Four-storey commercial office building engineered for high-load floor spans, featuring a sky-reflective glass curtain wall, travertine stone cladding, and recessed entrance canopy.',
    highlights: [
      'High-span RCC post-tensioned floor plates',
      'Unitized curtain wall glazing system',
      'Dedicated commercial MEP & fire safety risers',
    ],
  },
  {
    id: 'engineered-grey-structure',
    title: 'Two-Storey Residential Grey Structure',
    category: 'Residential & Commercial',
    typeTag: 'Residential Construction',
    scope: 'Grey Structure & Civil Engineering',
    visualType: 'photo',
    image: SITE_IMAGES.siteConstruction,
    imageAlt: 'Two-storey residential grey structure under construction with pillars and masonry',
    summary:
      'Disciplined residential grey structure execution demonstrating straight-line RCC columns, clean brick masonry courses, steel scaffolding safety, and continuous engineering oversight.',
    highlights: [
      'Laser-leveled reinforced concrete column grid',
      'High-strength brick masonry & lintel beams',
      'On-site engineer inspection at every pour',
    ],
  },
  {
    id: 'executive-site-engineering',
    title: 'Double-Storey Villa Structural Execution',
    category: 'Double-Storey & Villas',
    typeTag: 'Double-Storey Home',
    scope: 'Engineer-Led Construction Supervision',
    visualType: 'photo',
    image: SITE_IMAGES.engineersReview,
    imageAlt: 'Civil engineers wearing safety helmets reviewing blueprints at residential construction site',
    summary:
      'Direct field execution where senior civil engineers cross-check structural reinforcement blueprints against formwork prior to every critical concrete pour.',
    highlights: [
      'Zero-deviation blueprint-to-site verification',
      'Grade-60 deformed steel reinforcement detailing',
      'Moisture-shielded foundation and plinth framing',
    ],
  },
  {
    id: 'cad-master-floorplan',
    title: '2D Working Plan & Structural Grid Blueprint',
    category: '3D Elevations',
    typeTag: 'Architectural Plan Map',
    scope: '2D CAD & Structural Engineering',
    visualType: 'cad-blueprint',
    imageAlt: 'Precision architectural floor plan blueprint drawing by A.M. BUILDERS',
    summary:
      'Complete architectural space planning engineered for natural cross-ventilation, solar orientation, clear circulation axes, and optimized column placement.',
    highlights: [
      'Dimensioned ground & first-floor working drawings',
      'Column center-line & foundation layout grids',
      'Plumbing, drainage & electrical conduit schedules',
    ],
  },
  {
    id: 'facade-renovation-elevation',
    title: 'Classic-to-Modern Facade & Elevation Study',
    category: 'Renovation & Interiors',
    typeTag: 'House Renovation Project',
    scope: 'Exterior Remodeling & Elevation Design',
    visualType: 'elevation-wireframe',
    imageAlt: 'Architectural elevation wireframe drawing comparing modern facade proportions',
    summary:
      'Strategic exterior modernization converting dated residential facades into crisp contemporary elevations using steel pergolas, textured plaster, and glass balustrades.',
    highlights: [
      'Non-invasive exterior structural cladding upgrades',
      'Window aperture enlargement & thermal glazing',
      'Architectural night-lighting circuit design',
    ],
  },
];

export const WHY_CHOOSE_POINTS = [
  {
    title: 'Quality You Can Trust',
    description:
      'Every bag of cement, steel bar grade, and finishing material is verified before reaching your site—never compromised for shortcuts.',
  },
  {
    title: 'Experienced Engineers',
    description:
      'Qualified civil and structural engineers oversee soil readiness, rebar tying, concrete pouring, and dimensional tolerances at every phase.',
  },
  {
    title: 'Professional Construction Team',
    description:
      'Skilled masons, steel fixers, MEP technicians, and finishing craftsmen working under coordinated daily site supervision.',
  },
  {
    title: 'Reliable Construction Solutions',
    description:
      'Clear schedules, structured milestone reporting, and transparent material specifications from initial plot marking to final key handover.',
  },
  {
    title: 'Residential & Commercial Expertise',
    description:
      'Proven engineering discipline across custom luxury family homes, double-storey villas, and multi-storey commercial buildings.',
  },
  {
    title: 'Complete Finishing Services',
    description:
      'Seamless transition from grey structure to refined marble work, bespoke joinery, architectural lighting, and exterior elevations.',
  },
] as const;

export const VERIFIED_BENCHMARKS = [
  {
    value: 6,
    suffix: '',
    label: 'Structured Build Phases',
    detail: 'Consultation through handover',
  },
  {
    value: 4,
    suffix: '',
    label: 'Core Construction Divisions',
    detail: 'Design, grey structure, finishing & renovation',
  },
  {
    value: 8,
    suffix: '',
    label: 'Plot-to-Home Milestones',
    detail: 'Tracked engineer checkpoints',
  },
  {
    value: 100,
    suffix: '%',
    label: 'Engineer-Supervised Sites',
    detail: 'Verified structural inspections',
  },
] as const;

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Initial Consultation',
    description:
      'Discuss your vision, plot dimensions, functional family or commercial needs, and preferred construction scope directly with our engineering team.',
  },
  {
    number: '02',
    title: 'Plot Inspection',
    description:
      'On-site plot verification covering boundaries, road levels, access, and soil conditions so planning rests on accurate ground facts.',
  },
  {
    number: '03',
    title: '3D Planning & Designing',
    description:
      'Complete 2D floor plans, structural engineering drawings, and photorealistic 3D exterior elevations finalized before mobilization.',
  },
  {
    number: '04',
    title: 'Foundation & Grey Structure',
    description:
      'Excavation, anti-termite treatment, steel-reinforced foundations, RCC columns, brick masonry, and roof slabs executed to engineering spec.',
  },
  {
    number: '05',
    title: 'Finishing & Interior Design',
    description:
      'Plastering, waterproofing, flooring, bespoke woodwork, sanitary fittings, electrical fixtures, glazing, and exterior coatings.',
  },
  {
    number: '06',
    title: 'Final Project Handover',
    description:
      'Comprehensive multi-point quality walkthrough, system testing, site cleaning, and confident handover of your completed dream property.',
  },
] as const;
