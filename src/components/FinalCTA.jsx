export default function FinalCTA() {
  return (
    <section className="py-section-lg bg-surface-container border-b border-outline-variant">
      <div className="max-w-4xl mx-auto px-page-margin text-center flex flex-col items-center gap-6">
        <span className="font-label text-label-sm uppercase text-on-surface/80">
          Begin Your Ritual
        </span>
        <h2 className="font-display text-[26px] leading-[32px] sm:text-display-lg-mobile lg:text-display-lg text-on-surface uppercase text-balance break-words">
          Make Every Space Unforgettable.
        </h2>
        <p className="font-body text-body-lg text-on-surface/80 max-w-xl text-pretty">
          Select your architectural diffuser finish and pair it with our signature botanical oil
          collection.
        </p>
        <a
          href="#products"
          className="mt-2 inline-flex items-center justify-center gap-2 bg-primary text-on-primary px-gutter-xl py-gutter-md rounded-xs font-label text-label-lg uppercase transition-colors duration-state-change ease-state-change hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <span>Explore Our Collection</span>
        </a>
      </div>
    </section>
  );
}
