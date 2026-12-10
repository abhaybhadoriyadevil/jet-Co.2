import { useState } from 'react';
import { LOGO_URL } from '../data/catalog';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Products', href: '#products' },
  { label: 'About Us', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ activePage = 'home', onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (e, item) => {
    if (!onNavigate) return;
    e.preventDefault();
    setMobileOpen(false);
    if (item.href === '#products') {
      onNavigate('products');
    } else {
      onNavigate('home', item.href);
    }
  };

  return (
    <header
      id="site-header"
      className={`fixed top-0 inset-x-0 z-50 text-on-primary transition-colors duration-state-change ease-state-change ${
        activePage === 'products'
          ? 'bg-primary/95 backdrop-blur-md border-b border-pure-white/10'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-page-margin h-14 flex items-center justify-between gap-6">
        <a
          href="#home"
          onClick={(e) => {
            if (onNavigate) {
              e.preventDefault();
              setMobileOpen(false);
              onNavigate('home', '#home');
            }
          }}
          className="flex items-center gap-2 shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-pure-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)]"
        >
          <img
            src={LOGO_URL}
            alt="JET CO. emblem"
            className="w-7 h-7 object-contain"
          />
          <span className="font-headline text-title-md tracking-widest uppercase text-on-primary">
            JET CO.
          </span>
        </a>

        <nav aria-label="Primary" className="hidden lg:flex items-center gap-7 drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)]">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleLinkClick(e, item)}
              className="font-label text-label-sm uppercase text-on-primary hover:text-on-primary/75 transition-colors duration-state-change"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <a
            href="#products"
            onClick={(e) => handleLinkClick(e, { href: '#products' })}
            className="hidden md:inline-flex items-center justify-center gap-2 px-5 py-2 rounded-xs font-label text-label-sm uppercase bg-pure-white text-primary hover:bg-primary-container transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pure-white"
          >
            <span>Explore Diffusers</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-on-primary hover:bg-pure-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-pure-white"
          >
            <span className="material-symbols-outlined text-title-md">
              {mobileOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-primary border-b border-pure-white/10 px-page-margin py-gutter-lg">
          <nav aria-label="Mobile" className="flex flex-col gap-4">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item)}
                className="font-label text-label-lg uppercase text-on-primary py-1"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#products"
              onClick={(e) => handleLinkClick(e, { href: '#products' })}
              className="mt-2 inline-flex items-center justify-center bg-pure-white text-primary px-gutter-lg py-gutter-md rounded-xs font-label text-label-lg uppercase"
            >
              <span>Explore Diffusers</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
