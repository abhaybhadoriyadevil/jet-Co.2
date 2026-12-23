import { useState } from "react";
import { CATALOG_PRODUCTS, PRODUCT_CATEGORIES, SIGNATURE_BOTTLES } from "../data/catalog";
import EliteTowerPage from "./EliteTowerPage";
import bannerCommercial from "../../assets/images/Luxury Diffuser in a Serene Interior.png";
import platformImg from "../../assets/images/plateform.png";
import commercialCategoryImg from "../../assets/images/Smart Black Marble Fragrance Diffuser.png";

const CATEGORY_THUMBNAILS = {
  commercial: commercialCategoryImg,
  oils: SIGNATURE_BOTTLES[2].image,
};

const BANNER_BOTTLES = [
  SIGNATURE_BOTTLES[0],
  SIGNATURE_BOTTLES[1],
  SIGNATURE_BOTTLES[2],
  SIGNATURE_BOTTLES[7],
];

const CATEGORY_BANNERS = {
  commercial: {
    image: bannerCommercial,
    alt: "Alsama Scent Commercial HVAC Diffusers Collection",
    eyebrow: "Architectural & HVAC",
    title: "Commercial Scent Systems",
    subtitle:
      "High-output multi-zone diffusion engineered for hotels, galleries, and flagship retail.",
  },
  oils: {
    image: platformImg,
    alt: "Alsama Scent Fragrance & Botanical Oils Collection on Luxury Podium",
    eyebrow: "Pure Botanicals",
    title: "Fragrance & Essential Oils",
    subtitle:
      "100% waterless IFRA-certified concentrates formulated for effortless cold-air atomization.",
    showPlatformBottles: true,
  },
};

function ProductCard({ product, onSelectProduct }) {
  return (
    <article className="card-3d-lift group bg-pure-white border border-outline-variant rounded-xs flex flex-col justify-between h-full hover:-translate-y-1">
      <div
        onClick={() => onSelectProduct(product)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onSelectProduct(product);
          }
        }}
        className="relative bg-surface aspect-square overflow-hidden cursor-pointer flex items-center justify-center p-2.5 sm:p-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <img
          src={product.image}
          alt={product.alt}
          loading="lazy"
          className={`w-full h-full object-contain transition-all duration-300 ease-out ${
            product.blendMultiply ? "mix-blend-multiply " : ""
          }${
            product.hoverImage
              ? "group-hover:opacity-0 group-hover:scale-95"
              : "group-hover:scale-105"
          }`}
        />
        {product.hoverImage && (
          <img
            src={product.hoverImage}
            alt={`${product.name} lifestyle poster`}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover object-center opacity-0 scale-105 transition-all duration-300 ease-out group-hover:opacity-100 group-hover:scale-100"
          />
        )}
      </div>

      <div className="p-2.5 sm:p-5 flex flex-col gap-1.5 sm:gap-3 flex-1 justify-between">
        <div className="flex flex-col gap-1 sm:gap-1.5">
          <span className="font-mono text-[10px] sm:text-mono-sm uppercase text-on-surface-variant truncate">
            {product.model}
          </span>
          <h3 className="font-title text-[13px] leading-snug sm:text-title-md text-on-surface line-clamp-2">
            {product.name}
          </h3>
          <p className="hidden sm:block font-body text-body-md text-on-surface-variant text-pretty line-clamp-2">
            {product.shortDesc}
          </p>
          <div className="pt-0.5 sm:pt-1 flex items-center gap-1 sm:gap-1.5 text-on-surface-variant min-w-0">
            <span
              className="material-symbols-outlined text-[13px] sm:text-body-lg shrink-0"
              aria-hidden="true"
            >
              air
            </span>
            <span className="font-mono text-[10px] sm:text-mono-sm tabular-nums truncate">
              {product.specLine}
            </span>
          </div>
        </div>

        <footer className="pt-2 sm:pt-3 mt-1 border-t border-outline-variant flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => onSelectProduct(product)}
            className="group/btn inline-flex items-center gap-1 sm:gap-1.5 text-primary font-label text-[10px] sm:text-label-sm uppercase focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          >
            <span>View Specs</span>
            <span
              className="material-symbols-outlined text-[14px] sm:text-body-lg transition-transform duration-state-change group-hover/btn:translate-x-0.5"
              aria-hidden="true"
            >
              arrow_right_alt
            </span>
          </button>
        </footer>
      </div>
    </article>
  );
}

