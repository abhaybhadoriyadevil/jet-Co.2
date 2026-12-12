import { useState } from 'react';
import { HERO_IMAGE_URL } from '../data/catalog';

export default function Hero() {
  const [tiltStyle, setTiltStyle] = useState({});

  const handleMouseMove = (e) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTiltStyle({
      transform: `rotateY(${(x * 6).toFixed(2)}deg) rotateX(${(-y * 6).toFixed(2)}deg)`,
    });
  };

  const handleMouseLeave = () => {
    setTiltStyle({});
  };

  return (
    <section
      id="editorial-hero"
      className="relative overflow-hidden bg-surface pt-20 pb-10 sm:pt-28 sm:pb-section-sm lg:pt-32 lg:pb-section-lg border-b border-outline-variant"
    >
      <svg
        className="pointer-events-none absolute -top-10 -left-16 w-72 h-72 text-secondary/30"
        viewBox="0 0 240 240"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M120 210C120 150 90 100 40 70C80 75 110 105 120 145C130 105 160 75 200 70C150 100 120 150 120 210Z"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M120 145C120 95 105 55 120 25C135 55 120 95 120 145Z"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M90 155C65 140 40 138 22 145C45 155 70 162 90 155Z"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>

      <div className="max-w-7xl mx-auto px-4 sm:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
        <div className="lg:col-span-6 flex flex-col gap-4 sm:gap-6 z-10">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <span className="w-6 sm:w-8 h-px bg-tertiary shrink-0" aria-hidden="true" />
            <span className="font-label text-[10px] sm:text-label-sm uppercase text-on-surface-variant">
              Architectural Cold-Air Diffusion
            </span>
          </div>

          <h1 className="font-display text-[24px] leading-[30px] sm:text-display-lg-mobile lg:text-display-lg text-on-surface uppercase text-balance break-words">
            Transform Spaces Into Experiences.
          </h1>

          <p className="font-body text-xs leading-relaxed sm:text-body-lg text-on-surface-variant max-w-prose text-pretty">
            Engineered like a precision instrument and composed like haute parfumerie. Alsama Scent
            nebulizes pure botanical oils into an ultra-fine dry mist that suspends evenly through
            architectural interiors—without heat, water, or residue.
          </p>

          <div className="flex flex-wrap items-center gap-2.5 sm:gap-4 pt-1 sm:pt-2">
            <a
              href="#products"
              className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary px-4 py-2.5 sm:px-gutter-xl sm:py-gutter-md rounded-xs font-label text-[11px] sm:text-label-lg uppercase whitespace-nowrap transition-colors duration-state-change ease-state-change hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span>Explore Our Diffusers</span>
            </a>

            <a
              href="#showcase-3d"
              className="inline-flex items-center justify-center gap-2 bg-transparent text-primary border border-primary/30 px-4 py-2.5 sm:px-gutter-xl sm:py-gutter-md rounded-xs font-label text-[11px] sm:text-label-lg uppercase whitespace-nowrap transition-colors duration-state-change ease-state-change hover:border-primary hover:bg-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span>Discover Our Technology</span>
            </a>
          </div>

          <div className="grid grid-cols-3 gap-2 sm:gap-6 pt-4 sm:pt-6 mt-1 sm:mt-2 border-t border-outline-variant max-w-lg">
            <div className="flex flex-col gap-0.5 sm:gap-1">
              <span className="font-mono text-[11px] sm:text-mono-sm text-on-surface tabular-nums">28 dB</span>
              <span className="font-label text-[9px] sm:text-label-sm uppercase text-on-surface-variant">
                Whisper Quiet
              </span>
            </div>
            <div className="flex flex-col gap-0.5 sm:gap-1">
              <span className="font-mono text-[11px] sm:text-mono-sm text-on-surface tabular-nums">400 m²</span>
              <span className="font-label text-[9px] sm:text-label-sm uppercase text-on-surface-variant">
                Max Coverage
              </span>
            </div>
            <div className="flex flex-col gap-0.5 sm:gap-1">
              <span className="font-mono text-[11px] sm:text-mono-sm text-on-surface tabular-nums">0% H₂O</span>
              <span className="font-label text-[9px] sm:text-label-sm uppercase text-on-surface-variant">
                Pure Oil Mist
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 relative flex items-center justify-center hero-3d-stage">
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            <span className="particle-1 absolute top-1/4 left-1/3 w-2 h-2 rounded-full bg-secondary/60" />
            <span className="particle-2 absolute top-1/3 right-1/4 w-1.5 h-1.5 rounded-full bg-tertiary/60" />
            <span className="particle-3 absolute top-1/5 left-1/2 w-2.5 h-2.5 rounded-full bg-secondary/40" />
            <span className="particle-4 absolute top-2/5 left-1/4 w-1.5 h-1.5 rounded-full bg-primary/20" />
          </div>

          <div
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={tiltStyle}
            className="hero-3d-card relative w-full max-w-md bg-pure-white border border-outline-variant rounded-xs p-3 sm:p-gutter-md shadow-sm overflow-hidden"
          >
            <div
              className="hero-sheen pointer-events-none absolute inset-y-0 w-1/3 bg-pure-white/40 z-10"
              aria-hidden="true"
            />

            <div className="relative aspect-[3/4] overflow-hidden bg-surface-container/40">
              <img
                src={HERO_IMAGE_URL}
                alt="Alsama Scent rectangular brushed silver cold-air aroma diffuser surrounded by white magnolia blossoms and sage leaves"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="pt-3 sm:pt-4 pb-0.5 sm:pb-1 px-0.5 sm:px-1 flex items-center justify-between gap-2 sm:gap-4 border-t border-outline-variant mt-3 sm:mt-4">
              <div className="flex flex-col min-w-0">
                <span className="font-label text-[9px] sm:text-label-sm uppercase text-on-surface-variant">
                  Flagship Edition
                </span>
                <span className="font-body text-sm sm:text-title-md text-on-surface truncate">
                  JET-01 Brushed Silver
                </span>
              </div>
              <span className="font-mono text-[10px] sm:text-mono-sm text-on-surface-variant shrink-0">
                SERIES 2026
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
