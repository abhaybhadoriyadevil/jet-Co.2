import logoAsset from '../../Logo.png';
import heroImageAsset from '../../assets/images/Luxury Diffuser in a Serene Interior.png';
import jetCoAromaAsset from '../../assets/images/Jet Co. Aromatherapy Oil Collection.png';
import jetCoEssentialAsset from '../../assets/images/Jet Co. Essential Oil Collection.png';
import jetCoLavenderAsset from '../../assets/images/Jet Co. Lavender Essential Oil Ad.png';
import r1Asset from '../../assets/images/r1.jpg';
import r2Asset from '../../assets/images/r2.jpg';
import r3Asset from '../../assets/images/r3.jpg';
import r4Asset from '../../assets/images/r4.jpg';
import r5Asset from '../../assets/images/r5.jpg';
import r6Asset from '../../assets/images/r6.jpg';
import r7Asset from '../../assets/images/r7.jpg';
import r8Asset from '../../assets/images/r8.jpg';
import aromaA316 from '../../assets/Aroma Diffusers & Scent Systems _ Chiyang/imgi_6_A316_(1).png';
import aromaA316Hover from '../../assets/Aroma Diffusers & Scent Systems _ Chiyang/imgi_7_A316_(4).png';

export const LOGO_URL = logoAsset;

export const HERO_IMAGE_URL = heroImageAsset;

export const NOZZLE_IMAGE_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrC7761lHbFri7NDjSAdEN1SwKCMeCo4Bvahety-h70aRCtKkL0y3Z3aRKc0Jv3fDEj0wAXm_ci4FGmeUAWxkSez7crkGAUxjZEP6os9Fw0msmAMhM2YuMOCTR92LfoIH522AxON6X9MfsFjvvN1-0i0wMC-KMCsqga5RCqXZz41eI0loBWdaPO3_WC6VWfW8kxzRpZL3eke-tVuut2Kpdui7dzzkqB-8Hod5rpcS6hA3sQk4JbhNhpNzVkgBywI';

export const PRODUCTS = [
  {
    id: 'jet-01-silver',
    name: 'Silver Diffuser',
    model: 'JET-01',
    price: 680,
    finish: 'Brushed Architectural Aluminum',
    coverage: '250 m²',
    noise: '28 dB',
    specLine: 'Coverage: 250 m² · 28 dB',
    shortDesc:
      'Brushed architectural aluminum housing engineered for balanced residential and boutique scenting.',
    image: jetCoAromaAsset,
    alt: 'JET-01 Anodized Silver rectangular cold-air aroma diffuser',
    specs: [
      { label: 'Coverage', value: '250 m²' },
      { label: 'Acoustic Level', value: '< 28 dB' },
      { label: 'Reservoir', value: '150 ml Pure Oil' },
      { label: 'Connectivity', value: 'Bluetooth & Wi-Fi' },
    ],
  },
  {
    id: 'jet-02-white',
    name: 'White Diffuser',
    model: 'JET-02',
    price: 640,
    finish: 'Matte Ceramic Alabaster',
    coverage: '180 m²',
    noise: '26 dB',
    specLine: 'Coverage: 180 m² · App Sync',
    shortDesc:
      'Matte ceramic alabaster finish with champagne bronze trim for serene, light-filled living spaces.',
    image: jetCoEssentialAsset,
    alt: 'JET-02 Ceramic Alabaster White rectangular cold-air aroma diffuser',
    specs: [
      { label: 'Coverage', value: '180 m²' },
      { label: 'Acoustic Level', value: '< 26 dB' },
      { label: 'Reservoir', value: '120 ml Pure Oil' },
      { label: 'Connectivity', value: 'App Sync (iOS / Android)' },
    ],
  },
  {
    id: 'jet-03-black',
    name: 'Black Diffuser',
    model: 'JET-03',
    price: 890,
    finish: 'Anodized Obsidian Monolith',
    coverage: '400 m²',
    noise: '28 dB',
    specLine: 'Coverage: 400 m² · HVAC Ready',
    shortDesc:
      'Anodized obsidian monolith built for high-ceiling hotel lobbies, galleries, and flagship retail.',
    image: jetCoLavenderAsset,
    alt: 'JET-03 Obsidian Black rectangular cold-air aroma diffuser',
    specs: [
      { label: 'Coverage', value: '400 m²' },
      { label: 'Acoustic Level', value: '< 28 dB' },
      { label: 'Reservoir', value: '300 ml Commercial' },
      { label: 'Integration', value: 'HVAC & Wi-Fi Ready' },
    ],
  },
];

