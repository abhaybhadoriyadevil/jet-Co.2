import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import ScrollAnimationShowcase from "./components/ScrollAnimationShowcase";
import PerformanceDebugOverlay from "./components/PerformanceDebugOverlay";
import Hero from "./components/Hero";
import sequenceManifest60 from "./data/sequenceManifest60.json";
import sequenceManifestLegacy from "./data/sequenceManifest.json";
import alsamaBloomGif from "../assets/images/alsama_scent_bloom.gif";
import alsamaStackedGif from "../assets/images/alsama_scent_stacked.gif";

const FIRST_VIDEO_CHAPTERS = [
  {
    range: [0, 0.34],
    eyebrow: "01 · Precision Monolith",
    title: "Sculpted Cold-Air Architecture",
  },
  {
    range: [0.34, 0.68],
    eyebrow: "02 · Sub-Micron Mist",
    title: "Zero Heat. Zero Water.",
    subtitle:
      "Pure botanical oil atomized into a weightless architectural mist.",
  },
  {
    range: [0.68, 1.01],
    eyebrow: "03 · Spatial Harmony",
    title: "Engineered For Silence",
    subtitle: "Whisper-quiet 28 dB pneumatic core for up to 400 m².",
  },
];

const THIRD_VIDEO_CHAPTERS = [
  {
    range: [0, 0.34],
    eyebrow: "01 · Olfactory Calibration",
    title: "Precision Mist Dynamics",
    subtitle:
      "Scroll to explore internal airflow and micro-nebulization in 3D.",
  },
  {
    range: [0.34, 0.68],
    eyebrow: "02 · Architectural Integration",
    title: "Seamless Interior Presence",
    subtitle:
      "Milled anodized aluminum and ceramic finishes for luxury spaces.",
  },
  {
    range: [0.68, 1.01],
    eyebrow: "03 · Effortless Atmosphere",
    title: "Continuous Scent Balance",
    subtitle:
      "Intelligent scheduling keeps large-area interiors consistently fragrant.",
  },
];

const THREE_MP4_CHAPTERS = [
  {
    range: [0, 0.34],
    eyebrow: "01 · Solid Metal",
    title: "Crafted In Solid Metal",
    subtitle:
      "Scroll to inspect every chamfered edge and brushed surface in 3D.",
  },
  {
    range: [0.34, 0.68],
    eyebrow: "02 · Curated Palette",
    title: "Three Signature Finishes",
    subtitle: "Brushed Silver, Ceramic Alabaster, and Anodized Obsidian.",
  },
  {
    range: [0.68, 1.01],
    eyebrow: "03 · Pure Form",
    title: "Designed To Disappear",
    subtitle:
      "Minimalist architectural proportions tailored for refined interiors.",
  },
];

const TWO_MP4_CHAPTERS = [
  {
    range: [0, 0.34],
    eyebrow: "01 · Signature Trio",
    title: "Three Iconic Finishes",
    subtitle: "Brushed Titanium, Matte Obsidian, and Pearl Alabaster.",
  },
  {
    range: [0.34, 0.68],
    eyebrow: "02 · Luminous Micro-Mist",
    title: "Pure Botanical Diffusion",
    subtitle: "Ultra-fine dry mist particles suspend effortlessly in the air.",
  },
  {
    range: [0.68, 1.01],
    eyebrow: "03 · Smart Intensity",
    title: "Tailored To Every Room",
    subtitle: "Precision airflow engineered for homes, lounges, and suites.",
  },
];

