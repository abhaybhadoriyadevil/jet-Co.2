import { NOZZLE_IMAGE_URL, TECH_FEATURES } from '../data/catalog';

export default function Technology() {
  return (
    <section
      id="technology"
      className="py-section-sm lg:py-section-lg bg-surface-container border-b border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-page-margin">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 flex flex-col gap-6">
            <span className="font-label text-label-sm uppercase text-on-surface/80">
              Precision Engineering
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface uppercase">
              Cold-Air Micro-Nebulization.
            </h2>
            <div className="aspect-[4/3] overflow-hidden bg-pure-white border border-outline-variant rounded-xs">
              <img
                src={NOZZLE_IMAGE_URL}
                alt="Precision top nozzle of rectangular silver cold-air aroma diffuser emitting fine dry mist"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {TECH_FEATURES.map((feature) => (
              <div
                key={feature.title}
                className="bg-pure-white border border-outline-variant rounded-xs p-gutter-lg flex flex-col gap-2"
              >
                <span
                  className="material-symbols-outlined text-title-lg text-on-surface"
                  aria-hidden="true"
                >
                  {feature.icon}
                </span>
                <h3 className="font-body text-title-md text-on-surface">{feature.title}</h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
