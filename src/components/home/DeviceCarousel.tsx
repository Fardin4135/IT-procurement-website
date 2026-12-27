import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

type CarouselSlide = {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  theme: "dark" | "light";
  bgColor: string;
  exploreHref: string;
  quoteProduct: string;
  tags: string[];
};

const SLIDE_DURATION = 5500;

const slides: CarouselSlide[] = [
  {
    id: "iphone-18-pro",
    eyebrow: "FLAGSHIP iPHONE · AUTHORIZED RESELLER",
    title: "iPhone 18 Pro",
    subtitle: "Available across signature Burgundy, Glacier, Silver, and Black finishes for executive upgrades and corporate mobile fleets.",
    image: "/images/iphone-18-burgundy.jpg",
    imageAlt: "iPhone 18 Pro in signature Burgundy finish",
    theme: "dark",
    bgColor: "#050608",
    exploreHref: "/products?category=iphone",
    quoteProduct: "iPhone 18 Pro Series (Burgundy)",
    tags: ["Burgundy", "Glacier", "Silver", "Black"]
  },
  {
    id: "macbook-air",
    eyebrow: "APPLE MAC · BUSINESS MOBILITY",
    title: "MacBook Air",
    subtitle: "Thin, silent, all-day aluminum notebooks built for modern leadership, hybrid teams, and scalable enterprise onboarding.",
    image: "/images/macbook-air.jpg",
    imageAlt: "Sky Blue MacBook Air ultra-thin laptop",
    theme: "light",
    bgColor: "#F5F5F7",
    exploreHref: "/products?category=mac",
    quoteProduct: "MacBook Air",
    tags: ["13-inch", "15-inch", "Custom Configs"]
  },
  {
    id: "iphone-air",
    eyebrow: "ULTRA-THIN TITANIUM DESIGN",
    title: "iPhone Air",
    subtitle: "Impossibly slim titanium engineering for professionals who want effortless portability and flagship Apple reliability.",
    image: "/images/iphone-air.jpg",
    imageAlt: "Ultra-thin iPhone Air titanium smartphone lineup",
    theme: "light",
    bgColor: "#F5F5F7",
    exploreHref: "/products?category=iphone",
    quoteProduct: "iPhone Air",
    tags: ["Sky Blue", "Light Gold", "Cloud White", "Space Black"]
  },
  {
    id: "macbook-pro",
    eyebrow: "PRO WORKSTATIONS FOR TEAMS",
    title: "MacBook Pro",
    subtitle: "Unmatched performance in 14-inch and 16-inch Space Black and Silver configurations for engineering, design, and creative leaders.",
    image: "/images/macbook-pro.jpg",
    imageAlt: "MacBook Pro 14-inch and 16-inch in Space Black and Silver",
    theme: "dark",
    bgColor: "#000000",
    exploreHref: "/products?category=mac",
    quoteProduct: "MacBook Pro",
    tags: ["14-inch", "16-inch", "Space Black & Silver"]
  },
  {
    id: "iphone-17",
    eyebrow: "DUAL-CAMERA PRECISION",
    title: "iPhone 17 Series",
    subtitle: "Authentic vertical dual-camera iPhone 17 lineup in Lavender, Sage, Mist Blue, White, and Black — ready for team rollouts.",
    image: "/images/iphone-17-series.jpg",
    imageAlt: "iPhone 17 dual-camera lineup in five original finishes",
    theme: "light",
    bgColor: "#F5F5F7",
    exploreHref: "/products?category=iphone",
    quoteProduct: "iPhone 17 Series",
    tags: ["Lavender", "Sage", "Mist Blue", "White", "Black"]
  },
  {
    id: "ipad-air",
    eyebrow: "TABLETS FOR WORK & FIELD",
    title: "iPad Air & Pro",
    subtitle: "Complete iPad lineup — iPad Pro, iPad Air, iPad, and iPad mini — in Wi-Fi and Cellular configurations for presentations and field teams.",
    image: "/images/ipad-air.jpg",
    imageAlt: "iPad Air tablets fanned across four finishes",
    theme: "light",
    bgColor: "#DDF0FA",
    exploreHref: "/products?category=ipad",
    quoteProduct: "iPad Air",
    tags: ["iPad Pro", "iPad Air", "iPad", "iPad mini"]
  },
  {
    id: "macbook-neo",
    eyebrow: "VIBRANT. STREAMLINED. MODERN.",
    title: "MacBook Neo",
    subtitle: "Fresh unibody MacBook Neo finishes designed for agile teams and effortless day-one corporate deployment.",
    image: "/images/macbook-neo.jpg",
    imageAlt: "MacBook Neo lineup in Silver, Blush, Citrus, and Indigo",
    theme: "light",
    bgColor: "#F5F5F7",
    exploreHref: "/products?category=mac",
    quoteProduct: "MacBook Neo",
    tags: ["Silver", "Blush", "Citrus", "Indigo"]
  },
  {
    id: "apple-accessories",
    eyebrow: "COMPLETE WORKSPACE BUNDLES",
    title: "Apple Accessories",
    subtitle: "Magic Keyboard, Apple Pencil, Magic Mouse, Trackpad, AirPods Pro, MagSafe chargers, cables, docks, and protective gear.",
    image: "/images/apple-accessories-input.jpg",
    imageAlt: "Apple Magic Keyboard with Apple Pencil, Magic Mouse, Magic Trackpad, AirPods Pro, and MagSafe Charger",
    theme: "light",
    bgColor: "#F5F5F7",
    exploreHref: "/products?category=accessories",
    quoteProduct: "Magic Keyboard & Desk Ecosystem",
    tags: ["Magic Keyboard", "AirPods Pro", "Apple Pencil", "MagSafe"]
  }
];

