import { APPLICATIONS } from '../data/catalog';

export default function Applications() {
  return (
    <section
      id="applications"
      className="py-section-sm lg:py-section-lg bg-pure-white border-b border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-page-margin">
        <div className="flex flex-col gap-2 sm:gap-3 max-w-xl mb-8 sm:mb-12">
          <span className="font-label text-[10px] sm:text-label-sm uppercase text-on-surface-variant">
            Tailored Environments
          </span>
          <h2 className="font-headline text-[22px] leading-[28px] sm:text-headline-lg-mobile lg:text-headline-lg text-on-surface uppercase break-words">
            Where Atmosphere Matters.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 items-stretch">
          {APPLICATIONS.map((app) => (
            <article
              key={app.title}
              className="bg-pure-white border border-outline-variant rounded-xs overflow-hidden flex flex-col h-full"
            >
              <div className="aspect-[4/3] overflow-hidden bg-surface">
                <img src={app.image} alt={app.alt} className="w-full h-full object-cover" />
              </div>
              <div className="p-4 sm:p-gutter-lg flex flex-col gap-1.5 sm:gap-2">
                <h3 className="font-title text-lg sm:text-title-lg text-on-surface">{app.title}</h3>
                <p className="font-body text-xs sm:text-body-md text-on-surface-variant">{app.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
