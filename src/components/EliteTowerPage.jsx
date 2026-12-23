import { useEffect, useRef, useState } from 'react';
import { ELITE_TOWER_IMAGES } from '../data/catalog';
import ContactFormCard from './ContactFormCard';

const GALLERY_ANGLES = [
  {
    id: 'front',
    label: 'Studio Profile',
    caption: 'Black marble glass front with stainless steel chassis',
    src: ELITE_TOWER_IMAGES.studioFront,
    alt: 'ALSAMA Scent A-H333 Smart HVAC Aroma Diffuser studio front angle in Black Marble',
    fit: 'contain',
  },
  {
    id: 'ambient',
    label: 'Ambient Diffusion',
    caption: 'Waterless cold-air micro-mist dispersion in a serene luxury interior',
    src: ELITE_TOWER_IMAGES.ambientShowcase,
    alt: 'ALSAMA Scent A-H333 Smart HVAC Aroma Diffuser diffusing fine fragrance mist in a serene interior',
    fit: 'cover',
  },
  {
    id: 'interior',
    label: 'Architectural Fit',
    caption: 'Designed for central HVAC integration and refined commercial interiors',
    src: ELITE_TOWER_IMAGES.interiorScene,
    alt: 'ALSAMA Scent A-H333 Smart HVAC Aroma Diffuser placed in a serene architectural interior',
    fit: 'cover',
  },
];

const KEY_METRICS = [
  {
    id: 'capacity',
    target: 1000,
    suffix: ' mL',
    label: 'Max Oil Capacity',
    sublabel: '200 / 500 / 1000 mL (S · M · L)',
    icon: 'water_drop',
  },
  {
    id: 'power',
    target: 10,
    suffix: '.6 W',
    label: 'Max Rated Power',
    sublabel: '5.1 W / 8 W / 10.6 W · DC 12V',
    icon: 'bolt',
  },
  {
    id: 'sizes',
    target: 3,
    suffix: ' Sizes',
    label: 'Modular Versions',
    sublabel: 'A-H333 S, M & L configurations',
    icon: 'view_in_ar',
  },
  {
    id: 'iot',
    target: 24,
    suffix: '/7',
    label: 'Smart IoT & Oil Alert',
    sublabel: 'App control & real-time oil level',
    icon: 'sensors',
  },
];

const TECH_SPECS = [
  { label: 'Model', value: 'A-H333 (S / M / L)' },
  { label: 'Type', value: 'Commercial / HVAC Aroma Diffuser' },
  { label: 'Dimensions', value: 'S: 167×188×86 · M: 220×243×111 · L: 259×292×119 mm' },
  { label: 'Oil Capacity', value: '200 mL (S) · 500 mL (M) · 1000 mL (L)' },
  { label: 'Power & Voltage', value: '5.1 W (S) · 8 W (M) · 10.6 W (L) · DC 12V' },
  { label: 'Weight', value: '1.4 kg (S) · 2.4 kg (M) · 3.4 kg (L)' },
  { label: 'Material & Finish', value: 'Glass + Stainless Steel · Black (Pure White / Rose Gold)' },
  { label: 'Diffusion Method', value: 'Waterless Cold-Air Diffusion' },
  { label: 'Smart Control', value: 'Smart App Control, IoT Management & Oil Monitoring' },
  { label: 'System Integration', value: 'Central HVAC & Fresh-Air Systems' },
];

const IDEAL_APPLICATIONS = [
  {
    title: 'Luxury Hotels & Resorts',
    description: 'Grand lobbies, concierge lounges, and signature corridors.',
    image: ELITE_TOWER_IMAGES.applications[0],
  },
  {
    title: 'Corporate Offices',
    description: 'Executive floors, boardrooms, and welcoming reception suites.',
    image: ELITE_TOWER_IMAGES.applications[1],
  },
  {
    title: 'Shopping Malls & Retail',
    description: 'High-traffic flagship stores, boutiques, and atrium walkways.',
    image: ELITE_TOWER_IMAGES.applications[2],
  },
  {
    title: 'Spas & Wellness Centers',
    description: 'Tranquil treatment lobbies and restorative relaxation lounges.',
    image: ELITE_TOWER_IMAGES.applications[3],
  },
  {
    title: 'Showrooms & Exhibition Halls',
    description: 'Automobile showrooms, galleries, and commercial buildings.',
    image: ELITE_TOWER_IMAGES.applications[4],
  },
  {
    title: 'Luxury Residential Spaces',
    description: 'Open-plan villas, penthouses, and private entertaining halls.',
    image: ELITE_TOWER_IMAGES.applications[5],
  },
];

