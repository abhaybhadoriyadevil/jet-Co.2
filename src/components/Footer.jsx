import { LOGO_URL } from '../data/catalog';

const FOOTER_NAV_LINKS = [
  { label: 'Home', href: '#home', page: 'home' },
  { label: 'Products', href: '#products', page: 'products' },
  { label: 'About Us', href: '#experience', page: 'about' },
  { label: 'Contact', href: '#contact', page: 'contact' },
];

export default function Footer({ onNavigate }) {
  const handleNavClick = (e, item) => {
    if (!onNavigate) return;
    e.preventDefault();
    if (item.page === 'products' || item.page === 'contact' || item.page === 'about') {
      onNavigate(item.page);
    } else {
      onNavigate('home', item.href);
    }
  };

  return (
    <footer id="contact" className="bg-pure-white pt-6 md:pt-section-sm pb-5 md:pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-page-margin">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-x-4 gap-y-5 md:gap-10 pb-6 md:pb-12 border-b border-outline-variant">
          <div className="col-span-2 md:col-span-5 flex flex-col gap-2 md:gap-4">
            <div className="flex items-center gap-2.5 md:gap-3">
              <img src={LOGO_URL} alt="Alsama Scent emblem" className="w-9 h-9 md:w-12 md:h-12 object-contain shrink-0" />
              <span className="font-brand text-lg md:text-2xl tracking-wide text-on-surface inline-flex items-baseline gap-1.5">
                <span className="font-black uppercase">ALSAMA</span>
                <span className="font-thin">Scent</span>
              </span>
            </div>
            <p className="font-body text-xs leading-relaxed md:text-body-md text-on-surface-variant max-w-xs">
              Architectural cold-air aroma diffusion systems crafted for luxury hospitality, modern
              workplaces, and private residences.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1 md:pt-2">
              <a
                href="#contact"
                aria-label="Instagram"
                title="Instagram"
                className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-outline-variant text-on-surface-variant hover:text-on-surface hover:border-on-surface/40 transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5.5" stroke="currentColor" strokeWidth="2" />
                  <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="2" />
                  <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
                </svg>
              </a>
              <a
                href="#contact"
                aria-label="LinkedIn"
                title="LinkedIn"
                className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-outline-variant text-on-surface-variant hover:text-on-surface hover:border-on-surface/40 transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                </svg>
              </a>
              <a
                href="#contact"
                aria-label="Pinterest"
                title="Pinterest"
                className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-outline-variant text-on-surface-variant hover:text-on-surface hover:border-on-surface/40 transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2a10 10 0 0 0-3.64 19.31c-.1-.83-.18-2.1.04-3 .2-.82 1.28-5.41 1.28-5.41s-.33-.65-.33-1.62c0-1.52.88-2.65 1.98-2.65.93 0 1.38.7 1.38 1.54 0 .94-.6 2.34-.91 3.64-.26 1.09.55 1.98 1.62 1.98 1.95 0 3.45-2.06 3.45-5.03 0-2.63-1.89-4.47-4.59-4.47-3.13 0-4.96 2.35-4.96 4.77 0 .95.36 1.96.82 2.51.09.11.1.21.08.32-.08.35-.27 1.09-.31 1.24-.05.2-.16.24-.37.15-1.39-.65-2.26-2.68-2.26-4.31 0-3.51 2.55-6.73 7.36-6.73 3.86 0 6.86 2.75 6.86 6.43 0 3.84-2.42 6.93-5.78 6.93-1.13 0-2.19-.59-2.55-1.28l-.7 2.65c-.25.97-.93 2.18-1.39 2.92A10 10 0 1 0 12 2Z" />
                </svg>
              </a>
            </div>
          </div>

          <div className="col-span-2 md:col-span-3 flex flex-col gap-2 md:gap-3">
            <span className="font-label text-[10px] md:text-label-sm uppercase text-on-surface">Navigation</span>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 md:flex-col md:items-start md:gap-3">
              {FOOTER_NAV_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item)}
                  className="font-body text-xs md:text-body-md text-on-surface-variant hover:text-on-surface transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div className="col-span-2 md:col-span-4 flex flex-col gap-2.5 md:gap-4">
            <span className="font-label text-[11px] md:text-label-sm uppercase text-on-surface">
              Concierge &amp; Studio
            </span>
            <div className="flex flex-col gap-2 md:gap-3 font-body text-xs md:text-body-md text-on-surface-variant">
              <div className="flex items-start gap-2">
                <span className="material-symbols-outlined text-base md:text-title-md text-on-surface shrink-0 mt-0.5" aria-hidden="true">
                  location_on
                </span>
                <span>
                  Level 4, Peninsula Corporate Park, Lower Parel, Mumbai, Maharashtra 400013, India
                </span>
              </div>
              <a
                href="tel:+912248905412"
                className="flex items-center gap-2 hover:text-on-surface transition-colors"
              >
                <span className="material-symbols-outlined text-base md:text-title-md text-on-surface shrink-0" aria-hidden="true">
                  call
                </span>
                <span className="font-mono text-[11px] md:text-mono-sm">+91 22 4890 5412</span>
              </a>
              <a
                href="mailto:concierge@alsamascent.com"
                className="flex items-center gap-2 hover:text-on-surface transition-colors min-w-0"
              >
                <span className="material-symbols-outlined text-base md:text-title-md text-on-surface shrink-0" aria-hidden="true">
                  mail
                </span>
                <span className="text-[11px] sm:text-xs md:text-body-md whitespace-nowrap">
                  concierge@alsamascent.com
                </span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-4 md:pt-8 flex items-center justify-center text-center">
          <span className="font-body text-[10px] sm:text-xs md:text-body-md text-on-surface-variant whitespace-nowrap">
            © 2026 ALSAMA Scent. All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  );
}
