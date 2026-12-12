import ContactFormCard from './ContactFormCard';

export default function FinalCTA() {
  return (
    <section
      id="home-contact"
      className="py-10 sm:py-section-sm lg:py-section-lg bg-surface-container border-b border-outline-variant overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-2.5 sm:px-page-margin">
        <div className="flex flex-col items-center text-center gap-1.5 sm:gap-2 max-w-2xl mx-auto pb-6 sm:pb-8 px-1.5 sm:px-0">
          <h2 className="font-display text-[24px] leading-[30px] sm:text-display-lg-mobile lg:text-display-lg text-on-surface uppercase break-words">
            Get In Touch.
          </h2>
          <p className="font-body text-xs sm:text-body-lg text-on-surface/80 text-pretty">
            Connect with our fragrance technology team for product specifications, commercial
            installations, or bespoke scenting consultations.
          </p>
        </div>

        <ContactFormCard />
      </div>
    </section>
  );
}
