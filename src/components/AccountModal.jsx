import { useState } from 'react';

export default function AccountModal({ isOpen, onClose }) {
  const [email, setEmail] = useState('');
  const [signedIn, setSignedIn] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSignedIn(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-primary/40 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Client Concierge Portal"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-pure-white border border-outline-variant rounded-xs shadow-xl p-gutter-xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close account portal"
          className="absolute top-4 right-4 inline-flex items-center justify-center w-8 h-8 rounded-full hover:bg-primary-container text-on-surface"
        >
          <span className="material-symbols-outlined text-title-md">close</span>
        </button>

        {signedIn ? (
          <div className="flex flex-col gap-4 py-2">
            <span className="font-label text-label-sm uppercase text-on-surface-variant">
              Client Portal
            </span>
            <h3 className="font-headline text-headline-md text-on-surface uppercase">
              Welcome Back
            </h3>
            <p className="font-body text-body-md text-on-surface-variant">
              Signed in as <span className="text-on-surface font-medium">{email}</span>. Your
              concierge &amp; warranty dashboard is active.
            </p>
            <button
              type="button"
              onClick={() => {
                setSignedIn(false);
                setEmail('');
                onClose();
              }}
              className="mt-2 bg-primary text-on-primary py-2.5 rounded-xs font-label text-label-sm uppercase hover:bg-primary/90"
            >
              Sign Out
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <span className="font-label text-label-sm uppercase text-on-surface-variant">
              Alsama Scent Private Client
            </span>
            <h3 className="font-headline text-headline-md text-on-surface uppercase">
              Concierge Access
            </h3>
            <p className="font-body text-body-md text-on-surface-variant">
              Sign in to manage diffuser schedules, botanical oil refills, and commercial rollouts.
            </p>
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="account-email"
                className="font-label text-label-sm uppercase text-on-surface"
              >
                Email Address
              </label>
              <input
                id="account-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="client@domain.com"
                className="bg-surface border border-outline-variant rounded-xs px-3 py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:ring-0"
              />
            </div>
            <button
              type="submit"
              className="mt-2 bg-primary text-on-primary py-3 rounded-xs font-label text-label-lg uppercase hover:bg-primary/90 transition-colors"
            >
              Continue
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
