import { useState } from 'react';
import { PRODUCTS, TECH_FEATURES } from '../data/catalog';

export default function SearchModal({ isOpen, onClose, onSelectProduct }) {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const q = query.trim().toLowerCase();
  const matchedProducts = PRODUCTS.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.finish.toLowerCase().includes(q) ||
      p.shortDesc.toLowerCase().includes(q)
  );
  const matchedTech = TECH_FEATURES.filter(
    (t) => t.title.toLowerCase().includes(q) || t.description.toLowerCase().includes(q)
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-primary/40 backdrop-blur-sm pt-20 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Search Alsama Scent"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-pure-white border border-outline-variant rounded-xs shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-gutter-md border-b border-outline-variant flex items-center gap-3">
          <span className="material-symbols-outlined text-title-md text-on-surface-variant">
            search
          </span>
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search diffusers, finishes, or technology..."
            className="flex-1 bg-transparent border-none font-body text-body-lg text-on-surface placeholder:text-on-surface-variant focus:ring-0 p-0"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="inline-flex items-center justify-center w-8 h-8 rounded-full hover:bg-primary-container text-on-surface"
          >
            <span className="material-symbols-outlined text-title-md">close</span>
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto p-gutter-lg flex flex-col gap-6">
          <div>
            <span className="font-label text-label-sm uppercase text-on-surface-variant block mb-3">
              Diffusers ({matchedProducts.length})
            </span>
            {matchedProducts.length === 0 ? (
              <p className="font-body text-body-md text-on-surface-variant">
                No matching diffusers found.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {matchedProducts.map((product) => (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => {
                      onSelectProduct(product);
                      onClose();
                    }}
                    className="text-left border border-outline-variant rounded-xs p-2 hover:border-primary transition-colors flex flex-col gap-2"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full aspect-[4/3] object-cover bg-surface"
                    />
                    <div className="flex items-baseline justify-between gap-1">
                      <span className="font-title text-title-md text-on-surface">
                        {product.name}
                      </span>
                      <span className="font-mono text-mono-sm text-on-surface-variant">
                        ${product.price}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {matchedTech.length > 0 && (
            <div className="pt-4 border-t border-outline-variant">
              <span className="font-label text-label-sm uppercase text-on-surface-variant block mb-3">
                Technology ({matchedTech.length})
              </span>
              <div className="flex flex-col gap-2">
                {matchedTech.map((tech) => (
                  <a
                    key={tech.title}
                    href="#technology"
                    onClick={onClose}
                    className="flex items-center gap-3 p-2 rounded-xs hover:bg-surface transition-colors"
                  >
                    <span className="material-symbols-outlined text-title-md text-on-surface">
                      {tech.icon}
                    </span>
                    <div>
                      <p className="font-body text-body-md font-medium text-on-surface">
                        {tech.title}
                      </p>
                      <p className="font-body text-body-md text-on-surface-variant text-xs">
                        {tech.description}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
