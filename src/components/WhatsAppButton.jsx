export default function WhatsAppButton() {
  const phone = '919304285586';
  const message = encodeURIComponent(
    'Hello ALSAMA Scent, I would like to inquire about your luxury aroma diffusers.'
  );
  const href = `https://wa.me/${phone}?text=${message}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp (+91 93042 85586)"
      title="Chat on WhatsApp"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#5A5C3D]/80 backdrop-blur-md border border-pure-white/20 text-pure-white shadow-lg hover:bg-[#5A5C3D]/95 hover:scale-105 active:scale-95 transition-all duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pure-white"
    >
      <svg
        viewBox="0 0 32 32"
        className="w-8 h-8 fill-current"
        aria-hidden="true"
      >
        <path d="M16.002 3C8.832 3 3 8.832 3 16c0 2.29.602 4.525 1.745 6.494L3.06 28.94l6.597-1.653A12.94 12.94 0 0 0 16.002 29C23.17 29 29 23.168 29 16S23.17 3 16.002 3Zm0 23.62a10.58 10.58 0 0 1-5.405-1.482l-.388-.23-3.914.98 1.045-3.816-.252-.4A10.556 10.556 0 0 1 5.38 16c0-5.857 4.765-10.62 10.622-10.62 5.856 0 10.62 4.763 10.62 10.62 0 5.856-4.764 10.62-10.62 10.62Zm5.825-7.953c-.32-.16-1.89-.933-2.182-1.04-.293-.107-.506-.16-.72.16-.213.32-.826 1.04-1.013 1.253-.186.214-.373.24-.692.08-.32-.16-1.35-.498-2.57-1.586-.95-.847-1.592-1.893-1.778-2.212-.187-.32-.02-.493.14-.652.144-.143.32-.373.48-.56.16-.186.213-.32.32-.532.106-.214.053-.4-.027-.56-.08-.16-.72-1.732-.986-2.372-.26-.624-.524-.54-.72-.55l-.613-.01c-.213 0-.56.08-.853.4-.293.32-1.12 1.093-1.12 2.665s1.146 3.092 1.306 3.305c.16.214 2.256 3.445 5.465 4.83.763.33 1.359.527 1.824.674.766.244 1.463.21 2.014.127.614-.092 1.89-.773 2.156-1.52.266-.746.266-1.386.186-1.52-.08-.133-.293-.213-.613-.373Z" />
      </svg>
    </a>
  );
}
