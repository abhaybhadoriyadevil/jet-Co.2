import { STANDARDS } from '../data/catalog';

export default function WhyChooseUs() {
  return (
    <section className="py-section-sm lg:py-section-lg bg-surface border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-4 sm:px-page-margin">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-start">
          <div className="lg:col-span-4 flex flex-col gap-2 sm:gap-3">
            <span className="font-label text-[10px] sm:text-label-sm uppercase text-on-surface-variant">
              The Alsama Scent Standard
            </span>
            <h2 className="font-headline text-[22px] leading-[28px] sm:text-headline-lg-mobile lg:text-headline-lg text-on-surface uppercase break-words">
              Crafted Without Compromise.
            </h2>
          </div>

          <div className="lg:col-span-8 divide-y divide-outline-variant border-t border-b border-outline-variant">
            {STANDARDS.map((item) => (
              <div
                key={item.title}
                className="py-3.5 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-2"
              >
                <h3 className="font-body text-sm sm:text-title-md text-on-surface">{item.title}</h3>
                <p className="font-body text-xs sm:text-body-md text-on-surface-variant max-w-md">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
