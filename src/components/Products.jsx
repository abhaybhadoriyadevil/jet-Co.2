import { useState, useEffect, useCallback } from 'react';
import platformImg from '../../assets/images/plateform.png';
import { SIGNATURE_BOTTLES as BOTTLES } from '../data/catalog';

const AUTO_SLIDE_MS = 3500;

export default function Products({ onViewAllProducts }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const goTo = useCallback((index) => {
    setActiveIndex(((index % BOTTLES.length) + BOTTLES.length) % BOTTLES.length);
  }, []);

  const next = useCallback(() => {
    goTo(activeIndex + 1);
  }, [activeIndex, goTo]);

  const prev = useCallback(() => {
    goTo(activeIndex - 1);
  }, [activeIndex, goTo]);

  useEffect(() => {
    if (isPaused) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % BOTTLES.length);
    }, AUTO_SLIDE_MS);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  return (
    <section
      id="products"
      className="py-section-sm lg:py-section-lg bg-pure-white border-b border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-page-margin">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-12">
          <div className="flex flex-col gap-2 sm:gap-3 max-w-xl">
            <span className="font-label text-[10px] sm:text-label-sm uppercase text-on-surface-variant">
              The Botanical Collection
            </span>
            <h2 className="font-headline text-[22px] leading-[28px] sm:text-headline-lg-mobile lg:text-headline-lg text-on-surface uppercase break-words">
              Eight Signature Fragrances.
            </h2>
          </div>
          <p className="font-body text-xs sm:text-body-md text-on-surface-variant max-w-md text-pretty">
            100% waterless, German-formulated 500 ml diffuser essential oils crafted for pure
            cold-air atomization across refined residences and hospitality spaces.
          </p>
        </div>
      </div>

      {/* Full-Width Platform Stage + Auto-Sliding Bottles */}
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="relative w-full overflow-hidden bg-[#070709]"
      >
        {/* Background Platform Image */}
        <div className="relative w-full min-h-[250px] sm:min-h-[440px] lg:min-h-[520px] flex items-center justify-center">
          <img
            src={platformImg}
            alt="Luxury dark marble podium stage"
            className="absolute inset-0 w-full h-full object-cover object-center select-none pointer-events-none"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/25 pointer-events-none"
            aria-hidden="true"
          />

            {/* Sliding Bottles Centered on Podium */}
            <div className="relative z-10 w-full h-[240px] sm:h-[380px] lg:h-[450px] flex items-center justify-center pointer-events-none">
              {BOTTLES.map((bottle, idx) => {
                const offset = idx - activeIndex;
                const wrappedOffset =
                  offset > BOTTLES.length / 2
                    ? offset - BOTTLES.length
                    : offset < -BOTTLES.length / 2
                      ? offset + BOTTLES.length
                      : offset;
                const isActive = idx === activeIndex;

                return (
                  <div
                    key={bottle.id}
                    aria-hidden={!isActive}
                    style={{
                      transform: `translateX(${wrappedOffset * 115}%) scale(${isActive ? 1 : 0.72})`,
                      opacity: isActive ? 1 : Math.abs(wrappedOffset) === 1 ? 0.22 : 0,
                      zIndex: isActive ? 15 : 5,
                    }}
                    className="absolute inset-0 flex items-center justify-center pb-5 sm:pb-7 lg:pb-8 transition-all duration-700 ease-out"
                  >
                    <div className="relative flex flex-col items-center">
                      <img
                        src={bottle.image}
                        alt={`${bottle.name} — ${bottle.notes}`}
                        className="relative z-10 h-[155px] sm:h-[290px] lg:h-[345px] w-auto object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.85)] select-none"
                      />
                      <div
                        className="w-28 sm:w-48 lg:w-56 h-4 sm:h-6 -mt-2.5 sm:-mt-3 rounded-full bg-black/80 blur-md"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Prev / Next Arrow Buttons */}
            <button
              type="button"
              onClick={prev}
              aria-label="Previous bottle"
              className="absolute left-2 sm:left-5 top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center w-8 h-8 sm:w-11 sm:h-11 rounded-full bg-black/55 hover:bg-black/85 border border-white/20 text-white backdrop-blur-md transition-all hover:scale-105 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            >
              <span className="material-symbols-outlined text-base sm:text-2xl" aria-hidden="true">
                chevron_left
              </span>
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next bottle"
              className="absolute right-2 sm:right-5 top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center w-8 h-8 sm:w-11 sm:h-11 rounded-full bg-black/55 hover:bg-black/85 border border-white/20 text-white backdrop-blur-md transition-all hover:scale-105 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            >
              <span className="material-symbols-outlined text-base sm:text-2xl" aria-hidden="true">
                chevron_right
              </span>
            </button>
          </div>

        </div>

      {onViewAllProducts && (
        <div className="max-w-7xl mx-auto px-4 sm:px-page-margin mt-8 sm:mt-10 flex justify-center">
          <button
            type="button"
            onClick={onViewAllProducts}
            className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary px-5 py-2.5 sm:px-gutter-xl sm:py-gutter-md rounded-xs font-label text-[11px] sm:text-label-lg uppercase whitespace-nowrap transition-colors duration-state-change ease-state-change hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <span>Explore All Categories</span>
            <span className="material-symbols-outlined text-base sm:text-body-lg shrink-0" aria-hidden="true">
              arrow_right_alt
            </span>
          </button>
        </div>
      )}
    </section>
  );
}
