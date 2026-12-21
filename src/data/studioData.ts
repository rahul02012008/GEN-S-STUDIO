export type PageId = 'workflows' | 'catalogue' | 'quote' | 'performance' | 'guides' | 'inquiry';

export type BuildCategory =
  | 'AI & Deep Learning'
  | 'Creator & 3D'
  | 'Gaming & Esports'
  | 'Office & CAD Fleet';

export type PartCategory =
  | 'GPU'
  | 'CPU'
  | 'Motherboard'
  | 'Memory'
  | 'Storage'
  | 'Cooling'
  | 'PSU'
  | 'Chassis';

export interface BomItem {
  category: string;
  name: string;
  priceInr: number;
}

export interface SelectOption {
  label: string;
  shortLabel: string;
  priceDelta: number;
}

export interface PcBuild {
  id: string;
  name: string;
  shortName: string;
  category: BuildCategory;
  badgeText: string;
  badgeStyle: 'volt' | 'coral' | 'plum' | 'ink';
  cardTheme: 'cream' | 'signal';
  priceCtaColor: 'plum' | 'coral' | 'ink';
  basePriceInr: number;
  buildTime: string;
  summarySpecs: string;
  catalogueSpecs: string;
  image: string;
  imageAlt: string;
  acousticFloor: string;
  maxGpuTemp: string;
  powerSupply: string;
  bom: BomItem[];
  memoryOptions: SelectOption[];
  storageOptions: SelectOption[];
  qtyOptions: { value: number; label: string }[];
  defaultCtaLabel: string;
}

export interface HardwarePart {
  id: string;
  category: PartCategory;
  model: string;
  shortName: string;
  specNote: string;
  availability: string;
  priceInr: number;
  defaultChecked: boolean;
}

export interface LabGuide {
  id: string;
  kicker: string;
  readTime: string;
  title: string;
  shortTitle: string;
  summary: string;
  image: string;
  imageAlt: string;
  highlightMetric: string;
  highlightLabel: string;
  publishedDate: string;
  publishedIsoDate: string;
  sections: { heading: string; body: string }[];
  keyTakeaways: string[];
  faqs: { question: string; answer: string }[];
}

export const BUILD_CATEGORIES: BuildCategory[] = [
  'AI & Deep Learning',
  'Creator & 3D',
  'Gaming & Esports',
  'Office & CAD Fleet',
];

export const PART_CATEGORIES: PartCategory[] = [
  'GPU',
  'CPU',
  'Motherboard',
  'Memory',
  'Storage',
  'Cooling',
  'PSU',
  'Chassis',
];

export const STUDIO_CONTACT = {
  brand: 'Gen S Studio',
  email: 'asphaltperspectives@gmail.com',
  phoneRaw: '+917045360553',
  phoneDisplay: '+91 7045360553',
  responseWindow: '4 hours',
  city: 'Pan-India Dispatch',
};

export const IMAGES = {
  flagship: '/src/assets/images/hero_flagship_rig_1797828407118.jpg',
  gaming: '/src/assets/images/build_gaming_compact_1797828408871.jpg',
  creator: '/src/assets/images/build_creator_tower_1797828406168.jpg',
  fleet: '/src/assets/images/build_enterprise_fleet_1797828405699.jpg',
  airflow: '/src/assets/images/blog_thermal_airflow_1797828407686.jpg',
  whiteWorkstation: '/src/assets/images/hero_white_workstation_1797832265163.jpg',
  sffCube: '/src/assets/images/hero_sff_cube_pc_1797832266040.jpg',
};

