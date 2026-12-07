import { useState } from 'react';
import { BOTANICAL_OILS } from '../data/catalog';

export default function ProductModal({ product, onClose }) {
  const [selectedOil, setSelectedOil] = useState(BOTANICAL_OILS[0]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-primary/40 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-pure-white border border-outline-variant rounded-xs shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-12 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-9 h-9 rounded-full bg-pure-white/90 border border-outline-variant text-on-surface hover:bg-primary-container transition-colors"
        >
          <span className="material-symbols-outlined text-title-md">close</span>
        </button>

        <div className="md:col-span-5 bg-surface aspect-[3/4] md:aspect-auto">
          <img src={product.image} alt={product.alt} className="w-full h-full object-cover" />
        </div>

        <div className="md:col-span-7 p-gutter-lg sm:p-gutter-xl flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2 pr-8">
              <span className="font-label text-label-sm uppercase text-on-surface-variant">
                {product.model} · {product.finish}
              </span>
            </div>

            <h3
              id="product-modal-title"
              className="font-headline text-headline-md text-on-surface uppercase"
            >
              {product.name}
            </h3>

            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              {product.shortDesc}
            </p>

            <div className="grid grid-cols-2 gap-3 pt-2 border-t border-outline-variant">
              {product.specs.map((spec) => (
                <div key={spec.label} className="flex flex-col gap-0.5">
                  <span className="font-label text-label-sm uppercase text-on-surface-variant">
                    {spec.label}
                  </span>
                  <span className="font-mono text-mono-sm text-on-surface">{spec.value}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-2 pt-2">
              <label
                htmlFor="botanical-oil-select"
                className="font-label text-label-sm uppercase text-on-surface"
              >
                Complimentary Botanical Oil Pairing
              </label>
              <select
                id="botanical-oil-select"
                value={selectedOil}
                onChange={(e) => setSelectedOil(e.target.value)}
                className="bg-surface border border-outline-variant rounded-xs px-3 py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:ring-0"
              >
                {BOTANICAL_OILS.map((oil) => (
                  <option key={oil} value={oil}>
                    {oil}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex items-center gap-3 pt-4 border-t border-outline-variant">
            <a
              href="#contact"
              onClick={onClose}
              className="flex-1 inline-flex items-center justify-center gap-2 bg-primary text-on-primary px-gutter-lg py-3 rounded-xs font-label text-label-lg uppercase hover:bg-primary/90 transition-colors duration-state-change"
            >
              <span>Inquire With Concierge</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
