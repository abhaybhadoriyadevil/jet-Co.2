import { EXPERIENCE_IMAGES } from '../data/catalog';

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-section-sm lg:py-section-lg bg-surface border-b border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center">
        <div className="lg:col-span-5 flex flex-col gap-4 sm:gap-6">
          <span className="font-label text-[10px] sm:text-label-sm uppercase text-on-surface-variant">
            Olfactory Architecture
          </span>
          <h2 className="font-headline text-[22px] leading-[28px] sm:text-headline-lg-mobile lg:text-headline-lg text-on-surface uppercase text-balance break-words">
            The Art of Scent. The Science of Atmosphere.
          </h2>
          <p className="font-body text-xs leading-relaxed sm:text-body-lg text-on-surface-variant text-pretty">
            Scent is the first impression of a room and the longest-lasting memory of a brand.
            Intelligent cold-air diffusion calibrates fragrance density to air volume and time of
            day, transforming living rooms, hotel lobbies, offices, and boutiques into cohesive
            sensory environments.
          </p>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 pt-3 border-t border-outline-variant">
            <div className="flex flex-col gap-0.5 sm:gap-1">
              <span className="font-body text-sm sm:text-title-md text-on-surface">Residential Calm</span>
              <span className="font-body text-xs sm:text-body-md text-on-surface-variant">
                Botanical rituals for private sanctuaries.
              </span>
            </div>
            <div className="flex flex-col gap-0.5 sm:gap-1">
              <span className="font-body text-sm sm:text-title-md text-on-surface">Hospitality Identity</span>
              <span className="font-body text-xs sm:text-body-md text-on-surface-variant">
                Unforgettable arrival signatures at scale.
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 grid grid-cols-12 gap-4">
          {EXPERIENCE_IMAGES.map((img, idx) => (
            <div
              key={idx}
              className={`${img.className} overflow-hidden bg-pure-white border border-outline-variant rounded-xs`}
            >
              <img src={img.src} alt={img.alt} className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
