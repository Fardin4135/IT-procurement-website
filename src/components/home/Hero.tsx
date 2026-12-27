import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { brand } from "../../config/brand";

export function Hero() {
  const reduce = useReducedMotion();
  const transition = reduce ? { duration: 0 } : { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <section className="hero hero-fullbleed">
      <div className="hero-bg-layer" aria-hidden="true">
        <img
          src="/images/hero-showcase.jpg"
          alt=""
          className="hero-bg-img"
        />
        <div className="hero-bg-scrim" />
        <div className="hero-bg-glow" />
      </div>

      <div className="hero-inner-container">
        <motion.div
          className="hero-copy hero-copy-fullbleed"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={transition}
        >
          <div className="hero-badge-row">
            <span className="authorized-reseller-badge">
              <ShieldCheck size={14} /> {brand.authorizedBadge}
            </span>
            <span className="partner-stat-badge">
              {brand.partnerCount} Corporate Partners
            </span>
          </div>

          <h1>Technology procurement.<br /><em>Made simple.</em></h1>

          <p className="hero-description">
            An <strong>Authorized Apple Reseller</strong> trusted by {brand.partnerCount} corporate companies — delivering Apple devices, Dell, HP &amp; Lenovo laptops, genuine accessories, and dependable laptop services.
          </p>

          <div className="hero-actions">
            <Link to="/products" className="button button-light">
              Explore products <ArrowUpRight size={17} />
            </Link>
            <Link to="/contact?intent=quote" className="hero-text-link">
              Request a corporate quote <ArrowUpRight size={17} />
            </Link>
          </div>

          <div className="hero-note">
            <span className="note-rule" /> Genuine authorized supply &amp; GST billing — pricing shared on quote.
          </div>
        </motion.div>
      </div>

      <a className="hero-scroll" href="#trust"><span>Discover</span><ArrowDown size={15} /></a>
      <div className="hero-index">AUTHORIZED APPLE RESELLER · B2B IT</div>
    </section>
  );
}