const INSTALLATION_OPTIONS = [
  {
    id: 'freestanding',
    title: 'Freestanding',
    badge: 'Plug & Place',
    description:
      'Position directly on tabletops, marble consoles, or floors with its balanced rounded-square chassis and anti-slip feet.',
  },
  {
    id: 'wall-mounted',
    title: 'Wall-Mounted',
    badge: 'Space-Saving',
    description:
      'Mount the compact A-H333 cleanly on walls in corridors, reception foyers, or retail zones.',
  },
  {
    id: 'embedded',
    title: 'HVAC Integrated',
    badge: 'Central HVAC',
    description:
      'Connect directly to central air-conditioning and fresh-air ductwork for uniform whole-building scenting.',
  },
];

const FAQS = [
  {
    q: 'What sizes are available for the A-H333 Smart HVAC Aroma Diffuser?',
    a: 'Model A-H333 is available in three versions—S (200 mL, 5.1 W, 1.4 kg), M (500 mL, 8 W, 2.4 kg), and L (1000 mL, 10.6 W, 3.4 kg)—to fit different commercial and residential installation requirements.',
  },
  {
    q: 'How do Smart App Control and Real-Time Oil Monitoring work?',
    a: 'The A-H333 supports remote app setup, scheduling, fragrance intensity regulation, and multi-device IoT management, while real-time oil monitoring sends low-level notifications before refills are needed.',
  },
  {
    q: 'Can the A-H333 connect to central HVAC systems?',
    a: 'Yes. The A-H333 is engineered for seamless connection with central air-conditioning and fresh-air systems, and also supports freestanding or wall-mounted placement.',
  },
  {
    q: 'Does it use waterless diffusion?',
    a: 'Yes. It uses pure fragrance oil directly without mixing it with water, preserving consistent aromatic fidelity.',
  },
  {
    q: 'Which materials and finishes are available?',
    a: 'Constructed from Glass + Stainless Steel with Black as the official finish, alongside Pure White and Rose Gold ALSAMA SCENT variants.',
  },
  {
    q: 'What are the electrical power requirements?',
    a: 'All A-H333 versions operate on DC 12V, drawing 5.1 W (S), 8 W (M), or 10.6 W (L).',
  },
];

function AnimatedCounter({ target, suffix = '', inView }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(target);
      return;
    }

    let rafId = 0;
    const duration = 1100;
    const start = performance.now();

    const step = (now) => {
      const elapsed = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      setValue(Math.round(target * eased));
      if (elapsed < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [target, inView]);

  return (
    <span className="tabular-nums">
      {value.toLocaleString()}
      {suffix}
    </span>
  );
}