export const PC_BUILDS: PcBuild[] = [
  // Original 4 Featured Builds (IDs preserved)
  {
    id: 'gs-studio-x99',
    name: 'GS-Studio X99',
    shortName: 'GS-Studio X99',
    category: 'AI & Deep Learning',
    badgeText: 'FLAGSHIP AI & 4K EDITING',
    badgeStyle: 'volt',
    cardTheme: 'cream',
    priceCtaColor: 'plum',
    basePriceInr: 324000,
    buildTime: '4-day build',
    summarySpecs: 'Threadripper 7960X · RTX 4090 24GB · 128GB ECC DDR5',
    catalogueSpecs:
      'Threadripper 7960X · RTX 4090 24GB · 128GB ECC DDR5 · 2TB Gen4 NVMe · 4-day build',
    image: IMAGES.flagship,
    imageAlt: 'GS-Studio X99 Flagship Workstation PC',
    acousticFloor: '28.4 dBA',
    maxGpuTemp: '64°C',
    powerSupply: '1200W Pt',
    defaultCtaLabel: 'Configure & Quote',
    bom: [
      { category: 'CPU', name: 'AMD Ryzen Threadripper 7960X (24-Core)', priceInr: 124900 },
      { category: 'GPU', name: 'NVIDIA GeForce RTX 4090 24GB GDDR6X', priceInr: 142000 },
      { category: 'RAM', name: '128GB Kingston FURY DDR5-5600 ECC', priceInr: 36500 },
      { category: 'SSD', name: '2TB Solidigm P44 Pro PCIe 4.0 NVMe', priceInr: 13600 },
      { category: 'LAB', name: 'Burn-In, Custom Fan Curve & 3-Yr Warranty', priceInr: 7000 },
    ],
    memoryOptions: [
      { label: '128GB DDR5-5600 ECC (Included)', shortLabel: '128GB ECC (Included)', priceDelta: 0 },
      { label: '256GB DDR5-5600 ECC (+₹35,000)', shortLabel: '256GB ECC (+₹35,000)', priceDelta: 35000 },
    ],
    storageOptions: [
      { label: '2TB PCIe 4.0 NVMe (Included)', shortLabel: '2TB Gen4 NVMe (Included)', priceDelta: 0 },
      { label: '4TB PCIe 4.0 NVMe (+₹19,500)', shortLabel: '4TB Gen4 NVMe (+₹19,500)', priceDelta: 19500 },
      {
        label: '8TB Dual-Drive RAID0 (+₹39,000)',
        shortLabel: '8TB Dual-Drive RAID0 (+₹39,000)',
        priceDelta: 39000,
      },
    ],
    qtyOptions: [
      { value: 1, label: '1 Workstation' },
      { value: 2, label: '2 Workstations' },
      { value: 5, label: '5+ Workstations (GST Fleet)' },
    ],
  },
  {
    id: 'gs-apex-4080s',
    name: 'GS-Apex 4080S Compact',
    shortName: 'GS-Apex 4080S',
    category: 'Gaming & Esports',
    badgeText: '1440P COMPETITIVE',
    badgeStyle: 'coral',
    cardTheme: 'cream',
    priceCtaColor: 'coral',
    basePriceInr: 205000,
    buildTime: '3-day build',
    summarySpecs: 'Ryzen 7 9800X3D · RTX 4080 Super · 64GB DDR5',
    catalogueSpecs:
      'Ryzen 7 9800X3D · RTX 4080 Super · 64GB DDR5-6000 · 2TB NVMe · 3-day build',
    image: IMAGES.gaming,
    imageAlt: 'GS-Apex 4080S Compact Gaming PC',
    acousticFloor: '30.2 dBA',
    maxGpuTemp: '67°C',
    powerSupply: '850W Gold',
    defaultCtaLabel: 'Configure & Quote',
    bom: [
      { category: 'CPU', name: 'AMD Ryzen 7 9800X3D (8-Core AM5)', priceInr: 39900 },
      { category: 'GPU', name: 'NVIDIA GeForce RTX 4080 Super 16GB', priceInr: 84500 },
      { category: 'RAM', name: '64GB G.Skill Flare X5 DDR5-6000 CL30', priceInr: 16500 },
      { category: 'SSD', name: '2TB Samsung 990 Pro PCIe 4.0 NVMe', priceInr: 16100 },
      { category: 'CHASSIS', name: 'Mesh SFF Enclosure, 850W SFX PSU & Cooling', priceInr: 48000 },
    ],
    memoryOptions: [
      { label: '64GB DDR5-6000 CL30 (Included)', shortLabel: '64GB DDR5 (Included)', priceDelta: 0 },
      { label: '96GB DDR5-6000 CL30 (+₹18,000)', shortLabel: '96GB DDR5 (+₹18,000)', priceDelta: 18000 },
    ],
    storageOptions: [
      { label: '2TB PCIe 4.0 NVMe (Included)', shortLabel: '2TB Gen4 NVMe (Included)', priceDelta: 0 },
      { label: '4TB PCIe 4.0 NVMe (+₹18,500)', shortLabel: '4TB Gen4 NVMe (+₹18,500)', priceDelta: 18500 },
    ],
    qtyOptions: [
      { value: 1, label: '1 Compact Rig' },
      { value: 2, label: '2 Compact Rigs' },
      { value: 5, label: '5+ Team Rigs (GST Fleet)' },
    ],
  },
  {
    id: 'gs-render-tower',
    name: 'GS-Render Studio Tower',
    shortName: 'GS-Render Tower',
    category: 'Creator & 3D',
    badgeText: '3D & COLOR GRADING',
    badgeStyle: 'plum',
    cardTheme: 'cream',
    priceCtaColor: 'plum',
    basePriceInr: 285000,
    buildTime: '4-day build',
    summarySpecs: 'Ryzen 9 9950X · RTX 4090 24GB · 128GB ECC',
    catalogueSpecs:
      'Ryzen 9 9950X · RTX 4090 24GB · 128GB ECC · Acoustic-dampened chassis',
    image: IMAGES.creator,
    imageAlt: 'GS-Render Studio Tower Creator Workstation',
    acousticFloor: '26.8 dBA',
    maxGpuTemp: '65°C',
    powerSupply: '1000W Pt',
    defaultCtaLabel: 'Configure & Quote',
    bom: [
      { category: 'CPU', name: 'AMD Ryzen 9 9950X (16-Core AM5)', priceInr: 61500 },
      { category: 'GPU', name: 'NVIDIA GeForce RTX 4090 24GB GDDR6X', priceInr: 142000 },
      { category: 'RAM', name: '128GB DDR5-5600 ECC UDIMM', priceInr: 38500 },
      { category: 'SSD', name: '2TB PCIe 4.0 NVMe OS + 2TB Scratch Drive', priceInr: 26000 },
      { category: 'LAB', name: 'Acoustic Dampening, 1000W Pt & Calibration', priceInr: 17000 },
    ],
    memoryOptions: [
      { label: '128GB DDR5 ECC (Included)', shortLabel: '128GB ECC (Included)', priceDelta: 0 },
      { label: '192GB DDR5 ECC (+₹26,000)', shortLabel: '192GB ECC (+₹26,000)', priceDelta: 26000 },
    ],
    storageOptions: [
      { label: '4TB Dual-NVMe Setup (Included)', shortLabel: '4TB Dual-NVMe (Included)', priceDelta: 0 },
      { label: '8TB Dual-NVMe Setup (+₹29,000)', shortLabel: '8TB Dual-NVMe (+₹29,000)', priceDelta: 29000 },
    ],
    qtyOptions: [
      { value: 1, label: '1 Studio Tower' },
      { value: 2, label: '2 Studio Towers' },
      { value: 5, label: '5+ Studio Towers (GST Fleet)' },
    ],
  },
  {
    id: 'gs-fleet-enterprise',
    name: 'GS-Fleet Enterprise',
    shortName: 'GS-Fleet Enterprise (5+)',
    category: 'Office & CAD Fleet',
    badgeText: 'OFFICE & CAD FLEET (5+ UNITS)',
    badgeStyle: 'ink',
    cardTheme: 'signal',
    priceCtaColor: 'ink',
    basePriceInr: 108000,
    buildTime: '3-day dispatch',
    summarySpecs: 'Core Ultra 7 · 32GB DDR5 · GST Invoice Included',
    catalogueSpecs:
      'Core Ultra 7 265K · 32GB DDR5 · 1TB NVMe · GST Tax Invoice & 3-yr warranty',
    image: IMAGES.fleet,
    imageAlt: 'GS-Fleet Enterprise Desktops',
    acousticFloor: '25.5 dBA',
    maxGpuTemp: '61°C',
    powerSupply: '650W Gold',
    defaultCtaLabel: 'Fleet Quote via Gmail',
    bom: [
      { category: 'CPU', name: 'Intel Core Ultra 7 265K (20-Core)', priceInr: 36500 },
      { category: 'GPU', name: 'NVIDIA RTX A1000 / Workstation Graphics', priceInr: 34000 },
      { category: 'RAM', name: '32GB DDR5-5600 Dual-Channel Kit', priceInr: 9500 },
      { category: 'SSD', name: '1TB PCIe 4.0 Enterprise NVMe SSD', priceInr: 7500 },
      { category: 'FLEET', name: 'Compact Chassis, Win11 Pro, GST & 3-Yr Onsite', priceInr: 20500 },
    ],
    memoryOptions: [
      { label: '32GB DDR5-5600 (Included)', shortLabel: '32GB DDR5 (Included)', priceDelta: 0 },
      { label: '64GB DDR5-5600 (+₹9,500)', shortLabel: '64GB DDR5 (+₹9,500)', priceDelta: 9500 },
    ],
    storageOptions: [
      { label: '1TB Enterprise NVMe (Included)', shortLabel: '1TB NVMe (Included)', priceDelta: 0 },
      { label: '2TB Enterprise NVMe (+₹7,500)', shortLabel: '2TB NVMe (+₹7,500)', priceDelta: 7500 },
    ],
    qtyOptions: [
      { value: 5, label: '5 Workstations (Fleet Minimum)' },
      { value: 10, label: '10 Workstations (GST Fleet)' },
      { value: 20, label: '20 Workstations (Studio Rollout)' },
    ],
  },

  // Expanded 8 Studio Builds
  {
    id: 'gs-tensor-dual-4090',
    name: 'GS-Tensor Dual 4090',
    shortName: 'GS-Tensor Dual 4090',
    category: 'AI & Deep Learning',
    badgeText: '48GB VRAM · LOCAL LLM',
    badgeStyle: 'volt',
    cardTheme: 'cream',
    priceCtaColor: 'plum',
    basePriceInr: 565000,
    buildTime: '6-day build',
    summarySpecs: 'Threadripper 7970X · 2× RTX 4090 48GB · 256GB ECC',
    catalogueSpecs:
      'Threadripper 7970X (32-Core) · Dual RTX 4090 (48GB VRAM) · 256GB ECC DDR5 · 1600W Ti',
    image: IMAGES.whiteWorkstation,
    imageAlt: 'GS-Tensor Dual 4090 chalk-white brushed aluminum dual-GPU AI workstation',
    acousticFloor: '33.8 dBA',
    maxGpuTemp: '71°C',
    powerSupply: '1600W Ti',
    defaultCtaLabel: 'Configure & Quote',
    bom: [
      { category: 'CPU', name: 'AMD Ryzen Threadripper 7970X (32-Core)', priceInr: 189000 },
      { category: 'GPU', name: '2× NVIDIA GeForce RTX 4090 24GB (48GB Total)', priceInr: 284000 },
      { category: 'RAM', name: '256GB Kingston FURY DDR5-5600 ECC', priceInr: 68000 },
      { category: 'SSD', name: '4TB Solidigm P44 Pro PCIe 4.0 NVMe', priceInr: 24000 },
    ],
    memoryOptions: [
      { label: '256GB DDR5-5600 ECC (Included)', shortLabel: '256GB ECC (Included)', priceDelta: 0 },
      { label: '512GB DDR5-5600 ECC (+₹68,000)', shortLabel: '512GB ECC (+₹68,000)', priceDelta: 68000 },
    ],
    storageOptions: [
      { label: '4TB Gen4 NVMe (Included)', shortLabel: '4TB Gen4 NVMe (Included)', priceDelta: 0 },
      { label: '8TB Gen4 RAID Array (+₹28,000)', shortLabel: '8TB RAID (+₹28,000)', priceDelta: 28000 },
    ],
    qtyOptions: [
      { value: 1, label: '1 AI Node' },
      { value: 2, label: '2 AI Nodes' },
      { value: 4, label: '4-Node Lab Cluster' },
    ],
  },
  {
    id: 'gs-inference-mini-24g',
    name: 'GS-Inference Mini 24G',
    shortName: 'GS-Inference Mini',
    category: 'AI & Deep Learning',
    badgeText: 'DESK AI & RAG NODE',
    badgeStyle: 'plum',
    cardTheme: 'cream',
    priceCtaColor: 'plum',
    basePriceInr: 248000,
    buildTime: '4-day build',
    summarySpecs: 'Core Ultra 7 · RTX 4090 24GB · 64GB DDR5',
    catalogueSpecs:
      'Core Ultra 7 265K · RTX 4090 24GB · 64GB DDR5 · 2TB NVMe · Compact lab footprint',
    image: IMAGES.sffCube,
    imageAlt: 'GS-Inference Mini 24G anodized titanium small form factor AI desktop cube',
    acousticFloor: '29.6 dBA',
    maxGpuTemp: '68°C',
    powerSupply: '1000W Gold',
    defaultCtaLabel: 'Configure & Quote',
    bom: [
      { category: 'CPU', name: 'Intel Core Ultra 7 265K (20-Core)', priceInr: 36500 },
      { category: 'GPU', name: 'NVIDIA GeForce RTX 4090 24GB GDDR6X', priceInr: 142000 },
      { category: 'RAM', name: '64GB DDR5-6000 Dual-Channel Kit', priceInr: 16500 },
      { category: 'SSD', name: '2TB PCIe 4.0 NVMe SSD', priceInr: 14500 },
      { category: 'CHASSIS', name: 'Perforated Steel Case, 1000W PSU & Tuning', priceInr: 38500 },
    ],
    memoryOptions: [
      { label: '64GB DDR5-6000 (Included)', shortLabel: '64GB DDR5 (Included)', priceDelta: 0 },
      { label: '128GB DDR5-5600 (+₹22,000)', shortLabel: '128GB DDR5 (+₹22,000)', priceDelta: 22000 },
    ],
    storageOptions: [
      { label: '2TB Gen4 NVMe (Included)', shortLabel: '2TB NVMe (Included)', priceDelta: 0 },
      { label: '4TB Gen4 NVMe (+₹17,500)', shortLabel: '4TB NVMe (+₹17,500)', priceDelta: 17500 },
    ],
    qtyOptions: [
      { value: 1, label: '1 Inference Node' },
      { value: 2, label: '2 Inference Nodes' },
      { value: 5, label: '5+ Nodes (GST Fleet)' },
    ],
  },
  {
    id: 'gs-resolve-6k',
    name: 'GS-Resolve 6K Edit Box',
    shortName: 'GS-Resolve 6K',
    category: 'Creator & 3D',
    badgeText: '6K COLOR & FUSION',
    badgeStyle: 'plum',
    cardTheme: 'cream',
    priceCtaColor: 'plum',
    basePriceInr: 238000,
    buildTime: '4-day build',
    summarySpecs: 'Ryzen 9 9950X · RTX 4080 Super · 96GB DDR5',
    catalogueSpecs:
      'Ryzen 9 9950X · RTX 4080 Super 16GB · 96GB DDR5 · Dual 2TB NVMe Scratch',
    image: IMAGES.creator,
    imageAlt: 'GS-Resolve 6K Edit Box workstation tower',
    acousticFloor: '27.2 dBA',
    maxGpuTemp: '65°C',
    powerSupply: '1000W Gold',
    defaultCtaLabel: 'Configure & Quote',
    bom: [
      { category: 'CPU', name: 'AMD Ryzen 9 9950X (16-Core AM5)', priceInr: 61500 },
      { category: 'GPU', name: 'NVIDIA GeForce RTX 4080 Super 16GB', priceInr: 84500 },
      { category: 'RAM', name: '96GB DDR5-6000 Dual-Channel Kit', priceInr: 29500 },
      { category: 'SSD', name: '2× 2TB PCIe 4.0 NVMe (OS + Scratch)', priceInr: 29000 },
      { category: 'LAB', name: 'Walnut Acoustic Tower, 1000W Gold & Burn-In', priceInr: 33500 },
    ],
    memoryOptions: [
      { label: '96GB DDR5-6000 (Included)', shortLabel: '96GB DDR5 (Included)', priceDelta: 0 },
      { label: '128GB DDR5-5600 (+₹14,000)', shortLabel: '128GB DDR5 (+₹14,000)', priceDelta: 14000 },
    ],
    storageOptions: [
      { label: '4TB Dual-NVMe (Included)', shortLabel: '4TB Dual-NVMe (Included)', priceDelta: 0 },
      { label: '8TB Dual-NVMe (+₹28,500)', shortLabel: '8TB Dual-NVMe (+₹28,500)', priceDelta: 28500 },
    ],
    qtyOptions: [
      { value: 1, label: '1 Edit Suite' },
      { value: 2, label: '2 Edit Suites' },
      { value: 5, label: '5+ Post-House Rigs' },
    ],
  },
  {
    id: 'gs-archviz-pro',
    name: 'GS-ArchViz Threadripper',
    shortName: 'GS-ArchViz Pro',
    category: 'Creator & 3D',
    badgeText: 'UE5 & ARCHVIZ RENDER',
    badgeStyle: 'volt',
    cardTheme: 'cream',
    priceCtaColor: 'plum',
    basePriceInr: 348000,
    buildTime: '5-day build',
    summarySpecs: 'Threadripper 7960X · RTX 4090 · 128GB ECC',
    catalogueSpecs:
      'Threadripper 7960X · RTX 4090 24GB · 128GB ECC · 10GbE LAN · 4TB NVMe',
    image: IMAGES.airflow,
    imageAlt: 'GS-ArchViz Threadripper cooling layout inside workstation chassis',
    acousticFloor: '28.9 dBA',
    maxGpuTemp: '65°C',
    powerSupply: '1200W Pt',
    defaultCtaLabel: 'Configure & Quote',
    bom: [
      { category: 'CPU', name: 'AMD Ryzen Threadripper 7960X (24-Core)', priceInr: 124900 },
      { category: 'GPU', name: 'NVIDIA GeForce RTX 4090 24GB GDDR6X', priceInr: 142000 },
      { category: 'RAM', name: '128GB DDR5-5600 ECC UDIMM', priceInr: 38500 },
      { category: 'SSD', name: '4TB PCIe 4.0 NVMe + 10GbE Networking', priceInr: 29600 },
      { category: 'LAB', name: 'Positive-Pressure Tuning & 3-Yr Warranty', priceInr: 13000 },
    ],
    memoryOptions: [
      { label: '128GB DDR5 ECC (Included)', shortLabel: '128GB ECC (Included)', priceDelta: 0 },
      { label: '256GB DDR5 ECC (+₹35,000)', shortLabel: '256GB ECC (+₹35,000)', priceDelta: 35000 },
    ],
    storageOptions: [
      { label: '4TB Gen4 NVMe (Included)', shortLabel: '4TB NVMe (Included)', priceDelta: 0 },
      { label: '8TB Gen4 RAID (+₹29,500)', shortLabel: '8TB RAID (+₹29,500)', priceDelta: 29500 },
    ],
    qtyOptions: [
      { value: 1, label: '1 ArchViz Rig' },
      { value: 2, label: '2 ArchViz Rigs' },
      { value: 5, label: '5+ Studio Rigs' },
    ],
  },
  {
    id: 'gs-vector-4070tis',
    name: 'GS-Vector 4070TiS Airflow',
    shortName: 'GS-Vector 4070TiS',
    category: 'Gaming & Esports',
    badgeText: '1440P HIGH-VALUE',
    badgeStyle: 'coral',
    cardTheme: 'cream',
    priceCtaColor: 'coral',
    basePriceInr: 158000,
    buildTime: '3-day build',
    summarySpecs: 'Ryzen 7 9800X3D · RTX 4070 Ti Super · 32GB DDR5',
    catalogueSpecs:
      'Ryzen 7 9800X3D · RTX 4070 Ti Super 16GB · 32GB DDR5-6000 · 2TB NVMe',
    image: IMAGES.gaming,
    imageAlt: 'GS-Vector 4070TiS Airflow compact gaming PC',
    acousticFloor: '28.1 dBA',
    maxGpuTemp: '63°C',
    powerSupply: '750W Gold',
    defaultCtaLabel: 'Configure & Quote',
    bom: [
      { category: 'CPU', name: 'AMD Ryzen 7 9800X3D (8-Core AM5)', priceInr: 39900 },
      { category: 'GPU', name: 'NVIDIA GeForce RTX 4070 Ti Super 16GB', priceInr: 72500 },
      { category: 'RAM', name: '32GB DDR5-6000 CL30 EXPO', priceInr: 10200 },
      { category: 'SSD', name: '2TB PCIe 4.0 NVMe SSD', priceInr: 13400 },
      { category: 'CHASSIS', name: 'High-Airflow Mesh Case, 750W Gold & Cooling', priceInr: 22000 },
    ],
    memoryOptions: [
      { label: '32GB DDR5-6000 (Included)', shortLabel: '32GB DDR5 (Included)', priceDelta: 0 },
      { label: '64GB DDR5-6000 (+₹8,500)', shortLabel: '64GB DDR5 (+₹8,500)', priceDelta: 8500 },
    ],
    storageOptions: [
      { label: '2TB Gen4 NVMe (Included)', shortLabel: '2TB NVMe (Included)', priceDelta: 0 },
      { label: '4TB Gen4 NVMe (+₹16,500)', shortLabel: '4TB NVMe (+₹16,500)', priceDelta: 16500 },
    ],
    qtyOptions: [
      { value: 1, label: '1 Gaming Rig' },
      { value: 2, label: '2 Gaming Rigs' },
      { value: 5, label: '5+ Esports Arena Rigs' },
    ],
  },
  {
    id: 'gs-frame-4090',
    name: 'GS-Frame 4090 Flagship',
    shortName: 'GS-Frame 4090',
    category: 'Gaming & Esports',
    badgeText: '4K 144HZ ULTRA',
    badgeStyle: 'coral',
    cardTheme: 'cream',
    priceCtaColor: 'coral',
    basePriceInr: 298000,
    buildTime: '4-day build',
    summarySpecs: 'Ryzen 7 9800X3D · RTX 4090 24GB · 64GB DDR5',
    catalogueSpecs:
      'Ryzen 7 9800X3D · RTX 4090 24GB · 64GB DDR5-6000 CL30 · 4TB NVMe · 360mm AIO',
    image: IMAGES.flagship,
    imageAlt: 'GS-Frame 4090 Flagship 4K gaming workstation',
    acousticFloor: '29.0 dBA',
    maxGpuTemp: '64°C',
    powerSupply: '1000W Pt',
    defaultCtaLabel: 'Configure & Quote',
    bom: [
      { category: 'CPU', name: 'AMD Ryzen 7 9800X3D (8-Core AM5)', priceInr: 39900 },
      { category: 'GPU', name: 'NVIDIA GeForce RTX 4090 24GB GDDR6X', priceInr: 142000 },
      { category: 'RAM', name: '64GB G.Skill Flare X5 DDR5-6000 CL30', priceInr: 16500 },
      { category: 'SSD', name: '4TB Samsung 990 Pro PCIe 4.0 NVMe', priceInr: 31500 },
      { category: 'LAB', name: '360mm Cooling, 1000W Pt & Custom Tuning', priceInr: 68100 },
    ],
    memoryOptions: [
      { label: '64GB DDR5-6000 CL30 (Included)', shortLabel: '64GB DDR5 (Included)', priceDelta: 0 },
      { label: '96GB DDR5-6000 CL30 (+₹18,000)', shortLabel: '96GB DDR5 (+₹18,000)', priceDelta: 18000 },
    ],
    storageOptions: [
      { label: '4TB Gen4 NVMe (Included)', shortLabel: '4TB NVMe (Included)', priceDelta: 0 },
      { label: '8TB Dual-NVMe (+₹28,500)', shortLabel: '8TB Dual-NVMe (+₹28,500)', priceDelta: 28500 },
    ],
    qtyOptions: [
      { value: 1, label: '1 Gaming Rig' },
      { value: 2, label: '2 Gaming Rigs' },
    ],
  },
  {
    id: 'gs-cad-pro-sff',
    name: 'GS-CAD Pro SFF',
    shortName: 'GS-CAD Pro SFF',
    category: 'Office & CAD Fleet',
    badgeText: 'AUTOCAD & SOLIDWORKS',
    badgeStyle: 'ink',
    cardTheme: 'signal',
    priceCtaColor: 'ink',
    basePriceInr: 138000,
    buildTime: '3-day dispatch',
    summarySpecs: 'Core Ultra 7 · RTX A2000 · 64GB DDR5',
    catalogueSpecs:
      'Core Ultra 7 265K · RTX A2000 12GB · 64GB DDR5 · 2TB NVMe · ISV-ready GST invoice',
    image: IMAGES.fleet,
    imageAlt: 'GS-CAD Pro SFF compact CAD workstation fleet',
    acousticFloor: '25.8 dBA',
    maxGpuTemp: '62°C',
    powerSupply: '650W Gold',
    defaultCtaLabel: 'Fleet Quote via Gmail',
    bom: [
      { category: 'CPU', name: 'Intel Core Ultra 7 265K (20-Core)', priceInr: 36500 },
      { category: 'GPU', name: 'NVIDIA RTX A2000 12GB ECC Workstation', priceInr: 49000 },
      { category: 'RAM', name: '64GB DDR5-5600 Dual-Channel Kit', priceInr: 16500 },
      { category: 'SSD', name: '2TB Enterprise PCIe 4.0 NVMe', priceInr: 14500 },
      { category: 'FLEET', name: 'SFF Case, Win11 Pro, GST & 3-Yr Support', priceInr: 21500 },
    ],
    memoryOptions: [
      { label: '64GB DDR5-5600 (Included)', shortLabel: '64GB DDR5 (Included)', priceDelta: 0 },
      { label: '128GB DDR5-5600 (+₹21,000)', shortLabel: '128GB DDR5 (+₹21,000)', priceDelta: 21000 },
    ],
    storageOptions: [
      { label: '2TB Enterprise NVMe (Included)', shortLabel: '2TB NVMe (Included)', priceDelta: 0 },
      { label: '4TB Enterprise NVMe (+₹17,000)', shortLabel: '4TB NVMe (+₹17,000)', priceDelta: 17000 },
    ],
    qtyOptions: [
      { value: 1, label: '1 CAD Seat' },
      { value: 5, label: '5 CAD Seats (GST Fleet)' },
      { value: 10, label: '10 CAD Seats (Studio Rollout)' },
    ],
  },
  {
    id: 'gs-dev-compile',
    name: 'GS-Dev Compile Box',
    shortName: 'GS-Dev Compile Box',
    category: 'Office & CAD Fleet',
    badgeText: 'LINUX & C++ BUILDS',
    badgeStyle: 'ink',
    cardTheme: 'cream',
    priceCtaColor: 'ink',
    basePriceInr: 149000,
    buildTime: '3-day build',
    summarySpecs: 'Ryzen 9 9950X · 64GB DDR5 · Dual 2TB NVMe',
    catalogueSpecs:
      'Ryzen 9 9950X (16-Core) · 64GB DDR5-6000 · Dual 2TB Gen4 NVMe · Silent 25 dBA',
    image: IMAGES.airflow,
    imageAlt: 'GS-Dev Compile Box silent developer workstation',
    acousticFloor: '24.9 dBA',
    maxGpuTemp: '58°C',
    powerSupply: '750W Gold',
    defaultCtaLabel: 'Configure & Quote',
    bom: [
      { category: 'CPU', name: 'AMD Ryzen 9 9950X (16-Core AM5)', priceInr: 61500 },
      { category: 'RAM', name: '64GB G.Skill Flare X5 DDR5-6000 CL30', priceInr: 16500 },
      { category: 'SSD', name: '2× 2TB PCIe 4.0 NVMe (OS + Docker/Build)', priceInr: 29000 },
      { category: 'BOARD', name: 'B850 Creator Board + Dual 2.5GbE LAN', priceInr: 21500 },
      { category: 'LAB', name: 'Quiet Air Tower, 750W Gold & Ubuntu/Win11', priceInr: 20500 },
    ],
    memoryOptions: [
      { label: '64GB DDR5-6000 (Included)', shortLabel: '64GB DDR5 (Included)', priceDelta: 0 },
      { label: '128GB DDR5-5600 (+₹22,000)', shortLabel: '128GB DDR5 (+₹22,000)', priceDelta: 22000 },
    ],
    storageOptions: [
      { label: '4TB Dual-NVMe (Included)', shortLabel: '4TB Dual-NVMe (Included)', priceDelta: 0 },
      { label: '8TB Dual-NVMe (+₹28,000)', shortLabel: '8TB Dual-NVMe (+₹28,000)', priceDelta: 28000 },
    ],
    qtyOptions: [
      { value: 1, label: '1 Dev Machine' },
      { value: 5, label: '5 Dev Seats (GST Fleet)' },
      { value: 10, label: '10 Dev Seats (Team Fleet)' },
    ],
  },
];

