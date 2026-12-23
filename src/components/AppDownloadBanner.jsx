import { LOGO_URL, ELITE_TOWER_IMAGES } from '../data/catalog';

function PlayStoreIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" aria-hidden="true">
      <path
        fill="#00D2FF"
        d="M3.18 2.45A1.65 1.65 0 0 0 2.8 3.5v17c0 .42.14.79.38 1.05l.11.1 9.53-9.53v-.23L3.29 2.36l-.11.09Z"
      />
      <path
        fill="#00F076"
        d="m16.01 15.29-3.19-3.18v-.22l3.19-3.18.08.05 3.77 2.14c1.08.61 1.08 1.62 0 2.23l-3.77 2.14-.08.02Z"
      />
      <path
        fill="#FFBC00"
        d="m16.09 15.27-3.27-3.27-9.64 9.64c.35.37.94.42 1.61.04l11.3-6.41Z"
      />
      <path
        fill="#FF3A44"
        d="M16.09 8.73 4.79 2.32c-.67-.38-1.26-.33-1.61.04l9.64 9.64 3.27-3.27Z"
      />
    </svg>
  );
}

function AppleStoreIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0 fill-current" aria-hidden="true">
      <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43Zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45Z" />
    </svg>
  );
}

export default function AppDownloadBanner() {
  return (
    <section
      aria-label="ALSAMA Scent Mobile App"
      className="relative w-full overflow-hidden bg-gradient-to-r from-[#071426] via-[#0C213E] to-[#102C52] border-y border-sky-300/15 py-6 sm:py-10"
    >
      {/* Subtle blue ambient glow behind diffuser */}
      <div
        className="pointer-events-none absolute right-6 md:right-24 top-1/2 -translate-y-1/2 w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-sky-400/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-20 top-0 w-72 h-72 rounded-full bg-blue-500/10 blur-3xl"
        aria-hidden="true"
      />

      {/* Mobile Background Half-Image Diffuser */}
      <div
        className="pointer-events-none md:hidden absolute -right-8 -bottom-8 w-52 h-52 opacity-45"
        aria-hidden="true"
      >
        <img
          src={ELITE_TOWER_IMAGES.studioFront}
          alt=""
          className="w-full h-full object-contain select-none"
        />
      </div>
      <div
        className="pointer-events-none md:hidden absolute inset-0 bg-gradient-to-r from-[#071426]/95 via-[#0C213E]/80 to-[#102C52]/35"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-page-margin">
        <div className="flex flex-col md:flex-row items-center justify-between gap-5 md:gap-10">
          {/* Left: Logo, Copy & Premium Store Buttons */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left gap-2 sm:gap-3 max-w-xl w-full">
            <div className="flex items-center gap-2">
              <img
                src={LOGO_URL}
                alt="ALSAMA Scent"
                className="w-7 h-7 sm:w-9 sm:h-9 object-contain shrink-0"
              />
              <span className="font-brand text-sm sm:text-lg tracking-wide text-white inline-flex items-baseline gap-1.5">
                <span className="font-black uppercase">ALSAMA</span>
                <span className="font-thin text-sky-200/90">Scent</span>
              </span>
            </div>

            <h2 className="font-headline text-lg sm:text-2xl lg:text-3xl text-white uppercase tracking-tight leading-snug">
              Smart Scenting In Your Hands.
            </h2>

            <p className="font-body text-[11px] sm:text-sm text-sky-100/80 leading-relaxed max-w-md">
              Schedule diffusion, adjust mist intensity, and monitor real-time oil levels from
              anywhere with the ALSAMA Scent app.
            </p>

            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-center md:justify-start gap-2.5 sm:gap-3.5 pt-1.5 w-full sm:w-auto max-w-[320px] sm:max-w-none">
              <a
                href="#contact"
                aria-label="Get it on Google Play"
                className="group inline-flex items-center justify-center gap-2.5 bg-[#091322]/90 hover:bg-[#0D1C33] text-white border border-white/20 hover:border-sky-300/60 px-3 py-2 sm:px-5 sm:py-2.5 rounded-md shadow-[0_8px_24px_rgba(0,0,0,0.45)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
              >
                <PlayStoreIcon />
                <span className="flex flex-col text-left leading-tight">
                  <span className="font-mono text-[8px] sm:text-[9px] uppercase tracking-widest text-sky-200/75">
                    Get it on
                  </span>
                  <span className="font-label text-xs sm:text-sm font-semibold tracking-wide whitespace-nowrap">
                    Google Play
                  </span>
                </span>
              </a>

              <a
                href="#contact"
                aria-label="Download on the App Store"
                className="group inline-flex items-center justify-center gap-2.5 bg-[#091322]/90 hover:bg-[#0D1C33] text-white border border-white/20 hover:border-sky-300/60 px-3 py-2 sm:px-5 sm:py-2.5 rounded-md shadow-[0_8px_24px_rgba(0,0,0,0.45)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
              >
                <AppleStoreIcon />
                <span className="flex flex-col text-left leading-tight">
                  <span className="font-mono text-[8px] sm:text-[9px] uppercase tracking-widest text-sky-200/75 whitespace-nowrap">
                    Download on the
                  </span>
                  <span className="font-label text-xs sm:text-sm font-semibold tracking-wide whitespace-nowrap">
                    App Store
                  </span>
                </span>
              </a>
            </div>
          </div>

          {/* Right (Desktop): A-H333 Product Image */}
          <div className="hidden md:flex shrink-0 items-center justify-center relative">
            <img
              src={ELITE_TOWER_IMAGES.studioFront}
              alt="ALSAMA Scent A-H333 Smart HVAC Aroma Diffuser"
              className="relative z-10 h-40 lg:h-44 w-auto object-contain drop-shadow-[0_16px_28px_rgba(0,0,0,0.75)] select-none"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
