import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";

const highlights = [
  "MacBook Air, Pro & Neo",
  "iPhone 16, 17 & 18 Series",
  "Dell, HP & Lenovo",
  "Apple Accessories & Services"
];

export function Hero() {
  const reduce = useReducedMotion();
  const transition = reduce ? { duration: 0 } : { duration: 0.65, ease: "easeOut" as const };
  return (
    <section className="hero">
      <div className="hero-grid">
        <motion.div className="hero-copy" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={transition}>
          <p className="eyebrow eyebrow-on-dark"><span className="eyebrow-dot" /> Corporate IT procurement &amp; hardware partner</p>
          <h1>Technology procurement.<br /><em>Made simple.</em></h1>
          <p className="hero-description">
            Partnering with modern businesses to supply Apple Mac, iPhone, Dell, HP &amp; Lenovo laptops, genuine Apple accessories, and dependable laptop services.
          </p>
          <div className="hero-chips">
            {highlights.map(item => (
              <span key={item} className="hero-chip"><CheckCircle2 size={13} /> {item}</span>
            ))}
          </div>
          <div className="hero-actions">
            <Link to="/products" className="button button-light">Explore products <ArrowUpRight size={17} /></Link>
            <Link to="/contact?intent=quote" className="hero-text-link">Request a corporate quote <ArrowUpRight size={17} /></Link>
          </div>
          <div className="hero-note"><span className="note-rule" /> Custom quotations with GST documentation.</div>
        </motion.div>
        <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ ...transition, delay: 0.12 }}>
          <img src="/images/hero-showcase.jpg" alt="Curated corporate Apple Mac, iPhone, and wireless audio hardware showcase" />
          <div className="hero-image-caption">
            <span>Apple · Dell · HP · Lenovo · Accessories · Services</span>
            <span>01 — 04</span>
          </div>
        </motion.div>
      </div>
      <a className="hero-scroll" href="#trust"><span>Discover</span><ArrowDown size={15} /></a>
      <div className="hero-index">B2B TECHNOLOGY / PROCUREMENT</div>
    </section>
  );
}
