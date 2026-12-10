import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import ScrollVideoShowcase from "./components/ScrollVideoShowcase";
import Hero from "./components/Hero";
import videoOneSrc from "../assets/1.mp4";
import videoOneMobileSrc from "../assets/1_M.mp4";
import videoTwoSrc from "../assets/2.mp4";
import videoTwoMobileSrc from "../assets/2_M.mp4";
import videoThreeSrc from "../assets/3.mp4";
import videoThreeMobileSrc from "../assets/3_M.mp4";
import videoSixSrc from "../assets/6.mp4";

const FIRST_VIDEO_SEGMENTS = [{ src: videoOneSrc, startTime: 2 }];
const FIRST_VIDEO_SEGMENTS_MOBILE = [{ src: videoOneMobileSrc, startTime: 2 }];

const FIRST_VIDEO_CHAPTERS = [
  {
    range: [0, 0.34],
    eyebrow: "01 · Precision Monolith",
    title: "Sculpted Cold-Air Architecture",
    subtitle: "Scroll down to rotate and inspect the diffuser in 3D space.",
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
    title: "Crafted In Solid Metal",
    subtitle:
      "Scroll to inspect every chamfered edge and brushed surface in 3D.",
  },
  {
    range: [0.34, 0.68],
    title: "Three Signature Finishes",
    subtitle: "Brushed Silver, Ceramic Alabaster, and Anodized Obsidian.",
  },
  {
    range: [0.68, 1.01],
    title: "Designed To Disappear",
    subtitle:
      "Minimalist architectural proportions tailored for refined interiors.",
  },
];

const TWO_MP4_MOBILE_CHAPTERS = [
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
import Experience from "./components/Experience";
import Applications from "./components/Applications";
import WhyChooseUs from "./components/WhyChooseUs";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";
import ProductModal from "./components/ProductModal";
import CartDrawer from "./components/CartDrawer";
import SearchModal from "./components/SearchModal";
import AccountModal from "./components/AccountModal";
import { BOTANICAL_OILS } from "./data/catalog";

export default function App() {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(max-width: 767px)").matches
      : false,
  );
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activePage, setActivePage] = useState("home");

  const handleNavigate = (page, hash) => {
    setActivePage(page);
    if (page === "products") {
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

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
        cartCount={totalCount}
        onOpenCart={() => setCartOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenAccount={() => setAccountOpen(true)}
      />

      <main className="flex-1">
        {activePage === "products" ? (
          <ProductsPage
            onSelectProduct={setSelectedProduct}
            onBackHome={() => handleNavigate("home")}
          />
        ) : (
          <>
            <ScrollVideoShowcase
              id="home"
              ariaLabel="Interactive 3D Diffuser Showcase"
              segments={
                isMobile ? FIRST_VIDEO_SEGMENTS_MOBILE : FIRST_VIDEO_SEGMENTS
              }
              chapters={FIRST_VIDEO_CHAPTERS}
              trackHeightClass="h-[300vh]"
              smoothing={0.09}
              finishAt={0.88}
              mobileBgClass="bg-[#364447]"
              mobileEdgeColor="#364447"
              showScrollPrompt
            />
            <Hero />
            <ScrollVideoShowcase
              id="collection-3d"
              ariaLabel="Interactive 3D Signature Finishes Showcase"
              videoSrc={isMobile ? videoThreeMobileSrc : videoThreeSrc}
              chapters={THREE_MP4_CHAPTERS}
              trackHeightClass="h-[300vh]"
              smoothing={0.14}
              finishAt={0.86}
              mobileContain
              mobileBgClass="bg-[#C9CBBC]"
            />
            <Products
              onSelectProduct={setSelectedProduct}
              onViewAllProducts={() => handleNavigate("products")}
            />
            <ScrollVideoShowcase
              id="showcase-3d"
              ariaLabel="Interactive 3D Mist & Engineering Showcase"
              videoSrc={isMobile ? videoTwoMobileSrc : videoTwoSrc}
              chapters={isMobile ? TWO_MP4_MOBILE_CHAPTERS : undefined}
              trackHeightClass={isMobile ? 'h-[360vh]' : 'h-[220vh]'}
              smoothing={isMobile ? 0.1 : 0.4}
              finishAt={isMobile ? 0.92 : 0.78}
            />
            <Experience />
            <ScrollVideoShowcase
              id="atmosphere-3d"
              ariaLabel="Interactive 3D Atmospheric Diffusion Showcase"
              videoSrc={videoSixSrc}
              chapters={SIX_MP4_CHAPTERS}
              trackHeightClass="h-[300vh]"
              smoothing={0.12}
              finishAt={0.88}
              blurWatermark
            />
            <Applications />
            <WhyChooseUs />
            <FinalCTA />
          </>
        )}
      </main>

      <Footer onSelectProduct={setSelectedProduct} />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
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
    </div>
  );
}
