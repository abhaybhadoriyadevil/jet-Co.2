import { PRODUCTS } from '../data/catalog';

export default function Products({ onSelectProduct, onViewAllProducts }) {
  return (
    <section
      id="products"
      className="py-section-sm lg:py-section-lg bg-pure-white border-b border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-page-margin">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-12">
          <div className="flex flex-col gap-2 sm:gap-3 max-w-xl">
            <span className="font-label text-[10px] sm:text-label-sm uppercase text-on-surface-variant">
              The Architectural Collection
            </span>
            <h2 className="font-headline text-[22px] leading-[28px] sm:text-headline-lg-mobile lg:text-headline-lg text-on-surface uppercase break-words">
              Three Signature Finishes.
            </h2>
          </div>
          <p className="font-body text-xs sm:text-body-md text-on-surface-variant max-w-md text-pretty">
            Milled from solid anodized aluminum and ceramic composites to disappear effortlessly
            into refined residential and commercial interiors.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-8 items-stretch">
          {PRODUCTS.map((product) => (
            <article
              key={product.id}
              className="card-3d-lift group bg-pure-white border border-outline-variant rounded-xs flex flex-col justify-between h-full hover:-translate-y-1.5"
            >
              <div
                onClick={() => onSelectProduct(product)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProduct(product);
                  }
                }}
                className="bg-surface aspect-[3/4] overflow-hidden cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
              >
                <img
                  src={product.image}
                  alt={product.alt}
                  className="w-full h-full object-cover transition-transform duration-surface-enter ease-surface-enter group-hover:scale-105"
                />
              </div>

              <div className="p-4 sm:p-gutter-lg flex flex-col gap-2 sm:gap-3 flex-1 justify-between">
                <div className="flex flex-col gap-1.5 sm:gap-2">
                  <header className="flex items-baseline justify-between gap-2">
                    <h3 className="font-title text-lg sm:text-title-lg text-on-surface">{product.name}</h3>
                  </header>
                  <p className="font-body text-xs sm:text-body-md text-on-surface-variant text-pretty">
                    {product.shortDesc}
                  </p>
                  <div className="pt-1 sm:pt-2 flex items-center gap-2 text-on-surface-variant">
                    <span className="material-symbols-outlined text-base sm:text-body-lg shrink-0" aria-hidden="true">
                      air
                    </span>
                    <span className="font-mono text-[11px] sm:text-mono-sm tabular-nums">{product.specLine}</span>
                  </div>
                </div>

                <footer className="pt-3 sm:pt-4 mt-1 sm:mt-2 border-t border-outline-variant flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="group/btn inline-flex items-center gap-1.5 sm:gap-2 text-primary font-label text-[11px] sm:text-label-lg uppercase focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                  >
                    <span>View Details</span>
                    <span
                      className="material-symbols-outlined text-base sm:text-body-lg transition-transform duration-state-change group-hover/btn:translate-x-1"
                      aria-hidden="true"
                    >
                      arrow_right_alt
                    </span>
                  </button>
                </footer>
              </div>
            </article>
          ))}
        </div>

        {onViewAllProducts && (
          <div className="mt-8 sm:mt-10 flex justify-center">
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
      </div>
    </section>
  );
}
