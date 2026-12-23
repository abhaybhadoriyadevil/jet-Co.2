import { useState, useEffect, useCallback } from 'react';
import platformImg from '../../assets/images/plateform.png';
import sereneInteriorImg from '../../assets/images/scent-marketing/scent-marketing-hero.jpg';
import hotelLobbyImg from '../../assets/images/scent-marketing/scent-pillar-1-room.jpg';
import loungeImg from '../../assets/images/scent-marketing/scent-pillar-3-science.jpg';
import boutiqueImg from '../../assets/images/scent-marketing/scent-pillar-2-signature.png';
import livingRoomImg from '../../assets/images/scent-marketing/scent-pillar-4-memory.jpg';
import { SIGNATURE_BOTTLES as BOTTLES } from '../data/catalog';

const AUTO_SLIDE_MS = 3500;

const SCENT_MARKETING_PILLARS = [
  {
    id: 'pleasant-room',
    number: '01',
    title: 'More Than Just a Pleasant Room',
    image: hotelLobbyImg,
    alt: 'Serene five-star hotel lobby with limestone architecture',
    paragraphs: [
      'It’s easy to mistake scent marketing for simply masking odors or spraying a nice fragrance in the air. In reality, it is a strategic branding tool. It takes your company’s identity, core message, and target audience and translates them into a cohesive sensory experience.',
      "When paired with visual, audio, and hospitality cues, fragrance doesn't just decorate a room—it amplifies the entire brand experience. It quietly shapes customer behavior, invites people to linger longer, and builds an emotional connection that stays with them long after they walk out the door.",
    ],
  },
  {
    id: 'signature-scent',
    number: '02',
    title: 'The Power of a Signature Scent',
    image: boutiqueImg,
    alt: 'Minimalist luxury retail boutique with travertine plinths',
    paragraphs: [
      "You wouldn't launch a major business without a clear visual identity, a color palette, or a distinct tone of voice. Yet so many brands overlook the one sense that bypasses conscious skepticism entirely.",
      'When AlSama Scent partners with a business to design an exclusive signature fragrance, that scent becomes a defining part of your brand’s identity. It is a distinctive, proprietary signature that signals who you are before a single word is spoken. Over time, guests begin to link that exact aroma with your standards, your atmosphere, and the care you put into every detail.',
    ],
  },
  {
    id: 'science-connection',
    number: '03',
    title: 'The Science Behind the Instant Connection',
    image: loungeImg,
    alt: 'Calm modern executive office lounge in natural daylight',
    paragraphs: [
      'Why does smell work faster than almost any other marketing cue? It comes down to how the human brain is wired.',
      'While most senses route through cognitive filters before registering a reaction, scent takes a direct shortcut. Receptors in the nose connect straight to the olfactory bulb and the limbic system—the part of the brain that governs emotion and long-term memory. That direct pathway is why our sense of smell is believed to influence 75% of our daily emotions, and why a single familiar note can instantly transport you back to a specific time, place, or feeling.',
    ],
  },
  {
    id: 'memory-visuals',
    number: '04',
    title: 'Memory That Outlasts Visuals',
    image: livingRoomImg,
    alt: 'Sunlit luxury minimalist living room with rectangular aroma diffuser',
    paragraphs: [
      "In a world overflowing with digital ads and visual noise, attention is fleeting. Scent offers staying power that screens simply can't match.",
      'According to the Sense of Smell Institute, humans can recognize roughly 10,000 different odors. Even more remarkably, we recall smells with 65% accuracy after one year—compared to recalling only 50% of visuals after just three months.',
      "Think about what that means for your brand: a billboard might be forgotten by the end of the week, and a social media post disappears in seconds, but the way your space smelled can linger in a customer's memory for an entire year.",
    ],
  },
];

const SCENT_STATS = [
  { value: '75%', label: 'Daily emotions influenced by smell' },
  { value: '10,000', label: 'Distinct odors humans can recognize' },
  { value: '65%', label: 'Scent recall after 1 year vs. 50% visuals at 3 mos' },
];

