import { useEffect, useRef, useState } from 'react';
import { ELITE_TOWER_IMAGES } from '../data/catalog';
import ContactFormCard from './ContactFormCard';

const GALLERY_ANGLES = [
  {
    id: 'front',
    label: 'Studio Profile',
    caption: 'Gold & Black anodized stainless steel chassis with glossy black glass front panel',
    src: ELITE_TOWER_IMAGES.studioFront,
    alt: 'ALSAMA Scent Elite Tower Aroma Diffuser A316-V2.0 studio front angle in Gold and Black',
    fit: 'contain',
  },
  {
    id: 'ambient',
    label: 'Ambient Diffusion',
    caption: 'Vertical micro-mist dispersion with architectural warm metallic illumination',
    src: ELITE_TOWER_IMAGES.ambientShowcase,
    alt: 'ALSAMA Scent Elite Tower Aroma Diffuser diffusing fine fragrance mist in a luxury setting',
    fit: 'cover',
  },
  {
    id: 'interior',
    label: 'Architectural Fit',
    caption: 'Designed to integrate seamlessly into refined hospitality and executive interiors',
    src: ELITE_TOWER_IMAGES.interiorScene,
    alt: 'ALSAMA Scent tower diffuser placed in a serene architectural interior',
    fit: 'cover',
  },
];

const KEY_METRICS = [
  {
    id: 'area',
    target: 900,
    suffix: ' m²',
    label: 'Max Coverage Area',
    sublabel: 'Approx. 9,700 sq. ft.',
    icon: 'open_in_full',
  },
  {
    id: 'volume',
    target: 2700,
    suffix: ' m³',
    label: 'Max Coverage Volume',
    sublabel: 'Large-scale architectural reach',
    icon: 'view_in_ar',
  },
  {
    id: 'capacity',
    target: 1000,
    suffix: ' ml',
    label: 'Fragrance Oil Capacity',
    sublabel: 'Extended refill intervals',
    icon: 'water_drop',
  },
  {
    id: 'power',
    target: 11,
    suffix: ' W',
    label: 'Rated Power',
    sublabel: 'DC 12V · 2A energy-efficient',
    icon: 'bolt',
  },
];

const TECH_SPECS = [
  { label: 'Model', value: 'A316-V2.0' },
  { label: 'Dimensions & Weight', value: '195 × 150 × 585 mm · 3.6 kg' },
  { label: 'Material & Finish', value: 'Glass & Stainless Steel · Gold & Black' },
  { label: 'Maximum Coverage', value: '900 m² (~9,700 sq. ft.) / 2,700 m³' },
  { label: 'Fragrance Oil Capacity', value: '1,000 ml' },
  { label: 'Fragrance Consumption', value: '0.13–5.0 g/h' },
  { label: 'Power Supply', value: 'DC 12V · 2A · 11W' },
  { label: 'Distribution Fan', value: 'Built-in (Standard)' },
  { label: 'Smart IoT & Remote Management', value: 'Optional' },
  { label: 'Installation', value: 'Freestanding, wall-mounted & embedded' },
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
      'Position directly on marble, stone, or hardwood floors with its integrated weighted base for immediate architectural presence.',
  },
  {
    id: 'wall-mounted',
    title: 'Wall-Mounted',
    badge: 'Space-Saving',
    description:
      'Elevate the tower cleanly off the floor in narrow corridors, reception foyers, or high-traffic retail zones.',
  },
  {
    id: 'embedded',
    title: 'Embedded',
    badge: 'Architectural Flush',
    description:
      'Recess into custom millwork, columns, or wall niches so only the sleek black glass facade remains visible.',
  },
];

