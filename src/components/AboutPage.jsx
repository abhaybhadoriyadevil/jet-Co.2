import { useEffect } from 'react';
import { HERO_IMAGE_URL } from '../data/catalog';

const PILLARS = [
  {
    label: 'Cold-Air Diffusion',
    text: 'Pure botanical oils atomized into an ultra-fine dry mist without heat, water, or residue.',
  },
  {
    label: 'Elite Tower (A316-V2.0)',
    text: 'Glass and stainless steel commercial diffuser covering up to 900 m² (2,700 m³) with a 1,000 ml reservoir and optional IoT.',
  },
  {
    label: 'Botanical Oils',
    text: '100% waterless IFRA-certified fragrance concentrates formulated in Grasse for consistent longevity.',
  },
];

export default function AboutPage({ onExploreProducts, onContactUs }) {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'About Us | ALSAMA Scent';
    return () => {
      document.title = prevTitle;
    };
  }, []);

  return (
    <section className="pt-20 sm:pt-28 pb-10 sm:pb-section-sm lg:pb-section-lg bg-surface min-h-screen border-b border-outline-variant overflow-x-clip">
      <div className="max-w-5xl mx-auto px-3 sm:px-page-margin">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-10 items-center pb-8 sm:pb-12 border-b border-outline-variant">
          <div className="md:col-span-7 flex flex-col gap-3 sm:gap-4">
            <span className="font-label text-[10px] sm:text-label-sm uppercase text-tertiary">
              About ALSAMA Scent
            </span>
            <h1 className="font-display text-[24px] leading-[30px] sm:text-display-lg-mobile lg:text-display-lg text-on-surface uppercase break-words">
              Architecture In Atmosphere.
            </h1>
            <p className="font-body text-xs leading-relaxed sm:text-body-lg text-on-surface-variant text-pretty">
              ALSAMA Scent engineers architectural cold-air aroma diffusion systems for luxury
              hospitality, commercial venues, and modern residences. Combining metallic hardware
              precision with pure botanical oils, we craft unforgettable sensory environments.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
              <button
                type="button"
                onClick={onExploreProducts}
                className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary px-4 py-2.5 sm:px-gutter-xl sm:py-gutter-md rounded-xs font-label text-[11px] sm:text-label-lg uppercase whitespace-nowrap hover:bg-primary/90 transition-colors"
              >
                <span>Explore Products</span>
                <span className="material-symbols-outlined text-base sm:text-body-lg shrink-0" aria-hidden="true">
                  arrow_right_alt
                </span>
              </button>
              <button
                type="button"
                onClick={onContactUs}
                className="inline-flex items-center justify-center gap-2 bg-transparent text-primary border border-primary/35 px-4 py-2.5 sm:px-gutter-xl sm:py-gutter-md rounded-xs font-label text-[11px] sm:text-label-lg uppercase whitespace-nowrap hover:bg-primary-container transition-colors"
              >
                <span>Contact Us</span>
              </button>
            </div>
          </div>

          <div className="md:col-span-5">
            <div className="bg-pure-white border border-outline-variant rounded-xs p-2.5 sm:p-3">
              <div className="aspect-[4/3] md:aspect-[3/4] overflow-hidden bg-surface-container">
                <img
                  src={HERO_IMAGE_URL}
                  alt="ALSAMA Scent architectural aroma diffuser in a luxury interior"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 sm:pt-10 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {PILLARS.map((item) => (
            <div
              key={item.label}
              className="bg-pure-white border border-outline-variant rounded-xs p-4 sm:p-6 flex flex-col gap-1.5 sm:gap-2"
            >
              <h2 className="font-title text-base sm:text-title-lg text-on-surface">{item.label}</h2>
              <p className="font-body text-xs sm:text-body-md text-on-surface-variant text-pretty">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