export default function ProductsPage({ onSelectProduct, onBackHome }) {
  const [activeCategory, setActiveCategory] = useState(
    PRODUCT_CATEGORIES[0].id,
  );

  const categorySections = PRODUCT_CATEGORIES.filter(
    (cat) => cat.id === activeCategory,
  ).map((cat) => ({
    ...cat,
    items: CATALOG_PRODUCTS.filter((item) =>
      item.categories
        ? item.categories.includes(cat.id)
        : item.category === cat.id,
    ),
  }));

  const activeBanner =
    CATEGORY_BANNERS[activeCategory] || CATEGORY_BANNERS.commercial;

  return (
    <section
      className={`pt-20 sm:pt-28 bg-surface min-h-screen border-b border-outline-variant ${
        activeCategory === "commercial" ? "pb-0" : "pb-section-sm lg:pb-section-lg"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-page-margin">
        <div className="flex flex-col gap-4 sm:gap-6 pb-2 sm:pb-4">
          <button
            type="button"
            onClick={onBackHome}
            className="self-start inline-flex items-center gap-1.5 font-label text-xs sm:text-label-sm uppercase text-on-surface-variant hover:text-on-surface transition-colors"
          >
            <span
              className="material-symbols-outlined text-base sm:text-body-lg"
              aria-hidden="true"
            >
              arrow_back
            </span>
            <span>Back to Home</span>
          </button>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-4">
            <div className="flex flex-col gap-1.5 sm:gap-2 max-w-2xl">
              <span className="font-label text-[10px] sm:text-label-sm uppercase text-on-surface-variant">
                Complete Product Catalog
              </span>
              <h1 className="font-display text-[22px] leading-[28px] sm:text-display-lg-mobile lg:text-display-lg text-on-surface uppercase break-words">
                Architectural Diffusers &amp; Oils.
              </h1>
            </div>
            <p className="font-body text-xs sm:text-body-md text-on-surface-variant max-w-md text-pretty">
              Explore our cold-air diffusion hardware arranged by
              environment—from compact cabin units to full-scale commercial HVAC
              systems and botanical oils.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Product categories"
            className="grid grid-cols-2 sm:flex sm:flex-wrap items-end sm:justify-start gap-4 sm:gap-10 w-full py-2"
          >
            {PRODUCT_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              const thumb = CATEGORY_THUMBNAILS[cat.id];
              const isCommercial = cat.id === "commercial";
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`group flex flex-col items-center justify-end gap-2 sm:gap-3 px-1 sm:px-0 py-2 transition-colors duration-200 bg-transparent ${
                    isActive
                      ? "text-on-surface"
                      : "text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  {thumb && (
                    <div className="h-24 sm:h-32 flex items-end justify-center overflow-hidden">
                      <img
                        src={thumb}
                        alt=""
                        aria-hidden="true"
                        className={`object-contain transition-transform duration-300 group-hover:scale-105 ${
                          isCommercial
                            ? "h-20 w-24 sm:h-28 sm:w-32"
                            : "h-20 w-20 sm:h-28 sm:w-28"
                        }`}
                      />
                    </div>
                  )}
                  <span
                    className={`font-label text-[11px] sm:text-label-lg uppercase text-center leading-tight pb-1 border-b-2 transition-colors ${
                      isActive ? "border-primary text-on-surface" : "border-transparent"
                    }`}
                  >
                    {cat.label}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full overflow-hidden rounded-xs border border-outline-variant bg-[#070709]">
            <img
              key={activeCategory}
              src={activeBanner.image}
              alt={activeBanner.alt}
              className="w-full h-44 sm:h-64 md:h-80 lg:h-[420px] object-cover object-center block"
            />
            <div
              className="hidden sm:block pointer-events-none absolute inset-0 bg-gradient-to-r from-black/85 via-black/45 to-transparent"
              aria-hidden="true"
            />
            {activeBanner.showPlatformBottles && (
              <div className="pointer-events-none absolute inset-0 flex items-end justify-center sm:justify-end sm:pr-6 md:pr-10 lg:pr-14 pb-4 sm:pb-8 md:pb-10 lg:pb-14">
                <div className="flex items-end justify-center -space-x-3 sm:-space-x-4 md:-space-x-5">
                  {BANNER_BOTTLES.map((bottle, idx) => (
                    <img
                      key={bottle.id}
                      src={bottle.image}
                      alt={bottle.name}
                      className={`object-contain drop-shadow-[0_14px_22px_rgba(0,0,0,0.9)] ${
                        idx === 1 || idx === 2
                          ? "h-24 sm:h-36 md:h-44 lg:h-56 z-10"
                          : "h-20 sm:h-32 md:h-40 lg:h-48 opacity-95"
                      }`}
                    />
                  ))}
                </div>
              </div>
            )}
            <div className="hidden sm:flex relative z-20 sm:absolute inset-0 flex-col justify-center p-8 lg:p-10 max-w-xl text-on-primary">
              <span className="font-label text-label-sm uppercase tracking-widest text-on-primary/85">
                {activeBanner.eyebrow}
              </span>
              <h2 className="mt-1 font-headline text-headline-md lg:text-headline-lg uppercase text-on-primary">
                {activeBanner.title}
              </h2>
              <p className="mt-2 font-body text-body-md text-on-primary/85 text-pretty">
                {activeBanner.subtitle}
              </p>
            </div>
          </div>
        </div>
      </div>

      {activeCategory === "commercial" ? (
        <div className="mt-6 sm:mt-8 border-t border-outline-variant">
          <EliteTowerPage embedded />
        </div>
      ) : (
        <div className="max-w-7xl mx-auto px-4 sm:px-page-margin">
          <div className="pt-8 sm:pt-12 flex flex-col gap-10 sm:gap-14">
            {categorySections.map((section) => (
              <div key={section.id} className="flex flex-col gap-4 sm:gap-6">
                <div className="border-b border-outline-variant pb-2 sm:pb-3">
                  <h2 className="font-headline text-lg sm:text-headline-md text-on-surface uppercase break-words">
                    {section.label}
                  </h2>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-6 items-stretch">
                  {section.items.map((product) => (
                    <ProductCard
                      key={`${section.id}-${product.id}`}
                      product={product}
                      onSelectProduct={onSelectProduct}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
