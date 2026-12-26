import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

export function Hero() {
  const reduce = useReducedMotion();
  const transition = reduce ? { duration: 0 } : { duration: 0.65, ease: "easeOut" as const };
  return (
    <section className="hero">
      <div className="hero-grid">
        <motion.div className="hero-copy" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={transition}>
          <p className="eyebrow eyebrow-on-dark"><span className="eyebrow-dot" /> Corporate IT procurement & technology solutions</p>
          <h1>Technology procurement.<br /><em>Made simple.</em></h1>
          <p className="hero-description">Empowering businesses with reliable technology procurement, premium Apple devices and tailored IT solutions.</p>
          <div className="hero-actions">
            <Link to="/solutions" className="button button-light">Explore our solutions <ArrowUpRight size={17} /></Link>
            <Link to="/contact?intent=quote" className="hero-text-link">Request a quote <ArrowUpRight size={17} /></Link>
          </div>
          <div className="hero-note"><span className="note-rule" /> Supporting startups, growing businesses and enterprise teams.</div>
        </motion.div>
        <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ ...transition, delay: 0.12 }}>
          <img src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1500&q=90" alt="Premium laptop in a modern professional workspace" />
          <div className="hero-image-caption"><span>Technology for the way business works</span><span>01 — 04</span></div>
        </motion.div>
      </div>
      <a className="hero-scroll" href="#trust"><span>Discover</span><ArrowDown size={15} /></a>
      <div className="hero-index">B2B TECHNOLOGY / PROCUREMENT</div>
    </section>
  );
}