export const BOTANICAL_OILS = [
  'White Magnolia & Sage',
  'Hinoki & Smoked Cedar',
  'Bergamot & Limestone',
  'Unscented / Hardware Only',
];

export const EXPERIENCE_IMAGES = [
  {
    src: r1Asset,
    alt: 'Sunlit luxury minimalist living room with rectangular silver aroma diffuser',
    className: 'col-span-12 sm:col-span-7 aspect-[4/3]',
  },
  {
    src: r2Asset,
    alt: 'Serene five-star hotel lobby with limestone architecture',
    className: 'col-span-6 sm:col-span-5 aspect-[4/3] sm:aspect-auto',
  },
  {
    src: r3Asset,
    alt: 'Calm modern executive office lounge in natural daylight',
    className: 'col-span-6 sm:col-span-5 aspect-[4/3]',
  },
  {
    src: r4Asset,
    alt: 'Minimalist luxury retail boutique with travertine plinths',
    className: 'col-span-12 sm:col-span-7 aspect-[4/3] sm:aspect-[16/9]',
  },
];

export const TECH_FEATURES = [
  {
    icon: 'blur_on',
    title: 'Advanced Cold-Air Diffusion',
    description: 'Preserves delicate top, heart, and base fragrance notes without heat or water dilution.',
  },
  {
    icon: 'hub',
    title: 'Smart Fragrance Distribution',
    description: 'Sub-micron dry mist stays suspended in air currents for uniform room-to-room balance.',
  },
  {
    icon: 'tune',
    title: 'Adjustable Intensity',
    description: 'Ten-stage precision mist calibration tailored to room volume and personal sensitivity.',
  },
  {
    icon: 'open_in_full',
    title: 'Large-Area Scent Coverage',
    description: 'Single-unit coverage from 180 m² residences up to 400 m² commercial atriums.',
  },
  {
    icon: 'volume_off',
    title: 'Quiet Operation',
    description: 'Acoustic-damped pneumatic chamber operates below 28 dB for undisturbed focus and rest.',
  },
  {
    icon: 'schedule',
    title: 'Intelligent Scheduling',
    description: 'Automated daily cycles via Bluetooth and Wi-Fi align scenting with operating hours.',
  },
];

export const APPLICATIONS = [
  {
    title: 'Luxury Hotels',
    description: 'Memorable lobby arrivals and serene suite turn-down rituals.',
    image: r5Asset,
    alt: 'Luxury hotel lobby interior',
  },
  {
    title: 'Corporate Offices',
    description: 'Crisp botanical compositions that elevate clarity and calm.',
    image: r6Asset,
    alt: 'Corporate executive office interior',
  },
  {
    title: 'Retail Stores',
    description: 'Signature scent architecture that deepens dwell time and recall.',
    image: r7Asset,
    alt: 'Luxury retail store interior',
  },
  {
    title: 'Homes & Residences',
    description: 'Effortless daily fragrance rituals tailored to private architecture.',
    image: r8Asset,
    alt: 'Modern home residence interior',
  },
];

export const STANDARDS = [
  {
    title: 'Premium Fragrance Experience',
    description: 'IFRA-certified botanical compositions formulated in Grasse.',
  },
  {
    title: 'Advanced Diffusion Technology',
    description: 'Waterless cold-air atomization preserves pure aromatic fidelity.',
  },
  {
    title: 'Elegant Product Design',
    description: 'Architectural rectangular form in brushed silver, alabaster, and obsidian.',
  },
  {
    title: 'Reliable Performance',
    description: 'Continuous-duty pneumatic core backed by a 3-year hardware warranty.',
  },
  {
    title: 'Professional Support',
    description: 'Dedicated olfactory consultants for residential and commercial rollouts.',
  },
];