export default function Products({ onViewAllProducts }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [openPillarId, setOpenPillarId] = useState(SCENT_MARKETING_PILLARS[0].id);

  const goTo = useCallback((index) => {
    setActiveIndex(((index % BOTTLES.length) + BOTTLES.length) % BOTTLES.length);
  }, []);

  const next = useCallback(() => {
    goTo(activeIndex + 1);
  }, [activeIndex, goTo]);

  const prev = useCallback(() => {
    goTo(activeIndex - 1);
  }, [activeIndex, goTo]);

  useEffect(() => {
    if (isPaused) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % BOTTLES.length);
    }, AUTO_SLIDE_MS);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  return (
    <section
      id="products"
      className="py-section-sm lg:py-section-lg bg-pure-white border-b border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-page-margin">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-12">
          <div className="flex flex-col gap-2 sm:gap-3 max-w-xl">
            <span className="font-label text-[10px] sm:text-label-sm uppercase text-on-surface-variant">
              The Botanical Collection
            </span>
            <h2 className="font-headline text-[22px] leading-[28px] sm:text-headline-lg-mobile lg:text-headline-lg text-on-surface uppercase break-words">
              Eight Signature Fragrances.
            </h2>
          </div>
          <p className="font-body text-xs sm:text-body-md text-on-surface-variant max-w-md text-pretty">
            100% waterless, German-formulated 500 ml diffuser essential oils crafted for pure
            cold-air atomization across refined residences and hospitality spaces.
          </p>
        </div>
      </div>

      {/* Full-Width Platform Stage + Auto-Sliding Bottles */}
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="relative w-full overflow-hidden bg-[#070709]"
      >
        {/* Background Platform Image */}
        <div className="relative w-full min-h-[250px] sm:min-h-[440px] lg:min-h-[520px] flex items-center justify-center">
          <img
            src={platformImg}
            alt="Luxury dark marble podium stage"
            className="absolute inset-0 w-full h-full object-cover object-center select-none pointer-events-none"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/25 pointer-events-none"
            aria-hidden="true"
          />

            {/* Sliding Bottles Centered on Podium */}
            <div className="relative z-10 w-full h-[240px] sm:h-[380px] lg:h-[450px] flex items-center justify-center pointer-events-none">
              {BOTTLES.map((bottle, idx) => {
                const offset = idx - activeIndex;
                const wrappedOffset =
                  offset > BOTTLES.length / 2
                    ? offset - BOTTLES.length
                    : offset < -BOTTLES.length / 2
                      ? offset + BOTTLES.length
                      : offset;
                const isActive = idx === activeIndex;

                return (
                  <div
                    key={bottle.id}
                    aria-hidden={!isActive}
                    style={{
                      transform: `translateX(${wrappedOffset * 115}%) scale(${isActive ? 1 : 0.72})`,
                      opacity: isActive ? 1 : Math.abs(wrappedOffset) === 1 ? 0.22 : 0,
                      zIndex: isActive ? 15 : 5,
                    }}
                    className="absolute inset-0 flex items-center justify-center pb-5 sm:pb-7 lg:pb-8 transition-all duration-700 ease-out"
                  >
                    <div className="relative flex flex-col items-center">
                      <img
                        src={bottle.image}
                        alt={`${bottle.name} — ${bottle.notes}`}
                        className="relative z-10 h-[155px] sm:h-[290px] lg:h-[345px] w-auto object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.85)] select-none"
                      />
                      <div
                        className="w-28 sm:w-48 lg:w-56 h-4 sm:h-6 -mt-2.5 sm:-mt-3 rounded-full bg-black/80 blur-md"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Prev / Next Arrow Buttons */}
            <button
              type="button"
              onClick={prev}
              aria-label="Previous bottle"
              className="absolute left-2 sm:left-5 top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center w-8 h-8 sm:w-11 sm:h-11 rounded-full bg-black/55 hover:bg-black/85 border border-white/20 text-white backdrop-blur-md transition-all hover:scale-105 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            >
              <span className="material-symbols-outlined text-base sm:text-2xl" aria-hidden="true">
                chevron_left
              </span>
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next bottle"
              className="absolute right-2 sm:right-5 top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center w-8 h-8 sm:w-11 sm:h-11 rounded-full bg-black/55 hover:bg-black/85 border border-white/20 text-white backdrop-blur-md transition-all hover:scale-105 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            >
              <span className="material-symbols-outlined text-base sm:text-2xl" aria-hidden="true">
                chevron_right
              </span>
            </button>
          </div>

        </div>

      {/* Scent Marketing Editorial Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-page-margin mt-10 sm:mt-16">
        <div className="border-t border-outline-variant pt-8 sm:pt-12">
          {/* Intro + Science Stats */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch mb-8 sm:mb-12">
            <div className="lg:col-span-7 flex flex-col justify-between gap-5 sm:gap-6">
              <div className="flex flex-col gap-3 sm:gap-4">
                <span className="font-label text-[10px] sm:text-label-sm uppercase tracking-[0.2em] text-on-surface-variant">
                  Scent Marketing
                </span>
                <h3 className="font-headline text-[20px] leading-[27px] sm:text-[28px] sm:leading-[36px] lg:text-[32px] lg:leading-[40px] text-on-surface text-balance">
                  Beyond the Aesthetic: Why Scent Marketing Is Your Brand’s Most Powerful Secret Weapon
                </h3>
                <p className="font-body text-xs sm:text-body-md text-on-surface-variant leading-relaxed text-pretty">
                  When you walk into a favorite hotel lobby, a luxury boutique, or a welcoming spa,
                  what hits you first? Before you register the lighting, the curated playlist, or the
                  architectural design, you notice how the space feels—and more often than not, that
                  feeling starts with a scent.
                </p>
                <p className="font-body text-xs sm:text-body-md text-on-surface leading-relaxed font-medium text-pretty">
                  That is the power of scent marketing: a form of sensory branding designed
                  specifically around the sense of smell.
                </p>
              </div>

              {/* Science Stat Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
                {SCENT_STATS.map((stat) => (
                  <div
                    key={stat.value}
                    className="bg-surface border border-outline-variant rounded-xs px-3.5 py-2.5 sm:p-4 flex flex-row sm:flex-col items-center sm:items-start gap-3 sm:gap-1"
                  >
                    <span className="font-headline text-[22px] sm:text-[26px] leading-none text-primary min-w-[74px] sm:min-w-0 shrink-0">
                      {stat.value}
                    </span>
                    <span className="font-body text-xs text-on-surface-variant leading-snug">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Editorial Visual */}
            <div className="lg:col-span-5">
              <div className="relative h-full min-h-[210px] sm:min-h-[280px] lg:min-h-[340px] overflow-hidden rounded-xs border border-outline-variant bg-surface">
                <img
                  src={sereneInteriorImg}
                  alt="Luxury hotel lobby with delicate aromatic mist in golden-hour light"
                  loading="lazy"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </div>

          {/* 4 Pillars: Compact Accordion on Mobile, Clean 2-Column Grid on Desktop */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-6 mb-6 sm:mb-8">
            {SCENT_MARKETING_PILLARS.map((pillar) => {
              const isOpen = openPillarId === pillar.id;
              return (
                <div
                  key={pillar.id}
                  className="bg-surface/60 border border-outline-variant rounded-xs overflow-hidden transition-colors flex flex-col"
                >
                  {/* Desktop Card Image */}
                  <div className="hidden md:block aspect-[16/9] w-full overflow-hidden border-b border-outline-variant bg-surface">
                    <img
                      src={pillar.image}
                      alt={pillar.alt}
                      loading="lazy"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>

                  {/* Mobile Accordion Toggle Header */}
                  <button
                    type="button"
                    onClick={() => setOpenPillarId(isOpen ? null : pillar.id)}
                    aria-expanded={isOpen}
                    className="w-full md:hidden flex items-center justify-between gap-3 px-4 py-3.5 text-left"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="font-label text-[10px] text-primary shrink-0">
                        {pillar.number}
                      </span>
                      <h4 className="font-headline text-[15px] leading-[20px] text-on-surface">
                        {pillar.title}
                      </h4>
                    </div>
                    <span
                      className="material-symbols-outlined text-lg text-on-surface-variant shrink-0 transition-transform duration-200"
                      style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                      aria-hidden="true"
                    >
                      expand_more
                    </span>
                  </button>

                  {/* Desktop Static Header */}
                  <div className="hidden md:flex items-center gap-3 px-6 pt-5 pb-2">
                    <span className="font-label text-[11px] text-primary tracking-[0.16em]">
                      {pillar.number}
                    </span>
                    <h4 className="font-headline text-[20px] leading-[26px] text-on-surface">
                      {pillar.title}
                    </h4>
                  </div>

                  {/* Body: Collapsible on Mobile, Always Visible on Desktop */}
                  <div
                    className={`${
                      isOpen ? 'block' : 'hidden'
                    } md:block px-4 pb-4 md:px-6 md:pb-6 md:pt-1 space-y-2.5 sm:space-y-3`}
                  >
                    <div className="md:hidden aspect-[16/9] w-full overflow-hidden rounded-xs border border-outline-variant mb-3">
                      <img
                        src={pillar.image}
                        alt={pillar.alt}
                        loading="lazy"
                        className="w-full h-full object-cover object-center"
                      />
                    </div>
                    {pillar.paragraphs.map((text, index) => (
                      <p
                        key={index}
                        className="font-body text-xs sm:text-sm text-on-surface-variant leading-relaxed text-pretty"
                      >
                        {text}
                      </p>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Closing Brand Callout */}
          <div className="bg-primary text-on-primary rounded-xs p-5 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-6">
            <div className="max-w-3xl space-y-2">
              <h4 className="font-headline text-[18px] leading-[24px] sm:text-[24px] sm:leading-[30px] text-white">
                Ready to Define Your Brand’s Signature Scent?
              </h4>
              <p className="font-body text-xs sm:text-sm text-white/80 leading-relaxed text-pretty">
                Great spaces are designed to be seen; unforgettable spaces are designed to be felt.
                Whether you run a hotel, a retail flagship, an office, or a wellness studio, AlSama
                Scent helps you turn everyday visits into lasting brand equity with custom-crafted
                fragrances tailored to your identity.
              </p>
            </div>
            {onViewAllProducts && (
              <button
                type="button"
                onClick={onViewAllProducts}
                className="inline-flex items-center justify-center gap-2 bg-white text-primary px-5 py-2.5 sm:px-6 sm:py-3 rounded-xs font-label text-[11px] sm:text-label-lg uppercase whitespace-nowrap shrink-0 transition-colors hover:bg-white/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Explore All Categories</span>
                <span className="material-symbols-outlined text-base sm:text-body-lg shrink-0" aria-hidden="true">
                  arrow_right_alt
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