export const HARDWARE_PARTS: HardwarePart[] = [
  // Original 4 Parts (IDs preserved)
  {
    id: 'rtx-4080s',
    category: 'GPU',
    model: 'NVIDIA GeForce RTX 4080 Super 16GB',
    shortName: 'NVIDIA RTX 4080 Super',
    specNote: '16GB GDDR6X · 736 GB/s',
    availability: 'In Stock (2 days)',
    priceInr: 84500,
    defaultChecked: true,
  },
  {
    id: 'ryzen-9800x3d',
    category: 'CPU',
    model: 'AMD Ryzen 7 9800X3D (8-Core AM5)',
    shortName: 'AMD Ryzen 7 9800X3D',
    specNote: '96MB 3D V-Cache · 120W TDP',
    availability: 'In Stock (1 day)',
    priceInr: 39900,
    defaultChecked: true,
  },
  {
    id: 'proart-x870e',
    category: 'Motherboard',
    model: 'ASUS ProArt X870E-Creator WiFi',
    shortName: 'ASUS ProArt X870E-Creator',
    specNote: '10GbE LAN · Dual USB4',
    availability: '3–4 days',
    priceInr: 38500,
    defaultChecked: false,
  },
  {
    id: 'gskill-64gb',
    category: 'Memory',
    model: 'G.Skill Flare X5 64GB DDR5-6000 CL30',
    shortName: 'G.Skill Flare X5 64GB DDR5',
    specNote: '2×32GB · AMD EXPO',
    availability: 'In Stock (1 day)',
    priceInr: 16500,
    defaultChecked: false,
  },

  // Expanded 16 Parts across all 8 categories
  {
    id: 'rtx-4090-24g',
    category: 'GPU',
    model: 'NVIDIA GeForce RTX 4090 24GB GDDR6X',
    shortName: 'NVIDIA RTX 4090 24GB',
    specNote: '24GB GDDR6X · 1,008 GB/s',
    availability: 'In Stock (2–3 days)',
    priceInr: 142000,
    defaultChecked: false,
  },
  {
    id: 'rtx-4070tis-16g',
    category: 'GPU',
    model: 'NVIDIA GeForce RTX 4070 Ti Super 16GB',
    shortName: 'RTX 4070 Ti Super 16GB',
    specNote: '16GB GDDR6X · 285W TDP',
    availability: 'In Stock (1 day)',
    priceInr: 72500,
    defaultChecked: false,
  },
  {
    id: 'rtx-a2000-12g',
    category: 'GPU',
    model: 'NVIDIA RTX A2000 12GB Workstation ECC',
    shortName: 'NVIDIA RTX A2000 12GB',
    specNote: 'Low-Profile · CAD ISV Certified',
    availability: '3–5 days',
    priceInr: 49000,
    defaultChecked: false,
  },
  {
    id: 'tr-7960x',
    category: 'CPU',
    model: 'AMD Ryzen Threadripper 7960X (24-Core sTR5)',
    shortName: 'Threadripper 7960X',
    specNote: '48 Threads · Quad-Channel DDR5',
    availability: '4–5 days',
    priceInr: 124900,
    defaultChecked: false,
  },
  {
    id: 'ryzen-9950x',
    category: 'CPU',
    model: 'AMD Ryzen 9 9950X (16-Core AM5)',
    shortName: 'AMD Ryzen 9 9950X',
    specNote: '32 Threads · Up to 5.7 GHz',
    availability: 'In Stock (2 days)',
    priceInr: 61500,
    defaultChecked: false,
  },
  {
    id: 'ultra-7-265k',
    category: 'CPU',
    model: 'Intel Core Ultra 7 265K (20-Core LGA1851)',
    shortName: 'Intel Core Ultra 7 265K',
    specNote: 'QuickSync · Enterprise Fleet',
    availability: 'In Stock (1 day)',
    priceInr: 36500,
    defaultChecked: false,
  },
  {
    id: 'trx50-aero-d',
    category: 'Motherboard',
    model: 'Gigabyte TRX50 AERO D (sTR5 Workstation)',
    shortName: 'Gigabyte TRX50 AERO D',
    specNote: 'Quad-Ch DDR5 · Dual 10GbE',
    availability: '5–6 days',
    priceInr: 58500,
    defaultChecked: false,
  },
  {
    id: 'msi-b850-tomahawk',
    category: 'Motherboard',
    model: 'MSI MAG B850 Tomahawk WiFi 7',
    shortName: 'MSI B850 Tomahawk',
    specNote: 'PCIe 5.0 M.2 · 5GbE LAN',
    availability: 'In Stock (1 day)',
    priceInr: 22900,
    defaultChecked: false,
  },
  {
    id: 'kingston-128gb-ecc',
    category: 'Memory',
    model: 'Kingston FURY 128GB DDR5-5600 ECC Kit',
    shortName: 'Kingston 128GB DDR5 ECC',
    specNote: '4×32GB · RDIMM Workstation',
    availability: '3–4 days',
    priceInr: 36500,
    defaultChecked: false,
  },
  {
    id: 'corsair-96gb-ddr5',
    category: 'Memory',
    model: 'Corsair Vengeance 96GB DDR5-6000 CL30',
    shortName: 'Corsair 96GB DDR5-6000',
    specNote: '2×48GB · Dual-Channel High-Density',
    availability: 'In Stock (2 days)',
    priceInr: 29500,
    defaultChecked: false,
  },
  {
    id: 'solidigm-2tb-p44',
    category: 'Storage',
    model: 'Solidigm P44 Pro 2TB PCIe 4.0 NVMe SSD',
    shortName: 'Solidigm P44 Pro 2TB',
    specNote: '7,000 MB/s Read · DRAM Cache',
    availability: 'In Stock (1 day)',
    priceInr: 13600,
    defaultChecked: false,
  },
  {
    id: 'samsung-990pro-4tb',
    category: 'Storage',
    model: 'Samsung 990 Pro 4TB PCIe 4.0 NVMe SSD',
    shortName: 'Samsung 990 Pro 4TB',
    specNote: '7,450 MB/s Read · 2400 TBW',
    availability: 'In Stock (2 days)',
    priceInr: 31500,
    defaultChecked: false,
  },
  {
    id: 'noctua-nhd15-g2',
    category: 'Cooling',
    model: 'Noctua NH-D15 G2 Dual-Tower Air Cooler',
    shortName: 'Noctua NH-D15 G2',
    specNote: 'Sub-25 dBA · Zero Pump Failure Risk',
    availability: 'In Stock (2 days)',
    priceInr: 12900,
    defaultChecked: false,
  },
  {
    id: 'arctic-lf3-360',
    category: 'Cooling',
    model: 'Arctic Liquid Freezer III 360mm AIO',
    shortName: 'Arctic LF III 360mm',
    specNote: 'VRM Fan · 38mm Thick Radiator',
    availability: 'In Stock (1 day)',
    priceInr: 10800,
    defaultChecked: false,
  },
  {
    id: 'seasonic-1200w-pt',
    category: 'PSU',
    model: 'Seasonic Vertex PX-1200 1200W Platinum ATX 3.1',
    shortName: 'Seasonic 1200W Platinum',
    specNote: 'Native 12V-2x6 · 12-Yr Warranty',
    availability: 'In Stock (2 days)',
    priceInr: 24500,
    defaultChecked: false,
  },
  {
    id: 'fractal-north-xl',
    category: 'Chassis',
    model: 'Fractal Design North XL Walnut Mesh',
    shortName: 'Fractal North XL Mesh',
    specNote: 'Walnut Slats · 3×140mm Front Intake',
    availability: '3–4 days',
    priceInr: 16800,
    defaultChecked: false,
  },
];