export const PRODUCT_CATEGORIES = [
  { id: 'commercial', label: 'Commercial Aroma Diffusers' },
  { id: 'oils', label: 'Fragrance & Botanical Oils' },
];

export const ELITE_TOWER_IMAGES = {
  studioFront: aromaA316,
  ambientShowcase: aromaA316Hover,
  interiorScene: heroImageAsset,
  applications: [r2Asset, r6Asset, r7Asset, r1Asset, r4Asset, r8Asset],
};

export const CATALOG_PRODUCTS = [
  {
    id: 'cat-a316',
    slug: 'elite-tower-aroma-diffuser',
    category: 'commercial',
    name: 'Elite Tower Aroma Diffuser',
    model: 'A316-V2.0',
    finish: 'Gold and Black · Glass & Stainless Steel',
    coverage: '900 m² / 2,700 m³',
    specLine: 'Coverage: 900 m² (2,700 m³) · 1,000 ml',
    shortDesc:
      'Premium fragrance diffusion system designed for large commercial and luxury spaces with metallic construction and optional smart IoT control.',
    image: aromaA316,
    hoverImage: aromaA316Hover,
    alt: 'ALSAMA Scent Elite Tower Aroma Diffuser in Gold and Black',
    specs: [
      { label: 'Coverage Area', value: 'Up to 900 m² (~9,700 sq. ft.)' },
      { label: 'Coverage Volume', value: 'Up to 2,700 m³' },
      { label: 'Oil Capacity', value: '1,000 ml' },
      { label: 'IoT Connectivity', value: 'Optional Smart IoT' },
    ],
  },

  // Fragrance & Botanical Oils
  {
    id: 'cat-oil-1',
    category: 'oils',
    name: 'White Magnolia & Sage Oil',
    model: 'OIL-01',
    price: 95,
    finish: 'Pure Botanical Concentrate',
    coverage: '60+ Days',
    noise: 'IFRA Certified',
    specLine: '500 ml · Pure Cold-Air Grade',
    shortDesc: 'Crisp white magnolia petals layered with crushed sage and warm cedarwood.',
    image: jetCoAromaAsset,
    alt: 'White Magnolia and Sage pure botanical diffuser oil',
    specs: [
      { label: 'Volume', value: '500 ml Amber Glass' },
      { label: 'Formulation', value: '100% Waterless Oil' },
      { label: 'Origin', value: 'Grasse Botanicals' },
      { label: 'Compatibility', value: 'All Alsama Scent Units' },
    ],
  },
  {
    id: 'cat-oil-2',
    category: 'oils',
    name: 'Hinoki & Smoked Cedar Oil',
    model: 'OIL-02',
    price: 110,
    finish: 'Reserve Hotel Blend',
    coverage: '60+ Days',
    noise: 'IFRA Certified',
    specLine: '500 ml · Reserve Collection',
    shortDesc: 'Japanese hinoki cypress, dry vetiver, and bergamot rind for serene interiors.',
    image: jetCoEssentialAsset,
    alt: 'Hinoki and Smoked Cedar reserve fragrance oil',
    specs: [
      { label: 'Volume', value: '500 ml Amber Glass' },
      { label: 'Formulation', value: '100% Waterless Oil' },
      { label: 'Notes', value: 'Hinoki · Cedar · Vetiver' },
      { label: 'Compatibility', value: 'All Alsama Scent Units' },
    ],
  },
  {
    id: 'cat-oil-3',
    category: 'oils',
    name: 'Lavender & Limestone Oil',
    model: 'OIL-03',
    price: 105,
    finish: 'Botanical Signature Blend',
    coverage: '60+ Days',
    noise: 'IFRA Certified',
    specLine: '500 ml · Signature Collection',
    shortDesc: 'French highland lavender balanced with crisp bergamot and mineral limestone.',
    image: jetCoLavenderAsset,
    alt: 'Lavender and Limestone signature fragrance oil',
    specs: [
      { label: 'Volume', value: '500 ml Amber Glass' },
      { label: 'Formulation', value: '100% Waterless Oil' },
      { label: 'Notes', value: 'Lavender · Bergamot · Musk' },
      { label: 'Compatibility', value: 'All Alsama Scent Units' },
    ],
  },
];