const SIX_MP4_CHAPTERS = [
  {
    range: [0, 0.34],
    eyebrow: "01 · Spatial Presence",
    title: "Crafted For Every Interior",
    subtitle:
      "Scroll to experience how pure botanical mist transforms architectural space.",
  },
  {
    range: [0.34, 0.68],
    eyebrow: "02 · Balanced Dispersion",
    title: "Effortless Scent Continuity",
    subtitle:
      "Micro-nebulized aroma lingers evenly from private suites to grand lobbies.",
  },
  {
    range: [0.68, 1.01],
    eyebrow: "03 · Timeless Ritual",
    title: "Atmosphere In Motion",
    subtitle: "Whisper-quiet cold-air diffusion designed for modern living.",
  },
];
import Products from "./components/Products";
import ProductsPage from "./components/ProductsPage";
import EliteTowerPage from "./components/EliteTowerPage";
import ContactPage from "./components/ContactPage";
import AboutPage from "./components/AboutPage";
import Experience from "./components/Experience";
import Applications from "./components/Applications";
import WhyChooseUs from "./components/WhyChooseUs";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";
import ProductModal from "./components/ProductModal";
import CartDrawer from "./components/CartDrawer";
import SearchModal from "./components/SearchModal";
import AccountModal from "./components/AccountModal";
import WhatsAppButton from "./components/WhatsAppButton";
import AH333DetailsPanel from "./components/AH333DetailsPanel";
import ClientLogos from "./components/ClientLogos";
import { BOTANICAL_OILS } from "./data/catalog";

const BASE_PATH = import.meta.env.BASE_URL.endsWith("/")
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

function getPageFromLocation() {
  if (typeof window === "undefined") return "home";
  const route = `${window.location.pathname}${window.location.hash}`;
  if (route.includes("/products/elite-tower-aroma-diffuser")) return "elite-tower";
  if (route.includes("/products")) return "products";
  if (route.includes("/contact")) return "contact";
  if (route.includes("/about")) return "about";
  return "home";
}

