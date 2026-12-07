import { LOGO_URL, PRODUCTS } from '../data/catalog';

export default function Footer({ onSelectProduct }) {

  return (
    <footer id="contact" className="bg-pure-white pt-section-sm pb-10">
      <div className="max-w-7xl mx-auto px-page-margin">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-outline-variant">
          <div className="md:col-span-4 flex flex-col gap-4">
            <div className="flex items-center gap-2.5">
              <img src={LOGO_URL} alt="JET CO. emblem" className="w-8 h-8 object-contain" />
              <span className="font-headline text-title-lg tracking-widest uppercase text-on-surface">
                JET CO.
              </span>
            </div>
            <p className="font-body text-body-md text-on-surface-variant max-w-xs">
              Architectural cold-air aroma diffusion systems crafted for luxury hospitality, modern
              workplaces, and private residences.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <a
                href="#contact"
                className="font-label text-label-sm uppercase text-on-surface-variant hover:text-on-surface"
              >
                Instagram
              </a>
              <a
                href="#contact"
                className="font-label text-label-sm uppercase text-on-surface-variant hover:text-on-surface"
              >
                LinkedIn
              </a>
              <a
                href="#contact"
                className="font-label text-label-sm uppercase text-on-surface-variant hover:text-on-surface"
              >
                Pinterest
              </a>
            </div>
          </div>

          <div className="md:col-span-2 flex flex-col gap-3">
            <span className="font-label text-label-sm uppercase text-on-surface">Navigation</span>
            <a
              href="#home"
              className="font-body text-body-md text-on-surface-variant hover:text-on-surface"
            >
              Home
            </a>
            <a
              href="#products"
              className="font-body text-body-md text-on-surface-variant hover:text-on-surface"
            >
              Products
            </a>
            <a
              href="#applications"
              className="font-body text-body-md text-on-surface-variant hover:text-on-surface"
            >
              Applications
            </a>
          </div>

          <div className="md:col-span-2 flex flex-col gap-3">
            <span className="font-label text-label-sm uppercase text-on-surface">Collection</span>
            {PRODUCTS.map((product) => (
              <button
                key={product.id}
                type="button"
                onClick={() => onSelectProduct(product)}
                className="text-left font-body text-body-md text-on-surface-variant hover:text-on-surface"
              >
                {product.name}
              </button>
            ))}
            <a
              href="#experience"
              className="font-body text-body-md text-on-surface-variant hover:text-on-surface"
            >
              Botanical Oils
            </a>
          </div>

          <div className="md:col-span-4 flex flex-col gap-4">
            <span className="font-label text-label-sm uppercase text-on-surface">
              Concierge &amp; Studio
            </span>
            <div className="flex flex-col gap-3 font-body text-body-md text-on-surface-variant">
              <div className="flex items-start gap-2.5">
                <span className="material-symbols-outlined text-title-md text-on-surface shrink-0 mt-0.5" aria-hidden="true">
                  location_on
                </span>
                <span>
                  Level 4, Peninsula Corporate Park, Lower Parel, Mumbai, Maharashtra 400013, India
                </span>
              </div>
              <a
                href="tel:+912248905412"
                className="flex items-center gap-2.5 hover:text-on-surface transition-colors"
              >
                <span className="material-symbols-outlined text-title-md text-on-surface shrink-0" aria-hidden="true">
                  call
                </span>
                <span className="font-mono text-mono-sm">+91 22 4890 5412</span>
              </a>
              <a
                href="mailto:concierge@jetco.in"
                className="flex items-center gap-2.5 hover:text-on-surface transition-colors"
              >
                <span className="material-symbols-outlined text-title-md text-on-surface shrink-0" aria-hidden="true">
                  mail
                </span>
                <span>concierge@jetco.in</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-body text-body-md text-on-surface-variant">
            © 2026 JET CO. All rights reserved.
          </span>
          <div className="flex items-center gap-6">
            <a
              href="#contact"
              className="font-body text-body-md text-on-surface-variant hover:text-on-surface"
            >
              Privacy Policy
            </a>
            <a
              href="#contact"
              className="font-body text-body-md text-on-surface-variant hover:text-on-surface"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
