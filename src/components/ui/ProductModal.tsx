import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, X } from "lucide-react";
import { Link } from "react-router-dom";
import type { Product } from "../../data/products";

type ProductModalProps = {
  product: Product | null;
  onClose: () => void;
};

export function ProductModal({ product, onClose }: ProductModalProps) {
  const [selectedVariant, setSelectedVariant] = useState<string>("");

  useEffect(() => {
    if (product) {
      setSelectedVariant(product.variants[0] || "");
      const onKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") onClose();
      };
      document.addEventListener("keydown", onKey);
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.removeEventListener("keydown", onKey);
        document.body.style.overflow = prevOverflow;
      };
    }
  }, [product, onClose]);

  const quoteTarget = product
    ? `/contact?intent=quote&product=${encodeURIComponent(
        selectedVariant && selectedVariant !== product.name
          ? `${product.name} — ${selectedVariant}`
          : product.name
      )}`
    : "/contact?intent=quote";

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          className="product-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
        >
          <motion.div
            className="product-modal"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
            onClick={e => e.stopPropagation()}
          >
            <button
              type="button"
              className="product-modal-close"
              onClick={onClose}
              aria-label="Close product details"
            >
              <X size={20} />
            </button>

            <div className="product-modal-media">
              <img src={product.image} alt={product.imageAlt} />
              <div className="product-media-overlay">
                <span className="product-cat-pill">{product.categoryLabel}</span>
                {product.badge && <span className="product-badge-pill">{product.badge}</span>}
              </div>
            </div>

            <div className="product-modal-content">
              <p className="eyebrow">{product.eyebrow}</p>
              <h2 id="product-modal-title">{product.name}</h2>
              <p className="product-modal-desc">{product.description}</p>

              <div className="product-modal-section">
                <span className="product-modal-label">Available models &amp; variants</span>
                <div className="variant-chips">
                  {product.variants.map(variant => {
                    const active = selectedVariant === variant;
                    return (
                      <button
                        key={variant}
                        type="button"
                        className={`variant-chip ${active ? "is-active" : ""}`}
                        onClick={() => setSelectedVariant(variant)}
                      >
                        {active && <Check size={13} />}
                        <span>{variant}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="product-modal-section">
                <span className="product-modal-label">Key highlights</span>
                <ul className="product-modal-features">
                  {product.features.map(feature => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </div>

              <div className="product-modal-cta">
                <div className="product-modal-note">
                  <strong>Custom Corporate Quote</strong>
                  <span>Commercial terms, availability &amp; GST billing confirmed on enquiry.</span>
                </div>
                <Link className="button button-primary" to={quoteTarget} onClick={onClose}>
                  Request quote <ArrowUpRight size={17} />
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
