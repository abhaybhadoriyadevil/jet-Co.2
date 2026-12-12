import { useState } from 'react';

export default function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClearCart,
}) {
  const [checkedOut, setCheckedOut] = useState(false);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = () => {
    setCheckedOut(true);
    onClearCart();
  };

  const handleClose = () => {
    setCheckedOut(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-primary/40 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-md bg-pure-white h-full border-l border-outline-variant flex flex-col justify-between"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-gutter-lg py-5 border-b border-outline-variant flex items-center justify-between">
          <div className="flex flex-col">
            <span className="font-label text-label-sm uppercase text-on-surface-variant">
              Alsama Scent Concierge
            </span>
            <h2 className="font-title text-title-lg text-on-surface">Your Bag</h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close bag"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full hover:bg-primary-container text-on-surface"
          >
            <span className="material-symbols-outlined text-title-md">close</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-gutter-lg">
          {checkedOut ? (
            <div className="h-full flex flex-col items-center justify-center text-center gap-4 py-12">
              <span className="material-symbols-outlined text-headline-lg text-primary">
                check_circle
              </span>
              <h3 className="font-headline text-headline-md text-on-surface uppercase">
                Order Reserved
              </h3>
              <p className="font-body text-body-md text-on-surface-variant max-w-xs">
                Thank you for choosing Alsama Scent. Our olfactory concierge will confirm dispatch details
                shortly.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-2 bg-primary text-on-primary px-gutter-xl py-3 rounded-xs font-label text-label-sm uppercase hover:bg-primary/90"
              >
                Continue Exploring
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center gap-3 py-12">
              <span className="material-symbols-outlined text-headline-lg text-on-surface-variant">
                shopping_bag
              </span>
              <p className="font-body text-body-lg text-on-surface">Your bag is currently empty.</p>
              <p className="font-body text-body-md text-on-surface-variant max-w-xs">
                Explore our architectural cold-air diffusers to begin your scent ritual.
              </p>
              <a
                href="#products"
                onClick={handleClose}
                className="mt-2 inline-flex items-center justify-center bg-primary text-on-primary px-gutter-lg py-2.5 rounded-xs font-label text-label-sm uppercase"
              >
                Explore Diffusers
              </a>
            </div>
          ) : (
            <div className="divide-y divide-outline-variant">
              {items.map((item) => (
                <div key={item.cartKey} className="py-4 flex gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-24 object-cover bg-surface border border-outline-variant rounded-xs shrink-0"
                  />
                  <div className="flex-1 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="font-title text-title-md text-on-surface">{item.name}</h4>
                        <p className="font-body text-body-md text-on-surface-variant text-xs">
                          Oil: {item.oil}
                        </p>
                      </div>
                      <span className="font-mono text-mono-sm text-on-surface tabular-nums">
                        ${(item.price * item.quantity).toLocaleString()}
                      </span>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <div className="inline-flex items-center border border-outline-variant rounded-xs">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.cartKey, item.quantity - 1)}
                          aria-label="Decrease item quantity"
                          className="w-7 h-7 inline-flex items-center justify-center text-on-surface hover:bg-primary-container"
                        >
                          −
                        </button>
                        <span className="w-7 text-center font-mono text-mono-sm tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.cartKey, item.quantity + 1)}
                          aria-label="Increase item quantity"
                          className="w-7 h-7 inline-flex items-center justify-center text-on-surface hover:bg-primary-container"
                        >
                          +
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemove(item.cartKey)}
                        className="font-label text-label-sm uppercase text-on-surface-variant hover:text-on-surface"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && !checkedOut && (
          <div className="p-gutter-lg border-t border-outline-variant bg-surface flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-sm uppercase text-on-surface-variant">
                Subtotal
              </span>
              <span className="font-mono text-title-md text-on-surface tabular-nums">
                ${subtotal.toLocaleString()}
              </span>
            </div>
            <p className="font-body text-body-md text-on-surface-variant text-xs">
              Complimentary white-glove shipping &amp; 3-year pneumatic warranty included.
            </p>
            <button
              type="button"
              onClick={handleCheckout}
              className="w-full bg-primary text-on-primary py-3.5 rounded-xs font-label text-label-lg uppercase hover:bg-primary/90 transition-colors"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