export default function App() {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(max-width: 767px)").matches
      : false,
  );
  const [useLegacyAnim] = useState(() => {
    if (!import.meta.env.DEV || typeof window === "undefined") return false;
    return new URLSearchParams(window.location.search).get("animation") === "legacy";
  });
  const activeManifest = useLegacyAnim ? sequenceManifestLegacy : sequenceManifest60;
  const activeSeqRoot = useLegacyAnim ? "sequences" : "sequences-60fps";
  const activePadLen = useLegacyAnim ? 4 : 6;

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activePage, setActivePage] = useState(() => getPageFromLocation());

  const handleSelectProduct = (product) => {
    if (product?.id === "cat-a316" || product?.slug === "elite-tower-aroma-diffuser") {
      setSelectedProduct(null);
      setActivePage("elite-tower");
      if (typeof window !== "undefined") {
        window.history.pushState({}, "", `${BASE_PATH}#/products/elite-tower-aroma-diffuser`);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }
    setSelectedProduct(product);
  };

  const [introVisible, setIntroVisible] = useState(true);
  const [introFading, setIntroFading] = useState(false);
  const [introMode, setIntroMode] = useState("initial");
  const [gifCycle, setGifCycle] = useState(0);
  const [gifLoaded, setGifLoaded] = useState(false);
  const [gifDone, setGifDone] = useState(false);
  const [heroVideoReady, setHeroVideoReady] = useState(false);
  const [maxWaitElapsed, setMaxWaitElapsed] = useState(false);

  const handleNavigate = (page, hash) => {
    const leavingOtherPageForHome = page === "home" && activePage !== "home";
    setActivePage(page);
    if (leavingOtherPageForHome) {
      setHeroVideoReady(false);
      setMaxWaitElapsed(false);
      setGifDone(false);
      setGifLoaded(false);
      setGifCycle((c) => c + 1);
      setIntroMode("nav");
      setIntroFading(false);
      setIntroVisible(true);
    }
    if (typeof window !== "undefined") {
      const targetUrl =
        page === "contact"
          ? `${BASE_PATH}#/contact`
          : page === "about"
            ? `${BASE_PATH}#/about`
            : page === "products"
              ? `${BASE_PATH}#/products`
              : page === "elite-tower"
                ? `${BASE_PATH}#/products/elite-tower-aroma-diffuser`
                : BASE_PATH;
      const currentUrl = `${window.location.pathname}${window.location.hash}`;
      if (currentUrl !== targetUrl) {
        window.history.pushState({}, "", targetUrl);
      }
    }
    if (page === "products" || page === "elite-tower" || page === "contact" || page === "about") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (hash) {
      setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        } else {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      }, 40);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  useEffect(() => {
    const syncPage = () => {
      setActivePage(getPageFromLocation());
    };
    window.addEventListener("popstate", syncPage);
    window.addEventListener("hashchange", syncPage);
    return () => {
      window.removeEventListener("popstate", syncPage);
      window.removeEventListener("hashchange", syncPage);
    };
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const handleChange = (e) => setIsMobile(e.matches);
    setIsMobile(mq.matches);
    mq.addEventListener("change", handleChange);
    return () => mq.removeEventListener("change", handleChange);
  }, []);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);

  const handleAddToCart = (product, oil = BOTANICAL_OILS[0], quantity = 1) => {
    const cartKey = `${product.id}::${oil}`;
    setCartItems((prev) => {
      const existing = prev.find((item) => item.cartKey === cartKey);
      if (existing) {
        return prev.map((item) =>
          item.cartKey === cartKey
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      }
      return [
        ...prev,
        {
          cartKey,
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          oil,
          quantity,
        },
      ];
    });
    setCartOpen(true);
  };

  const handleUpdateQty = (cartKey, nextQty) => {
    if (nextQty <= 0) {
      setCartItems((prev) => prev.filter((item) => item.cartKey !== cartKey));
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.cartKey === cartKey ? { ...item, quantity: nextQty } : item,
      ),
    );
  };

  const handleRemoveItem = (cartKey) => {
    setCartItems((prev) => prev.filter((item) => item.cartKey !== cartKey));
  };

  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    if (!introVisible || !gifLoaded) return undefined;
    const minDuration = introMode === "nav" ? 900 : 5450;
    const maxDuration = introMode === "nav" ? 5500 : 6200;
    const gifTimer = setTimeout(() => setGifDone(true), minDuration);
    const maxTimer = setTimeout(() => setMaxWaitElapsed(true), maxDuration);
    return () => {
      clearTimeout(gifTimer);
      clearTimeout(maxTimer);
    };
  }, [introVisible, gifLoaded, introMode]);

  useEffect(() => {
    if (!introVisible || !gifDone) return undefined;
    const needsHeroVideo = activePage === "home";
    if (needsHeroVideo && !heroVideoReady && !maxWaitElapsed) return undefined;
    setIntroFading(true);
    const hideTimer = setTimeout(() => setIntroVisible(false), 600);
    return () => clearTimeout(hideTimer);
  }, [introVisible, gifDone, activePage, heroVideoReady, maxWaitElapsed]);

  return (
    <div className="min-h-screen flex flex-col">
      {introVisible && (
        <div
          className={`fixed inset-0 z-[100] flex items-center justify-center px-4 transition-opacity duration-700 ease-out ${
            isMobile ? "bg-[#000C2A]" : "bg-[#000C2C]"
          } ${
            introFading ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
        >
          <img
            key={gifCycle}
            src={`${isMobile ? alsamaStackedGif : alsamaBloomGif}?cycle=${gifCycle}`}
            alt="ALSAMA Scent"
            onLoad={() => setGifLoaded(true)}
            onError={() => setGifLoaded(true)}
            className={`h-auto object-contain select-none ${
              isMobile
                ? "w-[72vw] max-w-[280px]"
                : "w-[84vw] max-w-[460px] md:max-w-[520px]"
            }`}
          />
        </div>
      )}

      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
        cartCount={totalCount}
        onOpenCart={() => setCartOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenAccount={() => setAccountOpen(true)}
      />

      <main className="flex-1">
        {activePage === "about" ? (
          <AboutPage
            onExploreProducts={() => handleNavigate("products")}
            onContactUs={() => handleNavigate("contact")}
          />
        ) : activePage === "contact" ? (
          <ContactPage onBackHome={() => handleNavigate("home")} />
        ) : activePage === "elite-tower" ? (
          <EliteTowerPage
            onBackToProducts={() => handleNavigate("products")}
            onNavigateContact={() => {
              const el = document.querySelector("#contact");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
          />
        ) : activePage === "products" ? (
          <ProductsPage
            onSelectProduct={handleSelectProduct}
            onBackHome={() => handleNavigate("home")}
          />
        ) : (
          <>
            <ScrollAnimationShowcase
              id="home"
              orderIndex={0}
              ariaLabel="Interactive 3D Diffuser Showcase"
              sequenceId="home"
              sequenceMeta={activeManifest.home}
              sequenceRoot={activeSeqRoot}
              padLength={activePadLen}
              chapters={FIRST_VIDEO_CHAPTERS}
              trackHeightClass={isMobile ? 'h-[460vh]' : 'h-[450vh]'}
              smoothing={isMobile ? 0.28 : 0.22}
              finishAt={0.96}
              eager
              canvasFilterClass="brightness-[1.24] contrast-[1.05] saturate-[1.08]"
              scrimClass="bg-gradient-to-t from-primary/50 via-transparent to-primary/15"
              onReady={() => setHeroVideoReady(true)}
              showScrollPrompt
            />
            <Hero />
            <ScrollAnimationShowcase
              id="collection-3d"
              orderIndex={1}
              ariaLabel="Interactive 3D Signature Finishes Showcase"
              sequenceId="collection-3d"
              sequenceMeta={activeManifest["collection-3d"]}
              sequenceRoot={activeSeqRoot}
              padLength={activePadLen}
              chapters={THREE_MP4_CHAPTERS}
              trackHeightClass={isMobile ? 'h-[460vh]' : 'h-[450vh]'}
              smoothing={isMobile ? 0.28 : 0.22}
              finishAt={0.96}
            />
            <Products
              onSelectProduct={setSelectedProduct}
              onViewAllProducts={() => handleNavigate("products")}
            />
            <ScrollAnimationShowcase
              id="showcase-3d"
              orderIndex={2}
              ariaLabel="Interactive 3D Mist & Engineering Showcase"
              sequenceId="showcase-3d"
              sequenceMeta={activeManifest["showcase-3d"]}
              sequenceRoot={activeSeqRoot}
              padLength={activePadLen}
              chapters={TWO_MP4_CHAPTERS}
              trackHeightClass={isMobile ? 'h-[460vh]' : 'h-[450vh]'}
              smoothing={isMobile ? 0.28 : 0.22}
              finishAt={0.96}
              stageBgClass="bg-[#0F1105]"
              sidePanel={(activeChapter) => <AH333DetailsPanel activeChapter={activeChapter} />}
            />
            <Experience />
            <ScrollAnimationShowcase
              id="atmosphere-3d"
              orderIndex={3}
              ariaLabel="Interactive 3D Atmospheric Diffusion Showcase"
              sequenceId="atmosphere-3d"
              sequenceMeta={activeManifest["atmosphere-3d"]}
              sequenceRoot={activeSeqRoot}
              padLength={activePadLen}
              chapters={SIX_MP4_CHAPTERS}
              trackHeightClass={isMobile ? 'h-[460vh]' : 'h-[450vh]'}
              smoothing={isMobile ? 0.28 : 0.22}
              finishAt={0.96}
              blurWatermark
            />
            <Applications />
            <WhyChooseUs />
            <ClientLogos />
            <FinalCTA />
          </>
        )}
      </main>

      <Footer onNavigate={handleNavigate} />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onInquire={() => {
          setSelectedProduct(null);
          handleNavigate("contact");
        }}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveItem}
        onClearCart={() => setCartItems([])}
      />

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectProduct={setSelectedProduct}
      />

      <AccountModal
        isOpen={accountOpen}
        onClose={() => setAccountOpen(false)}
      />

      <WhatsAppButton />
      <PerformanceDebugOverlay />
    </div>
  );
}
