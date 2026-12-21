import logoAsset from '../../Logo.png';
import heroImageAsset from '../../assets/images/Luxury Diffuser in a Serene Interior.png';
import bottle1Asset from '../../assets/images/Bottles/Sea Stone Citrus Diffuser Splash.png';
import bottle2Asset from '../../assets/images/Bottles/Alsama New Tea & Thyme Fragrance Bottle.png';
import bottle3Asset from '../../assets/images/Bottles/Sandalwood Aroma Diffuser Bottle.png';
import bottle4Asset from '../../assets/images/Bottles/Spring Bouquet Fragrance Bottle with Magnolia and Pine Cones.png';
import bottle5Asset from '../../assets/images/Bottles/Bergamot Orange Clove Fragrance Bottle.png';
import bottle6Asset from '../../assets/images/Bottles/Delicate Petals Fragrance Bottle Mockup.png';
import bottle7Asset from '../../assets/images/Bottles/Linden Blossom Fragrance Bottle Mockup.png';
import bottle8Asset from '../../assets/images/Bottles/Luxurious Rouge Saffron Diffuser Bottle.png';
import r1Asset from '../../assets/images/r1.jpg';
import r2Asset from '../../assets/images/r2.jpg';
import r3Asset from '../../assets/images/r3.jpg';
import r4Asset from '../../assets/images/r4.jpg';
import r5Asset from '../../assets/images/r5.jpg';
import r6Asset from '../../assets/images/r6.jpg';
import r7Asset from '../../assets/images/r7.jpg';
import r8Asset from '../../assets/images/r8.jpg';
import aromaA316 from '../../assets/images/Smart Black Marble Fragrance Diffuser.png';
import aromaA316Hover from '../../assets/images/Luxury Diffuser in a Serene Interior.png';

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
    image: bottle1Asset,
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
    image: bottle2Asset,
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
    image: bottle3Asset,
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
    name: 'A-H333 Smart HVAC Aroma Diffuser',
    model: 'A-H333',
    finish: 'Black · Glass + Stainless Steel',
    coverage: 'S / M / L · HVAC Ready',
    specLine: '200–1000 mL · Smart App & HVAC',
    shortDesc:
      'Smart HVAC aroma diffuser with waterless diffusion, intelligent scent management, app remote control, and real-time oil monitoring.',
    image: aromaA316,
    hoverImage: aromaA316Hover,
    alt: 'ALSAMA Scent A-H333 Smart HVAC Aroma Diffuser in Black Marble',
    specs: [
      { label: 'Models & Capacity', value: 'S (200 mL) · M (500 mL) · L (1000 mL)' },
      { label: 'Power & Voltage', value: '5.1 W / 8 W / 10.6 W · DC 12V' },
      { label: 'Material', value: 'Glass + Stainless Steel' },
      { label: 'Smart Control', value: 'App, IoT & Real-Time Oil Monitor' },
    ],
  },

  // Fragrance & Botanical Oils (8 Signature 500 ml Bottles)
  {
    id: 'cat-oil-sea-stone',
    category: 'oils',
    name: 'Sea Stone',
    model: 'OIL-01',
    price: 95,
    finish: 'Citrus · Oceanic · Marine Aromatic',
    coverage: '60+ Days',
    noise: 'IFRA Certified',
    specLine: '500 ml · Citrus · Marine Aromatic',
    shortDesc:
      'Crisp citrus zest and pink grapefruit layered over mineral sea stone and cool marine aromatics.',
    image: bottle1Asset,
    alt: 'Alsama Scent Sea Stone 500 ml diffuser essential oil bottle',
    specs: [
      { label: 'Volume', value: '500 ml Amber Glass' },
      { label: 'Formulation', value: '100% Waterless Oil' },
      { label: 'Notes', value: 'Citrus · Oceanic · Marine' },
      { label: 'Origin', value: 'Made in Germany' },
    ],
  },
  {
    id: 'cat-oil-new-tea-thyme',
    category: 'oils',
    name: 'New Tea & Thyme',
    model: 'OIL-02',
    price: 98,
    finish: 'Tea · Cedarwood · Musky',
    coverage: '60+ Days',
    noise: 'IFRA Certified',
    specLine: '500 ml · Tea · Cedarwood · Musky',
    shortDesc:
      'Freshly steeped green tea leaves balanced with wild garden thyme, dry cedarwood, and soft musk.',
    image: bottle2Asset,
    alt: 'Alsama Scent New Tea and Thyme 500 ml diffuser essential oil bottle',
    specs: [
      { label: 'Volume', value: '500 ml Amber Glass' },
      { label: 'Formulation', value: '100% Waterless Oil' },
      { label: 'Notes', value: 'Tea · Cedarwood · Musky' },
      { label: 'Origin', value: 'Made in Germany' },
    ],
  },
  {
    id: 'cat-oil-sandalwood',
    category: 'oils',
    name: 'Sandalwood',
    model: 'OIL-03',
    price: 110,
    finish: 'Olibanum · Vanilla · Cedarwood',
    coverage: '60+ Days',
    noise: 'IFRA Certified',
    specLine: '500 ml · Olibanum · Vanilla · Cedar',
    shortDesc:
      'Creamy Mysore sandalwood enriched with resinous olibanum, warm Madagascar vanilla, and cedarwood.',
    image: bottle3Asset,
    alt: 'Alsama Scent Sandalwood 500 ml diffuser essential oil bottle',
    specs: [
      { label: 'Volume', value: '500 ml Amber Glass' },
      { label: 'Formulation', value: '100% Waterless Oil' },
      { label: 'Notes', value: 'Olibanum · Vanilla · Cedarwood' },
      { label: 'Origin', value: 'Made in Germany' },
    ],
  },
  {
    id: 'cat-oil-spring-bouquet',
    category: 'oils',
    name: 'Spring Bouquet',
    model: 'OIL-04',
    price: 102,
    finish: 'Magnolia · Cedarwood · Balsamic',
    coverage: '60+ Days',
    noise: 'IFRA Certified',
    specLine: '500 ml · Magnolia · Cedarwood',
    shortDesc:
      'Luminous white magnolia blossoms softened with warm balsamic resins and architectural cedarwood.',
    image: bottle4Asset,
    alt: 'Alsama Scent Spring Bouquet 500 ml diffuser essential oil bottle',
    specs: [
      { label: 'Volume', value: '500 ml Amber Glass' },
      { label: 'Formulation', value: '100% Waterless Oil' },
      { label: 'Notes', value: 'Magnolia · Cedarwood · Balsamic' },
      { label: 'Origin', value: 'Made in Germany' },
    ],
  },
  {
    id: 'cat-oil-colors-of-the-wind',
    category: 'oils',
    name: 'The Colors of the Wind',
    model: 'OIL-05',
    price: 105,
    finish: 'Bergamot · Orange · Clove',
    coverage: '60+ Days',
    noise: 'IFRA Certified',
    specLine: '500 ml · Bergamot · Orange · Clove',
    shortDesc:
      'Sun-ripened Calabrian bergamot and blood orange spiced with aromatic warm clove bud.',
    image: bottle5Asset,
    alt: 'Alsama Scent The Colors of the Wind 500 ml diffuser essential oil bottle',
    specs: [
      { label: 'Volume', value: '500 ml Amber Glass' },
      { label: 'Formulation', value: '100% Waterless Oil' },
      { label: 'Notes', value: 'Bergamot · Orange · Clove' },
      { label: 'Origin', value: 'Made in Germany' },
    ],
  },
  {
    id: 'cat-oil-delicate-petals',
    category: 'oils',
    name: 'Delicate Petals',
    model: 'OIL-06',
    price: 105,
    finish: 'Floral · Coumarin · Heliotrope',
    coverage: '60+ Days',
    noise: 'IFRA Certified',
    specLine: '500 ml · Coumarin · Heliotrope',
    shortDesc:
      'Velvety purple heliotrope and powdery tonka coumarin crafted for serene bedrooms and boutiques.',
    image: bottle6Asset,
    alt: 'Alsama Scent Delicate Petals 500 ml diffuser essential oil bottle',
    specs: [
      { label: 'Volume', value: '500 ml Amber Glass' },
      { label: 'Formulation', value: '100% Waterless Oil' },
      { label: 'Notes', value: 'Floral · Coumarin · Heliotrope' },
      { label: 'Origin', value: 'Made in Germany' },
    ],
  },
  {
    id: 'cat-oil-linden-blossom',
    category: 'oils',
    name: 'Linden Blossom',
    model: 'OIL-07',
    price: 108,
    finish: 'Galbanum · Lavender · Orris',
    coverage: '60+ Days',
    noise: 'IFRA Certified',
    specLine: '500 ml · Galbanum · Lavender · Orris',
    shortDesc:
      'Green galbanum and highland lavender grounded by noble iris root (orris) and honeyed linden.',
    image: bottle7Asset,
    alt: 'Alsama Scent Linden Blossom 500 ml diffuser essential oil bottle',
    specs: [
      { label: 'Volume', value: '500 ml Amber Glass' },
      { label: 'Formulation', value: '100% Waterless Oil' },
      { label: 'Notes', value: 'Galbanum · Lavender · Orris' },
      { label: 'Origin', value: 'Made in Germany' },
    ],
  },
  {
    id: 'cat-oil-luxurious-rouge',
    category: 'oils',
    name: 'Luxurious Rouge',
    model: 'OIL-08',
    price: 120,
    finish: 'Saffron · Moss · Ambroxan',
    coverage: '60+ Days',
    noise: 'IFRA Certified',
    specLine: '500 ml · Saffron · Moss · Ambroxan',
    shortDesc:
      'Opulent red saffron threads woven with oakmoss and radiant ambroxan for signature hospitality lobbies.',
    image: bottle8Asset,
    alt: 'Alsama Scent Luxurious Rouge 500 ml diffuser essential oil bottle',
    specs: [
      { label: 'Volume', value: '500 ml Amber Glass' },
      { label: 'Formulation', value: '100% Waterless Oil' },
      { label: 'Notes', value: 'Saffron · Moss · Ambroxan' },
      { label: 'Origin', value: 'Made in Germany' },
    ],
  },
];

