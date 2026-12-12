import { useState } from 'react';

export default function ContactFormCard({ productContext = '' }) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-pure-white border border-outline-variant rounded-xs p-3 sm:p-8">
      {submitted ? (
        <div className="flex flex-col gap-3 py-4">
          <div className="flex items-center gap-2 text-primary">
            <span className="material-symbols-outlined shrink-0">check_circle</span>
            <h3 className="font-title text-lg sm:text-title-lg text-on-surface">Inquiry Sent</h3>
          </div>
          <p className="font-body text-xs sm:text-body-md text-on-surface-variant">
            Thank you, {form.firstName || 'valued client'}. Our ALSAMA Scent team has received your
            message{productContext ? ` regarding the ${productContext}` : ''} and will reach out
            shortly.
          </p>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setForm({ firstName: '', lastName: '', email: '', phone: '', message: '' });
            }}
            className="self-start mt-2 bg-primary text-on-primary px-gutter-lg py-2.5 rounded-xs font-label text-xs sm:text-label-sm uppercase hover:bg-primary/90 transition-colors"
          >
            Send Another Inquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 sm:gap-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            <div className="min-w-0">
              <label
                htmlFor="contact-first-name"
                className="font-label text-[10px] sm:text-label-sm uppercase text-on-surface block mb-1.5"
              >
                First Name *
              </label>
              <input
                id="contact-first-name"
                type="text"
                required
                value={form.firstName}
                onChange={(e) => setForm((p) => ({ ...p, firstName: e.target.value }))}
                placeholder="First name"
                className="w-full bg-surface border border-outline-variant rounded-xs px-3 py-2 sm:px-3.5 sm:py-2.5 font-body text-sm sm:text-body-md text-on-surface focus:border-primary focus:ring-0"
              />
            </div>
            <div className="min-w-0">
              <label
                htmlFor="contact-last-name"
                className="font-label text-[10px] sm:text-label-sm uppercase text-on-surface block mb-1.5"
              >
                Last Name *
              </label>
              <input
                id="contact-last-name"
                type="text"
                required
                value={form.lastName}
                onChange={(e) => setForm((p) => ({ ...p, lastName: e.target.value }))}
                placeholder="Last name"
                className="w-full bg-surface border border-outline-variant rounded-xs px-3 py-2 sm:px-3.5 sm:py-2.5 font-body text-sm sm:text-body-md text-on-surface focus:border-primary focus:ring-0"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            <div className="min-w-0">
              <label
                htmlFor="contact-email"
                className="font-label text-[10px] sm:text-label-sm uppercase text-on-surface block mb-1.5"
              >
                Email Address *
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                placeholder="you@company.com"
                className="w-full bg-surface border border-outline-variant rounded-xs px-3 py-2 sm:px-3.5 sm:py-2.5 font-body text-sm sm:text-body-md text-on-surface focus:border-primary focus:ring-0"
              />
            </div>
            <div className="min-w-0">
              <label
                htmlFor="contact-phone"
                className="font-label text-[10px] sm:text-label-sm uppercase text-on-surface block mb-1.5"
              >
                Mobile Number *
              </label>
              <div className="flex items-stretch">
                <span className="inline-flex items-center px-2.5 sm:px-3 bg-surface-container border border-r-0 border-outline-variant rounded-l-xs font-mono text-xs sm:text-mono-sm text-on-surface select-none">
                  +91
                </span>
                <input
                  id="contact-phone"
                  type="tel"
                  required
                  inputMode="numeric"
                  maxLength={10}
                  pattern="[6-9][0-9]{9}"
                  title="Enter a valid 10-digit Indian mobile number"
                  value={form.phone}
                  onChange={(e) =>
                    setForm((p) => ({
                      ...p,
                      phone: e.target.value.replace(/\D/g, '').slice(0, 10),
                    }))
                  }
                  placeholder="9876543210"
                  className="w-full min-w-0 bg-surface border border-outline-variant rounded-r-xs px-3 py-2 sm:px-3.5 sm:py-2.5 font-body text-sm sm:text-body-md text-on-surface focus:border-primary focus:ring-0"
                />
              </div>
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="font-label text-[10px] sm:text-label-sm uppercase text-on-surface block mb-1.5"
            >
              Message (Optional)
            </label>
            <textarea
              id="contact-message"
              rows={3}
              value={form.message}
              onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
              placeholder="Space size, installation preference, or IoT needs..."
              className="w-full bg-surface border border-outline-variant rounded-xs px-3 py-2 sm:px-3.5 sm:py-2.5 font-body text-sm sm:text-body-md text-on-surface focus:border-primary focus:ring-0"
            />
          </div>

          <div className="flex items-center justify-center pt-1">
            <button
              type="submit"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary text-on-primary px-6 sm:px-gutter-xl py-3 sm:py-gutter-md rounded-xs font-label text-xs sm:text-label-lg uppercase whitespace-nowrap hover:bg-primary/90 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span>Send Message</span>
              <span className="material-symbols-outlined text-base sm:text-body-lg shrink-0" aria-hidden="true">
                arrow_right_alt
              </span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
