import { useEffect } from 'react';
import ContactFormCard from './ContactFormCard';

export default function ContactPage() {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'Contact Us | ALSAMA Scent';
    return () => {
      document.title = prevTitle;
    };
  }, []);

  return (
    <section className="pt-20 sm:pt-28 pb-10 sm:pb-section-sm lg:pb-section-lg bg-surface min-h-screen border-b border-outline-variant overflow-x-clip">
      <div className="max-w-7xl mx-auto px-2.5 sm:px-page-margin">
        <div className="flex flex-col gap-3 sm:gap-5 pb-6 sm:pb-8 px-1.5 sm:px-0">
          <div className="flex flex-col items-center text-center gap-1.5 sm:gap-2 max-w-2xl mx-auto">
            <h1 className="font-display text-[24px] leading-[30px] sm:text-display-lg-mobile lg:text-display-lg text-on-surface uppercase break-words">
              Get In Touch.
            </h1>
            <p className="font-body text-xs sm:text-body-lg text-on-surface-variant text-pretty">
              Connect with our fragrance technology team for product specifications, commercial
              installations, or bespoke scenting consultations.
            </p>
          </div>
        </div>

        <ContactFormCard />
      </div>
    </section>
  );
}