export const SIGNATURE_BOTTLES = [
  { id: 'sea-stone', name: 'Sea Stone', notes: 'Citrus · Oceanic · Marine Aromatic', volume: '500 ML', image: bottle1Asset },
  { id: 'new-tea-thyme', name: 'New Tea & Thyme', notes: 'Tea · Cedarwood · Musky', volume: '500 ML', image: bottle2Asset },
  { id: 'sandalwood', name: 'Sandalwood', notes: 'Olibanum · Vanilla · Cedarwood', volume: '500 ML', image: bottle3Asset },
  { id: 'spring-bouquet', name: 'Spring Bouquet', notes: 'Magnolia · Cedarwood · Balsamic', volume: '500 ML', image: bottle4Asset },
  { id: 'colors-of-the-wind', name: 'The Colors of the Wind', notes: 'Bergamot · Orange · Clove', volume: '500 ML', image: bottle5Asset },
  { id: 'delicate-petals', name: 'Delicate Petals', notes: 'Floral · Coumarin · Heliotrope', volume: '500 ML', image: bottle6Asset },
  { id: 'linden-blossom', name: 'Linden Blossom', notes: 'Galbanum · Lavender · Orris', volume: '500 ML', image: bottle7Asset },
  { id: 'luxurious-rouge', name: 'Luxurious Rouge', notes: 'Saffron · Moss · Ambroxan', volume: '500 ML', image: bottle8Asset },
];
