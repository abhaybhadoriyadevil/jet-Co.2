const logoModules = import.meta.glob('../../assets/images/client images/*.png', {
  eager: true,
  import: 'default',
});

const CLIENT_LOGOS = Object.entries(logoModules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([filePath, src], idx) => ({
    id: `${idx}-${filePath}`,
    src,
    alt: `Client partner ${idx + 1}`,
  }));

export default function ClientLogos() {
  if (CLIENT_LOGOS.length === 0) return null;

  return (
    <section
      aria-label="Our Clients"
      className="py-6 sm:py-10 bg-pure-white border-b border-outline-variant overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-page-margin mb-4 sm:mb-7 text-center">
        <span className="font-label text-[10px] sm:text-label-sm uppercase tracking-widest text-on-surface-variant">
          Trusted By Leading Companies
        </span>
      </div>

      <div className="relative w-full overflow-hidden">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-24 z-10 bg-gradient-to-r from-pure-white to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-24 z-10 bg-gradient-to-l from-pure-white to-transparent"
          aria-hidden="true"
        />

        <div className="client-marquee-track flex w-max items-center">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              aria-hidden={dup === 1}
              className="flex shrink-0 items-center gap-6 sm:gap-12 lg:gap-16 pr-6 sm:pr-12 lg:pr-16"
            >
              {CLIENT_LOGOS.map((logo) => (
                <div
                  key={`${dup}-${logo.id}`}
                  className="flex items-center justify-center shrink-0 opacity-85 hover:opacity-100 transition-opacity"
                >
                  <img
                    src={logo.src}
                    alt={dup === 0 ? logo.alt : ''}
                    loading="lazy"
                    className="h-8 sm:h-12 lg:h-14 w-auto max-w-[92px] sm:max-w-[140px] lg:max-w-[160px] object-contain select-none"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