function InstallationIllustration({ type }) {
  if (type === 'freestanding') {
    return (
      <svg viewBox="0 0 160 120" className="w-full h-28 text-primary" fill="none" aria-hidden="true">
        <line x1="20" y1="102" x2="140" y2="102" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.5" />
        {/* Top-left nozzle */}
        <rect x="59" y="29" width="12" height="5" rx="1.5" fill="currentColor" />
        {/* Rounded-square A-H333 body */}
        <rect x="50" y="34" width="60" height="62" rx="8" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="1.5" />
        <rect x="55" y="39" width="50" height="52" rx="5" fill="currentColor" fillOpacity="0.9" />
        {/* Subtle marble vein & smart ring */}
        <path d="M56 54 C68 58, 76 70, 98 82" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="94" cy="54" r="2.2" stroke="#FFFFFF" strokeOpacity="0.8" strokeWidth="1" />
        {/* Feet */}
        <rect x="58" y="96" width="8" height="4" rx="1" fill="#B89A79" />
        <rect x="94" y="96" width="8" height="4" rx="1" fill="#B89A79" />
        {/* Mist */}
        <path d="M65 24 C62 18, 68 14, 65 7" stroke="#B89A79" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M61 25 C58 20, 62 16, 60 11" stroke="#A7B9AE" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === 'wall-mounted') {
    return (
      <svg viewBox="0 0 160 120" className="w-full h-28 text-primary" fill="none" aria-hidden="true">
        <rect x="24" y="14" width="112" height="88" rx="2" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="20" y1="104" x2="140" y2="104" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.5" />
        <rect x="42" y="46" width="8" height="4" fill="#B89A79" />
        <rect x="42" y="76" width="8" height="4" fill="#B89A79" />
        {/* Top-left nozzle */}
        <rect x="59" y="25" width="12" height="5" rx="1.5" fill="currentColor" />
        {/* Rounded-square A-H333 body */}
        <rect x="50" y="30" width="60" height="60" rx="8" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="1.5" />
        <rect x="55" y="35" width="50" height="50" rx="5" fill="currentColor" fillOpacity="0.9" />
        <path d="M56 50 C68 54, 76 66, 98 78" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="94" cy="50" r="2.2" stroke="#FFFFFF" strokeOpacity="0.8" strokeWidth="1" />
        {/* Mist */}
        <path d="M65 20 C62 14, 68 11, 65 5" stroke="#B89A79" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 160 120" className="w-full h-28 text-primary" fill="none" aria-hidden="true">
      {/* HVAC Duct */}
      <rect x="86" y="14" width="54" height="22" rx="3" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.2" />
      <line x1="94" y1="21" x2="132" y2="21" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.2" />
      <line x1="94" y1="28" x2="132" y2="28" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.2" />
      {/* Tube connecting nozzle to HVAC duct */}
      <path d="M54 36 C54 22, 66 24, 86 25" stroke="#B89A79" strokeWidth="2.2" strokeLinecap="round" />
      {/* Top-left nozzle */}
      <rect x="48" y="36" width="12" height="5" rx="1.5" fill="currentColor" />
      {/* Rounded-square A-H333 body */}
      <rect x="40" y="41" width="58" height="58" rx="8" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="1.5" />
      <rect x="45" y="46" width="48" height="48" rx="5" fill="currentColor" fillOpacity="0.9" />
      <path d="M46 60 C58 64, 66 74, 86 84" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="82" cy="59" r="2.2" stroke="#FFFFFF" strokeOpacity="0.8" strokeWidth="1" />
    </svg>
  );
}

export default function EliteTowerPage({ onBackToProducts, embedded = false }) {
  const [selectedAngle, setSelectedAngle] = useState(GALLERY_ANGLES[0]);
  const [tiltStyle, setTiltStyle] = useState({});
  const [openFaq, setOpenFaq] = useState(0);
  const [metricsInView, setMetricsInView] = useState(false);

  const metricsRef = useRef(null);

  const scrollToContact = () => {
    const el = document.getElementById('elite-tower-contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    if (embedded) return undefined;
    const prevTitle = document.title;
    document.title = 'A-H333 Smart HVAC Aroma Diffuser | ALSAMA Scent';

    const ensureMeta = (name, content) => {
      let tag = document.querySelector(`meta[name="${name}"]`);
      const created = !tag;
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute('name', name);
        document.head.appendChild(tag);
      }
      const prevContent = tag.getAttribute('content');
      tag.setAttribute('content', content);
      return () => {
        if (created) {
          tag.remove();
        } else if (prevContent !== null) {
          tag.setAttribute('content', prevContent);
        }
      };
    };

    const cleanupDesc = ensureMeta(
      'description',
      'Discover the ALSAMA Scent A-H333 Smart HVAC Aroma Diffuser with waterless diffusion, HVAC integration, smart app control, real-time oil monitoring, and S/M/L capacities.'
    );
    const cleanupKeywords = ensureMeta(
      'keywords',
      'Luxury aroma diffuser, commercial scent diffuser, tower aroma diffuser, hotel fragrance machine, smart scent diffuser, ALSAMA Scent'
    );

    return () => {
      document.title = prevTitle;
      cleanupDesc();
      cleanupKeywords();
    };
  }, []);

  useEffect(() => {
    const el = metricsRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setMetricsInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleMouseMove = (e) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTiltStyle({
      transform: `rotateY(${(x * 7).toFixed(2)}deg) rotateX(${(-y * 7).toFixed(2)}deg)`,
    });
  };

  const handleMouseLeave = () => {
    setTiltStyle({});
  };

  return (
    <article className={`bg-surface text-on-surface overflow-x-clip ${embedded ? '' : 'min-h-screen'}`}>
      {/* 1. Hero Section with 3D Showcase */}
      <section
        className={`relative overflow-hidden bg-surface border-b border-outline-variant ${
          embedded ? 'pt-8 sm:pt-12 pb-10 sm:pb-16' : 'pt-20 sm:pt-24 pb-10 sm:pb-16 lg:pb-20'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-page-margin">
          {!embedded && (
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 sm:pb-4">
              <button
                type="button"
                onClick={onBackToProducts}
                className="inline-flex items-center gap-1.5 font-label text-xs sm:text-label-sm uppercase text-on-surface-variant hover:text-on-surface transition-colors"
              >
                <span className="material-symbols-outlined text-base sm:text-body-lg" aria-hidden="true">
                  arrow_back
                </span>
                <span>Back to Products</span>
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-6 flex flex-col gap-3.5 sm:gap-4 z-10 lg:pt-2">
              <div className="flex flex-col gap-1.5 sm:gap-2">
                <h1 className="font-display text-[28px] leading-[33px] sm:text-display-lg-mobile lg:text-display-lg text-on-surface uppercase text-balance break-words">
                  Elevate Every Space.
                </h1>
                <p className="font-headline text-lg sm:text-headline-md text-tertiary">
                  Luxury Fragrance. Intelligent Technology.
                </p>
                <p className="font-label text-[10px] sm:text-label-sm uppercase tracking-wider sm:tracking-widest text-on-surface-variant pt-0.5">
                  Designed to Impress. Engineered to Inspire.
                </p>
              </div>

              <div className="pt-2 border-t border-outline-variant">
                <h2 className="font-title text-xl sm:text-title-lg text-on-surface mb-1.5 sm:mb-2">
                  A-H333 Smart HVAC Aroma Diffuser
                </h2>
                <p className="font-body text-sm sm:text-body-lg text-on-surface-variant text-pretty max-w-prose">
                  Smart Scenting. Seamlessly Integrated. The A-H333 is a smart HVAC aroma diffuser
                  designed for premium commercial spaces—combining waterless fragrance diffusion,
                  HVAC integration, intelligent regulation, app-based remote control, and real-time
                  oil monitoring.
                </p>
              </div>

              <div className="hidden lg:block pt-1">
                <button
                  type="button"
                  onClick={scrollToContact}
                  className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary px-gutter-xl py-gutter-md rounded-xs font-label text-label-lg uppercase whitespace-nowrap transition-colors duration-state-change hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <span>Contact Us</span>
                  <span className="material-symbols-outlined text-body-lg shrink-0" aria-hidden="true">
                    arrow_downward
                  </span>
                </button>
              </div>
            </div>

            {/* 3D Interactive Multi-Angle Product Stage */}
            <div className="lg:col-span-6 relative flex flex-col items-center gap-4 hero-3d-stage">
              <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
                <span className="particle-1 absolute top-1/4 left-1/4 w-2 h-2 rounded-full bg-secondary/60" />
                <span className="particle-2 absolute top-1/3 right-1/4 w-1.5 h-1.5 rounded-full bg-tertiary/60" />
                <span className="particle-3 absolute top-1/5 left-1/2 w-2.5 h-2.5 rounded-full bg-secondary/40" />
                <span className="particle-4 absolute bottom-1/3 left-1/3 w-1.5 h-1.5 rounded-full bg-primary/20" />
              </div>

              <div
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                style={tiltStyle}
                className="group hero-3d-card relative w-full max-w-sm lg:max-w-[400px] bg-pure-white border border-outline-variant rounded-xs p-gutter-md shadow-sm overflow-hidden"
              >
                <div
                  className="hero-sheen pointer-events-none absolute inset-y-0 w-1/3 bg-pure-white/40 z-10"
                  aria-hidden="true"
                />

                <div className="relative aspect-square overflow-hidden bg-surface-container/40 flex items-center justify-center">
                  <img
                    src={ELITE_TOWER_IMAGES.studioFront}
                    alt={GALLERY_ANGLES[0].alt}
                    className="w-full h-full object-contain p-4 transition-all duration-300 ease-out group-hover:opacity-0 group-hover:scale-95"
                  />
                  <img
                    src={ELITE_TOWER_IMAGES.ambientShowcase}
                    alt={GALLERY_ANGLES[1].alt}
                    className="absolute inset-0 w-full h-full object-cover object-center opacity-0 scale-105 transition-all duration-300 ease-out group-hover:opacity-100 group-hover:scale-100"
                  />
                </div>

                <div className="pt-3 pb-1 px-1 flex items-center justify-between gap-4 border-t border-outline-variant mt-3">
                  <div className="flex flex-col min-w-0">
                    <span className="font-label text-label-sm uppercase text-on-surface-variant truncate">
                      {selectedAngle.label}
                    </span>
                    <span className="font-body text-sm text-on-surface truncate">
                      A-H333 · Black Marble
                    </span>
                  </div>
                  <span className="font-mono text-mono-sm text-on-surface-variant shrink-0">
                    A-H333
                  </span>
                </div>
              </div>

              <div className="lg:hidden w-full max-w-md pt-1">
                <button
                  type="button"
                  onClick={scrollToContact}
                  className="w-full inline-flex items-center justify-center gap-2 bg-primary text-on-primary px-6 py-3 rounded-xs font-label text-xs uppercase whitespace-nowrap transition-colors duration-state-change hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <span>Contact Us</span>
                  <span className="material-symbols-outlined text-base shrink-0" aria-hidden="true">
                    arrow_downward
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Key Specifications with Animated Counters */}
      <section ref={metricsRef} className="py-4 sm:py-6 bg-primary text-on-primary border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-page-margin">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-5">
            {KEY_METRICS.map((metric) => (
              <div
                key={metric.id}
                className="min-w-0 flex flex-col gap-0.5 sm:gap-1 p-2.5 sm:p-4 rounded-xs border border-pure-white/15 bg-pure-white/5"
              >
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-tertiary text-base sm:text-xl shrink-0" aria-hidden="true">
                    {metric.icon}
                  </span>
                  <div className="font-display text-lg sm:text-2xl text-on-primary whitespace-nowrap leading-tight">
                    <AnimatedCounter target={metric.target} suffix={metric.suffix} inView={metricsInView} />
                  </div>
                </div>
                <div className="font-label text-[9px] sm:text-[11px] uppercase text-on-primary/90 leading-tight pt-0.5">
                  {metric.label}
                </div>
                <div className="font-body text-[10px] sm:text-[11px] text-on-primary/70 leading-tight">
                  {metric.sublabel}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Technology & Control (Standard vs Optional) */}
      <section className="py-10 sm:py-section-sm lg:py-section-lg bg-pure-white border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-page-margin">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-7 sm:mb-10">
            <div className="flex flex-col gap-2 sm:gap-3 max-w-2xl">
              <span className="font-label text-[10px] sm:text-label-sm uppercase text-on-surface-variant">
                Engineering &amp; Connectivity
              </span>
              <h2 className="font-headline text-[22px] leading-[28px] sm:text-headline-lg-mobile lg:text-headline-lg text-on-surface uppercase break-words">
                Intelligent Scenting. Effortless Control.
              </h2>
            </div>
            <p className="font-body text-sm sm:text-body-md text-on-surface-variant max-w-md text-pretty">
              Built-in distribution hardware comes standard, with optional smart IoT connectivity
              available for centralized scheduling and remote management.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            <div className="min-w-0 bg-pure-white border border-outline-variant rounded-xs p-4 sm:p-8 flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-label text-[11px] sm:text-label-sm uppercase text-primary">
                  Standard Hardware Architecture
                </span>
                <span className="shrink-0 font-mono text-[10px] sm:text-[11px] uppercase px-2 py-0.5 sm:px-2.5 sm:py-1 bg-primary text-on-primary rounded-xs">
                  Included Standard
                </span>
              </div>
              <ul className="flex flex-col gap-3 font-body text-xs sm:text-body-md text-on-surface-variant">
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-primary text-base sm:text-body-lg mt-0.5 shrink-0" aria-hidden="true">
                    check_circle
                  </span>
                  <span>Waterless cold-air diffusion with HVAC &amp; fresh-air integration</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-primary text-base sm:text-body-lg mt-0.5 shrink-0" aria-hidden="true">
                    check_circle
                  </span>
                  <span>Multiple sizes: S (200 mL), M (500 mL), and L (1000 mL)</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-primary text-base sm:text-body-lg mt-0.5 shrink-0" aria-hidden="true">
                    check_circle
                  </span>
                  <span>Real-time oil monitoring with low-level notifications</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-primary text-base sm:text-body-lg mt-0.5 shrink-0" aria-hidden="true">
                    check_circle
                  </span>
                  <span>Energy-efficient DC 12V operation (5.1 W / 8 W / 10.6 W)</span>
                </li>
              </ul>
            </div>

            <div className="min-w-0 bg-pure-white border border-tertiary/50 rounded-xs p-4 sm:p-8 flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-label text-[11px] sm:text-label-sm uppercase text-tertiary">
                  Smart IoT Configuration
                </span>
                <span className="shrink-0 font-mono text-[10px] sm:text-[11px] uppercase px-2 py-0.5 sm:px-2.5 sm:py-1 bg-tertiary/15 text-on-surface rounded-xs border border-tertiary/40">
                  Optional Upgrade
                </span>
              </div>
              <ul className="flex flex-col gap-3 font-body text-xs sm:text-body-md text-on-surface-variant">
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-tertiary text-base sm:text-body-lg mt-0.5 shrink-0" aria-hidden="true">
                    wifi
                  </span>
                  <span>Optional smart IoT connectivity module</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-tertiary text-base sm:text-body-lg mt-0.5 shrink-0" aria-hidden="true">
                    cloud_sync
                  </span>
                  <span>Remote management available with compatible IoT configuration</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-tertiary text-base sm:text-body-lg mt-0.5 shrink-0" aria-hidden="true">
                    event_repeat
                  </span>
                  <span>Intelligent fragrance scheduling aligned with venue operating hours</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Detailed Technical Specifications Table */}
      <section className="py-10 sm:py-section-sm lg:py-section-lg bg-surface border-b border-outline-variant">
        <div className="max-w-5xl mx-auto px-4 sm:px-page-margin">
          <div className="flex flex-col gap-1.5 sm:gap-2 mb-6 sm:mb-8">
            <span className="font-label text-[10px] sm:text-label-sm uppercase text-on-surface-variant">
              Engineering Datasheet
            </span>
            <h2 className="font-headline text-[22px] leading-[28px] sm:text-headline-lg-mobile lg:text-headline-lg text-on-surface uppercase break-words">
              Product Specifications
            </h2>
          </div>

          <div className="bg-pure-white border border-outline-variant rounded-xs overflow-hidden">
            <table className="w-full text-left border-collapse">
              <tbody>
                {TECH_SPECS.map((row, idx) => (
                  <tr
                    key={row.label}
                    className={`block sm:table-row ${
                      idx !== TECH_SPECS.length - 1 ? 'border-b border-outline-variant' : ''
                    }`}
                  >
                    <th
                      scope="row"
                      className="block sm:table-cell w-full sm:w-2/5 px-4 sm:px-6 pt-3 pb-1 sm:py-4 font-label text-[11px] sm:text-label-sm uppercase text-on-surface-variant bg-surface/60 align-top"
                    >
                      {row.label}
                    </th>
                    <td className="block sm:table-cell w-full sm:w-auto px-4 sm:px-6 pt-0 pb-3 sm:py-4 font-mono text-xs sm:text-mono-sm text-on-surface break-words">
                      {row.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 7. Coverage & Ideal Applications */}
      <section className="py-10 sm:py-section-sm lg:py-section-lg bg-pure-white border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-page-margin">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-7 sm:mb-10">
            <div className="flex flex-col gap-2 sm:gap-3 max-w-2xl">
              <span className="font-label text-[10px] sm:text-label-sm uppercase text-on-surface-variant">
                Ideal Applications
              </span>
              <h2 className="font-headline text-[22px] leading-[28px] sm:text-headline-lg-mobile lg:text-headline-lg text-on-surface uppercase break-words">
                Extraordinary Fragrance. Expansive Coverage.
              </h2>
            </div>
            <p className="font-body text-sm sm:text-body-md text-on-surface-variant max-w-md text-pretty">
              Engineered for hotels, offices, shopping malls, showrooms, restaurants, and premium
              residences with consistent aromatic balance.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {IDEAL_APPLICATIONS.map((app) => (
              <article
                key={app.title}
                className="card-3d-lift group bg-surface border border-outline-variant rounded-xs overflow-hidden flex flex-col hover:-translate-y-1"
              >
                <div className="aspect-[16/10] overflow-hidden bg-surface-container">
                  <img
                    src={app.image}
                    alt={app.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4 sm:p-5 flex flex-col gap-1">
                  <h3 className="font-title text-base sm:text-title-md text-on-surface">{app.title}</h3>
                  <p className="font-body text-xs sm:text-body-md text-on-surface-variant">{app.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Installation Options */}
      <section className="py-10 sm:py-section-sm lg:py-section-lg bg-surface border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-page-margin">
          <div className="flex flex-col gap-2 sm:gap-3 max-w-2xl mb-7 sm:mb-10">
            <span className="font-label text-[10px] sm:text-label-sm uppercase text-on-surface-variant">
              Versatile Mounting
            </span>
            <h2 className="font-headline text-[22px] leading-[28px] sm:text-headline-lg-mobile lg:text-headline-lg text-on-surface uppercase break-words">
              Three Architectural Installations.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {INSTALLATION_OPTIONS.map((opt) => (
              <div
                key={opt.id}
                className="min-w-0 bg-pure-white border border-outline-variant rounded-xs p-4 sm:p-6 flex flex-col gap-3 sm:gap-4"
              >
                <div className="bg-surface border border-outline-variant rounded-xs p-3 sm:p-4">
                  <InstallationIllustration type={opt.id} />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-title text-xl sm:text-title-lg text-on-surface">{opt.title}</h3>
                  <span className="font-mono text-[10px] sm:text-[11px] uppercase text-tertiary shrink-0">
                    {opt.badge}
                  </span>
                </div>
                <p className="font-body text-xs sm:text-body-md text-on-surface-variant text-pretty">
                  {opt.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Frequently Asked Questions */}
      <section className="py-10 sm:py-section-sm lg:py-section-lg bg-pure-white border-b border-outline-variant">
        <div className="max-w-4xl mx-auto px-4 sm:px-page-margin">
          <div className="flex flex-col gap-1.5 sm:gap-2 mb-6 sm:mb-8">
            <span className="font-label text-[10px] sm:text-label-sm uppercase text-on-surface-variant">
              Product Guidance
            </span>
            <h2 className="font-headline text-[22px] leading-[28px] sm:text-headline-lg-mobile lg:text-headline-lg text-on-surface uppercase break-words">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="flex flex-col border-t border-outline-variant">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="border-b border-outline-variant">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full py-3.5 sm:py-5 flex items-center justify-between gap-3 sm:gap-4 text-left"
                  >
                    <span className="font-title text-base sm:text-title-md text-on-surface leading-snug">
                      {item.q}
                    </span>
                    <span
                      className={`material-symbols-outlined shrink-0 text-on-surface-variant transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    >
                      expand_more
                    </span>
                  </button>
                  {isOpen && (
                    <p className="pb-4 sm:pb-5 font-body text-xs sm:text-body-md text-on-surface-variant text-pretty pr-4 sm:pr-8">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Form Section (just above Footer) */}
      <section
        id="elite-tower-contact"
        className={`py-8 sm:py-section-sm lg:py-section-lg bg-surface scroll-mt-20 ${
          embedded ? '' : 'border-b border-outline-variant'
        }`}
      >
        <div className="max-w-4xl mx-auto px-2.5 sm:px-page-margin">
          <div className="flex flex-col gap-1.5 sm:gap-2 mb-5 sm:mb-8 px-1.5 sm:px-0">
            <h2 className="font-headline text-[22px] leading-[28px] sm:text-headline-lg-mobile lg:text-headline-lg text-on-surface uppercase break-words">
              Contact Us
            </h2>
            <p className="font-body text-xs sm:text-body-md text-on-surface-variant max-w-xl text-pretty">
              Inquire about the A-H333 Smart HVAC Aroma Diffuser (S, M, or L), HVAC integration, or
              smart IoT configuration for your space.
            </p>
          </div>

          <ContactFormCard productContext="A-H333 Smart HVAC Aroma Diffuser" />
        </div>
      </section>

    </article>
  );
}