export const LAB_GUIDES: LabGuide[] = [
  {
    id: 'positive-pressure-airflow',
    kicker: 'LAB JOURNAL · 6 MIN READ',
    readTime: '6 min read',
    title: 'Positive-Pressure Airflow: Dropping GPU Hotspots by 7°C in Indian Summers',
    shortTitle: 'Positive-Pressure Airflow',
    summary:
      'How we tune intake-to-exhaust ratios, fine dust filtration, and custom PWM curves for 36°C ambient rooms in Mumbai, Bengaluru, and Delhi.',
    image: IMAGES.airflow,
    imageAlt:
      'Close-up of matte black PC cooling fan and brushed aluminum CPU heatsink inside a positive-pressure workstation chassis',
    highlightMetric: '−7°C',
    highlightLabel: 'GPU hotspot delta',
    publishedDate: 'May 2026',
    publishedIsoDate: '2026-05-14',
    sections: [
      {
        heading: 'Why Standard Case Curves Struggle Above 32°C Ambient',
        body: 'Most factory fan curves assume a 22°C European test bench. Inside an Indian apartment or studio edit bay where ambient temperatures regularly reach 32–36°C, negative-pressure setups pull unfiltered warm air through PCIe bracket gaps and choke GPU memory junctions.',
      },
      {
        heading: 'Balancing 3×140mm Filtered Intake Against 1×120mm Exhaust',
        body: 'By maintaining a gentle positive static pressure inside the chassis, cool filtered air bathes the GPU shroud continuously while forcing warm stagnant air out past the VRM heatsinks. In our 24-hour burn-in chamber, this configuration dropped RTX 4090 hotspot readings from 81°C to 74°C at an identical 29 dBA acoustic floor.',
      },
      {
        heading: 'Maintenance Cadence for Monsoon & Dry Seasons',
        body: 'Fine nylon front filters should be brushed every 6 weeks during dry months. Because every seam runs under positive pressure, internal radiator fins stay remarkably free of lint for 12 to 18 months between deep cleans.',
      },
    ],
    keyTakeaways: [
      'Target 1.3× to 1.5× intake CFM relative to active exhaust fans.',
      'Set GPU intake fan ramp using a 3-second hysteresis delay to stop audible surging.',
      'Always use removable magnetic mesh over perforated steel—avoid foam pads that restrict static pressure.',
    ],
    faqs: [
      {
        question: 'Does positive-pressure airflow lower GPU temperatures in hot rooms?',
        answer:
          'Yes. Supplying 1.3× to 1.5× more filtered intake airflow than exhaust prevents warm stagnant air from recirculating around the GPU shroud. In our 24-hour burn-in chamber simulating Indian summer ambients, this lowered RTX 4090 hotspot readings by 7°C without raising acoustic noise.',
      },
      {
        question: 'How often should I clean PC dust filters in Indian climates?',
        answer:
          'Brush removable nylon mesh intake filters every 6 weeks during dry months and every 10 weeks during monsoon season. With positive pressure keeping unfiltered dust out of chassis seams, internal heatsinks typically need deep cleaning only once every 12 to 18 months.',
      },
    ],
  },
  {
    id: 'acoustic-floor-edit-bays',
    kicker: 'ACOUSTICS · 4 MIN READ',
    readTime: '4 min read',
    title: 'Sub-28 dBA Color-Grading Towers Without Thermal Throttling',
    shortTitle: 'Sub-28 dBA Creator Towers',
    summary:
      'Selecting high-torque 140mm impellers, decoupled rubber mounts, and dual-chamber routing for open-back headphone mixing rooms.',
    image: IMAGES.creator,
    imageAlt:
      'Brushed dark slate aluminum creator PC tower with walnut front slats beside open-back studio headphones',
    highlightMetric: '26.8 dBA',
    highlightLabel: 'Measured at 1 meter',
    publishedDate: 'April 2026',
    publishedIsoDate: '2026-04-18',
    sections: [
      {
        heading: 'Separating Pitch from Loudness',
        body: 'Audible annoyance in quiet grading suites comes less from raw decibels and more from high-frequency bearing whine or turbulent blade pass noise against stamped metal grilles. We strip restrictive front cutouts and run oversized fans at 750–900 RPM under full DaVinci Resolve exports.',
      },
      {
        heading: 'Undervolting the GPU Memory Bus',
        body: 'A conservative 0.95V curve lock on modern Ada Lovelace cards retains 98.5% of rendering throughput while trimming nearly 65W of waste heat—directly removing 400 RPM from your bottom intake fans.',
      },
    ],
    keyTakeaways: [
      'Eliminate small 92mm fans in favor of 140mm low-RPM static pressure units.',
      'Isolate mechanical HDD cages completely or move scratch arrays strictly to NVMe.',
    ],
    faqs: [
      {
        question: 'Can an RTX 4090 creator workstation run quieter than 28 dBA under load?',
        answer:
          'Yes. Pairing large 140mm low-RPM static-pressure fans with an unobstructed front grille and a gentle 0.95V GPU undervolt trims roughly 65W of waste heat while keeping 98.5% render throughput, bringing sustained load noise down to 26.8 dBA at 1 meter.',
      },
    ],
  },
  {
    id: 'ups-headroom-multi-gpu',
    kicker: 'POWER DESIGN · 5 MIN READ',
    readTime: '5 min read',
    title: 'Sizing Pure Sine-Wave UPS & PSU Headroom for Local AI Rigs',
    shortTitle: 'UPS & PSU Sizing for AI',
    summary:
      'Protecting 1200W Platinum power supplies from micro-outages and transient GPU spikes during multi-hour LoRA training runs.',
    image: IMAGES.flagship,
    imageAlt:
      'Flagship GS-Studio X99 workstation showing neatly routed braided PSU cables and RTX GPU on a pale stone desk',
    highlightMetric: '1200W Pt',
    highlightLabel: 'Recommended baseline',
    publishedDate: 'March 2026',
    publishedIsoDate: '2026-03-22',
    sections: [
      {
        heading: 'Handling Millisecond Transient Spikes',
        body: 'When a workstation transitions from prompt ingestion to full tensor load, transient spikes can briefly draw 1.6× rated TDP for under 2 milliseconds. ATX 3.1 Platinum supplies handle 200% excursions cleanly without tripping over-current protection.',
      },
      {
        heading: 'Line-Interactive vs Online Double-Conversion UPS',
        body: 'For city grids with frequent voltage dips or diesel generator switchovers, an online pure sine-wave UPS rated at 2000VA+ guarantees zero transfer delay during long PyTorch checkpoints.',
      },
    ],
    keyTakeaways: [
      'Budget at least 30% continuous wattage overhead above combined CPU + GPU TDP.',
      'Use separate dedicated PCIe 12V-2x6 cables from the PSU—never daisy-chain dual connectors.',
    ],
    faqs: [
      {
        question: 'What size UPS do I need for a 1200W local AI workstation?',
        answer:
          'Choose at least a 2000VA online double-conversion pure sine-wave UPS for a single-RTX-4090 workstation with a 1200W Platinum PSU. Online topology removes transfer delay during generator switchovers and absorbs transient GPU power spikes cleanly.',
      },
    ],
  },
  {
    id: 'gst-fleet-standardization',
    kicker: 'ENTERPRISE · 4 MIN READ',
    readTime: '4 min read',
    title: 'Standardizing a 10–20 Seat CAD Office With Spare-Part Parity',
    shortTitle: 'GST CAD Fleet Standardization',
    summary:
      'How identical motherboards, ECC memory kits, and GST tax invoicing cut studio downtime from four days to under thirty minutes.',
    image: IMAGES.fleet,
    imageAlt:
      'Three identical minimalist matte black GS-Fleet Enterprise desktop PCs aligned on a pale concrete studio counter',
    highlightMetric: '3 Years',
    highlightLabel: 'Unified warranty coverage',
    publishedDate: 'February 2026',
    publishedIsoDate: '2026-02-11',
    sections: [
      {
        heading: 'One Image, Zero Driver Drift',
        body: 'When every workstation across an architecture or CAD floor shares the exact same chipset, NVMe controller, and NIC, IT teams can push a single validated golden image and swap failed boot drives instantaneously.',
      },
      {
        heading: 'Transparent HSN & GST Documentation',
        body: 'All GS-Fleet quotes ship with itemized INR pricing, HSN codes, and full GST input-tax credit invoices—ready for direct NEFT or RTGS settlement.',
      },
    ],
    keyTakeaways: [
      'Standardize PSU and RAM SKUs across every desk to simplify cold-spare stocking.',
      'Keep one pre-imaged NVMe drive on the shelf per 10 active workstations.',
    ],
    faqs: [
      {
        question: 'Do fleet PC orders include GST invoices with HSN codes?',
        answer:
          'Yes. Every GS-Fleet Enterprise quotation of 5 or more workstations ships with itemized INR pricing, hardware HSN codes, and full GST tax invoicing eligible for business input-tax credit via NEFT or RTGS transfer.',
      },
    ],
  },
];

export const WORKLOAD_OPTIONS = [
  'Gaming & 1440p High-Refresh',
  '4K Video Editing & 3D Rendering',
  'Local AI / LLM Training',
  'Office / CAD Fleet (5+ Units)',
];

export const BUDGET_OPTIONS = [
  '₹1,00,000 – ₹1,50,000',
  '₹1,50,000 – ₹2,50,000',
  '₹2,50,000 – ₹4,00,000',
  '₹4,00,000+ (Enterprise / Multi-GPU)',
];

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function buildGmailUrl(subject: string, body: string): string {
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    STUDIO_CONTACT.email
  )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function buildSmsUrl(body: string): string {
  return `sms:${STUDIO_CONTACT.phoneRaw}?&body=${encodeURIComponent(body)}`;
}