const FAQS = [
  {
    q: 'What space size can the Elite Tower Aroma Diffuser cover?',
    a: 'Model A316-V2.0 is engineered for large commercial and luxury spaces, delivering a maximum coverage area of 900 m² (approximately 9,700 sq. ft.) and a maximum coverage volume of 2,700 m³.',
  },
  {
    q: 'How is the Smart IoT and remote management feature configured?',
    a: 'Smart IoT connectivity is an optional configuration. When equipped with the compatible IoT configuration, it enables intelligent fragrance scheduling and remote management across your spaces.',
  },
  {
    q: 'What installation methods are supported?',
    a: 'The Elite Tower Aroma Diffuser supports three installation styles: freestanding floor placement, wall-mounted installation, and embedded architectural integration.',
  },
  {
    q: 'What are the reservoir capacity and consumption rates?',
    a: 'It houses a generous 1,000 ml fragrance oil reservoir with adjustable consumption ranging from 0.13 to 5.0 g/h, allowing you to tailor intensity to your room volume.',
  },
  {
    q: 'Which finishes and materials are available?',
    a: 'The confirmed available finish is Gold and Black, constructed from premium glass and stainless steel with a glossy black front panel. Additional color variants are only offered upon confirmation.',
  },
  {
    q: 'What are the electrical power requirements?',
    a: 'The unit operates on DC 12V input voltage at 2A input current with an energy-efficient 11W rated power, and includes a built-in fragrance distribution fan as standard.',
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
        <rect x="66" y="24" width="28" height="72" rx="3" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="1.5" />
        <rect x="70" y="29" width="20" height="62" rx="1.5" fill="currentColor" fillOpacity="0.85" />
        <rect x="61" y="96" width="38" height="5" rx="1.5" fill="#B89A79" />
        <path d="M80 18 C77 12, 83 10, 80 4" stroke="#B89A79" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M74 20 C71 15, 75 12, 73 8" stroke="#A7B9AE" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M86 20 C89 15, 85 12, 87 8" stroke="#A7B9AE" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === 'wall-mounted') {
    return (
      <svg viewBox="0 0 160 120" className="w-full h-28 text-primary" fill="none" aria-hidden="true">
        <rect x="24" y="14" width="112" height="88" rx="2" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="20" y1="104" x2="140" y2="104" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.5" />
        <rect x="58" y="34" width="8" height="4" fill="#B89A79" />
        <rect x="58" y="68" width="8" height="4" fill="#B89A79" />
        <rect x="66" y="22" width="28" height="66" rx="3" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="1.5" />
        <rect x="70" y="27" width="20" height="56" rx="1.5" fill="currentColor" fillOpacity="0.85" />
        <path d="M80 16 C77 11, 83 9, 80 4" stroke="#B89A79" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 160 120" className="w-full h-28 text-primary" fill="none" aria-hidden="true">
      <rect x="24" y="14" width="112" height="88" rx="2" fill="currentColor" fillOpacity="0.04" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1.2" />
      <rect x="62" y="22" width="36" height="74" rx="2" fill="#FFFFFF" stroke="#B89A79" strokeWidth="1.5" strokeDasharray="3 2" />
      <rect x="67" y="26" width="26" height="66" rx="2" fill="currentColor" fillOpacity="0.9" />
      <circle cx="80" cy="82" r="2.2" stroke="#FFFFFF" strokeWidth="1.2" />
      <path d="M80 17 C77 12, 83 10, 80 5" stroke="#B89A79" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export default function EliteTowerPage({ onBackToProducts }) {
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
    const prevTitle = document.title;
    document.title = 'Elite Tower Aroma Diffuser | ALSAMA Scent';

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
      'Discover the ALSAMA Scent Elite Tower Aroma Diffuser featuring up to 900 m² coverage, 1,000 ml fragrance capacity, premium metallic construction and optional smart IoT technology.'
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
    <article className="bg-surface text-on-surface min-h-screen overflow-x-clip">
      {/* 1. Hero Section with 3D Showcase */}
      <section className="relative overflow-hidden bg-surface pt-20 sm:pt-28 pb-10 sm:pb-section-sm lg:pb-section-lg border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-page-margin">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 sm:pb-8">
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

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 flex flex-col gap-5 z-10">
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
                  Elite Tower Aroma Diffuser
                </h2>
                <p className="font-body text-sm sm:text-body-lg text-on-surface-variant text-pretty max-w-prose">
                  Transform your environment with the Elite Tower Aroma Diffuser, a premium
                  fragrance diffusion system designed for large commercial and luxury spaces.
                  Combining sophisticated metallic construction, powerful fragrance distribution and
                  intelligent control technology, it delivers an elegant and consistent aromatic
                  experience.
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
                className="hero-3d-card relative w-full max-w-md bg-pure-white border border-outline-variant rounded-xs p-gutter-md shadow-sm overflow-hidden"
              >
                <div
                  className="hero-sheen pointer-events-none absolute inset-y-0 w-1/3 bg-pure-white/40 z-10"
                  aria-hidden="true"
                />

                <div className="relative aspect-[3/4] overflow-hidden bg-surface-container/40 flex items-center justify-center">
                  <img
                    key={selectedAngle.id}
                    src={selectedAngle.src}
                    alt={selectedAngle.alt}
                    className={`w-full h-full transition-all duration-500 ${
                      selectedAngle.fit === 'cover' ? 'object-cover' : 'object-contain p-4'
                    }`}
                  />
                </div>

                <div className="pt-4 pb-1 px-1 flex items-center justify-between gap-4 border-t border-outline-variant mt-4">
                  <div className="flex flex-col min-w-0">
                    <span className="font-label text-label-sm uppercase text-on-surface-variant truncate">
                      {selectedAngle.label}
                    </span>
                    <span className="font-body text-sm text-on-surface truncate">
                      Elite Tower · Gold &amp; Black
                    </span>
                  </div>
                  <span className="font-mono text-mono-sm text-on-surface-variant shrink-0">
                    A316-V2.0
                  </span>
                </div>
              </div>

              {/* Multi-angle Thumbnail Switcher */}
              <div
                role="tablist"
                aria-label="Product angles"
                className="grid grid-cols-3 gap-1.5 sm:gap-2.5 w-full max-w-md"
              >
                {GALLERY_ANGLES.map((angle) => {
                  const isActive = selectedAngle.id === angle.id;
                  return (
                    <button
                      key={angle.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedAngle(angle)}
                      className={`min-w-0 flex flex-col sm:flex-row items-center gap-1.5 sm:gap-2 p-1.5 sm:p-2 rounded-xs border text-center sm:text-left transition-all ${
                        isActive
                          ? 'bg-pure-white border-primary shadow-xs'
                          : 'bg-pure-white/60 border-outline-variant hover:border-primary/40'
                      }`}
                    >
                      <img
                        src={angle.src}
                        alt=""
                        aria-hidden="true"
                        className="w-8 h-8 sm:w-9 sm:h-9 rounded-xs object-cover shrink-0 bg-surface"
                      />
                      <span className="font-label text-[9px] sm:text-[11px] uppercase text-on-surface leading-tight break-words w-full">
                        {angle.label}
                      </span>
                    </button>
                  );
                })}
              </div>
              <p className="font-body text-xs text-on-surface-variant text-center max-w-md">
                {selectedAngle.caption}
              </p>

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
      <section ref={metricsRef} className="py-5 sm:py-section-sm bg-primary text-on-primary border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-page-margin">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-8">
            {KEY_METRICS.map((metric) => (
              <div
                key={metric.id}
                className="min-w-0 flex flex-col gap-1 sm:gap-2 p-2.5 sm:p-6 rounded-xs border border-pure-white/15 bg-pure-white/5"
              >
                <span className="material-symbols-outlined text-tertiary text-lg sm:text-title-lg shrink-0" aria-hidden="true">
                  {metric.icon}
                </span>
                <div className="font-display text-xl sm:text-headline-lg text-on-primary whitespace-nowrap leading-tight">
                  <AnimatedCounter target={metric.target} suffix={metric.suffix} inView={metricsInView} />
                </div>
                <div className="font-label text-[9px] sm:text-label-sm uppercase text-on-primary/90 leading-tight">
                  {metric.label}
                </div>
                <div className="font-body text-[10px] sm:text-xs text-on-primary/70 leading-tight">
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
                  <span>Built-in fragrance distribution fan for wide-area circulation</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-primary text-base sm:text-body-lg mt-0.5 shrink-0" aria-hidden="true">
                    check_circle
                  </span>
                  <span>Large 1,000 ml fragrance oil reservoir</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-primary text-base sm:text-body-lg mt-0.5 shrink-0" aria-hidden="true">
                    check_circle
                  </span>
                  <span>Adjustable fragrance consumption from 0.13 to 5.0 g/h</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-primary text-base sm:text-body-lg mt-0.5 shrink-0" aria-hidden="true">
                    check_circle
                  </span>
                  <span>Energy-efficient 11W rated power (DC 12V, 2A)</span>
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
              Engineered to scent environments up to 900 m² (2,700 m³) with consistent aromatic
              balance.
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
        className="py-8 sm:py-section-sm lg:py-section-lg bg-surface border-b border-outline-variant scroll-mt-20"
      >
        <div className="max-w-4xl mx-auto px-2.5 sm:px-page-margin">
          <div className="flex flex-col gap-1.5 sm:gap-2 mb-5 sm:mb-8 px-1.5 sm:px-0">
            <h2 className="font-headline text-[22px] leading-[28px] sm:text-headline-lg-mobile lg:text-headline-lg text-on-surface uppercase break-words">
              Contact Us
            </h2>
            <p className="font-body text-xs sm:text-body-md text-on-surface-variant max-w-xl text-pretty">
              Inquire about the Elite Tower Aroma Diffuser (Model A316-V2.0), installation options,
              or optional smart IoT configuration for your space.
            </p>
          </div>

          <ContactFormCard productContext="Elite Tower Aroma Diffuser" />
        </div>
      </section>

    </article>
  );
}