export function DeviceCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const pointerStartX = useRef<number | null>(null);
  const reduce = useReducedMotion();

  const total = slides.length;
  const active = slides[index];
  const isAutoPlaying = !paused && !reduce;

  const next = useCallback(() => setIndex(i => (i + 1) % total), [total]);
  const prev = useCallback(() => setIndex(i => (i - 1 + total) % total), [total]);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const id = window.setInterval(next, SLIDE_DURATION);
    return () => window.clearInterval(id);
  }, [isAutoPlaying, next]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") next();
    if (e.key === "ArrowLeft") prev();
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    pointerStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (pointerStartX.current === null) return;
    const delta = e.clientX - pointerStartX.current;
    if (Math.abs(delta) > 48) {
      if (delta < 0) next();
      else prev();
    }
    pointerStartX.current = null;
  };

  return (
    <section
      className="device-carousel-section"
      aria-roledescription="carousel"
      aria-label="Featured Apple devices showcase"
    >
      <div className="container">
        <div className="carousel-header">
          <div>
            <p className="eyebrow">
              <ShieldCheck size={13} style={{ display: "inline", verticalAlign: "-2px", marginRight: 6 }} />
              AUTHORIZED APPLE RESELLER · SPOTLIGHT
            </p>
            <h2>Explore the latest Apple lineup</h2>
          </div>
          <div className="carousel-header-controls">
            <span className="carousel-counter" aria-live="polite">
              {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
            <button
              type="button"
              className="carousel-icon-btn"
              onClick={() => setPaused(p => !p)}
              aria-label={paused ? "Resume slideshow" : "Pause slideshow"}
            >
              {paused ? <Play size={15} /> : <Pause size={15} />}
            </button>
            <button
              type="button"
              className="carousel-icon-btn"
              onClick={prev}
              aria-label="Previous slide"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              className="carousel-icon-btn"
              onClick={next}
              aria-label="Next slide"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div
          className={`carousel-stage is-${active.theme}`}
          style={{ backgroundColor: active.bgColor }}
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              className="carousel-slide"
              initial={reduce ? { opacity: 1 } : { opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, x: -24 }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="carousel-copy">
                <p className="carousel-eyebrow">{active.eyebrow}</p>
                <h3>{active.title}</h3>
                <p className="carousel-subtitle">{active.subtitle}</p>
                <div className="carousel-tags">
                  {active.tags.map(tag => (
                    <span key={tag} className="carousel-tag">{tag}</span>
                  ))}
                </div>
                <div className="carousel-actions">
                  <Link
                    to={`/contact?intent=quote&product=${encodeURIComponent(active.quoteProduct)}`}
                    className={`button ${active.theme === "dark" ? "button-light" : "button-primary"}`}
                  >
                    Request quote <ArrowUpRight size={16} />
                  </Link>
                  <Link
                    to={active.exploreHref}
                    className={`carousel-text-link ${active.theme === "dark" ? "is-dark" : ""}`}
                  >
                    View lineup <ArrowUpRight size={15} />
                  </Link>
                </div>
                <span className="carousel-price-note">Quote on request · GST billing available</span>
              </div>

              <div className="carousel-media">
                <img src={active.image} alt={active.imageAlt} draggable={false} />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="carousel-dots-row" role="tablist" aria-label="Choose a featured device">
          {slides.map((slide, i) => {
            const isActive = i === index;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Slide ${i + 1}: ${slide.title}`}
                className={`carousel-pill ${isActive ? "is-active" : ""}`}
                onClick={() => setIndex(i)}
              >
                <span className="carousel-pill-title">{slide.title}</span>
                <span className="carousel-pill-track">
                  {isActive && (
                    <motion.span
                      key={`${slide.id}-${paused}`}
                      className="carousel-pill-fill"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: isAutoPlaying ? 1 : 0.35 }}
                      transition={isAutoPlaying ? { duration: SLIDE_DURATION / 1000, ease: "linear" } : { duration: 0.2 }}
                    />
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
