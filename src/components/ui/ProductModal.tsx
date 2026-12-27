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
  const [selectedColor, setSelectedColor] = useState<string>("");

  useEffect(() => {
    if (product) {
      setSelectedVariant(product.variants[0] || "");
      // Start on first swatch only if it has a dedicated image, or leave blank to show the lineup
      setSelectedColor(product.colors?.[0]?.name || "");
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

  const gallerySwatches = (product?.colors || []).filter(c => Boolean(c.image));
  const matchedSwatch = product?.colors?.find(c => c.name === selectedColor);
  const displayImage = matchedSwatch?.image || product?.image || "";

  const quoteName = product
    ? [
        selectedVariant && selectedVariant !== product.name
          ? `${product.name} — ${selectedVariant}`
          : product.name,
        selectedColor ? `(${selectedColor})` : ""
      ]
        .filter(Boolean)
        .join(" ")
    : "";

  const quoteTarget = product
    ? `/contact?intent=quote&product=${encodeURIComponent(quoteName)}`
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

            <div className="product-modal-media-col">
              <div className="product-modal-media product-media-studio">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={displayImage}
                    src={displayImage}
                    alt={selectedColor ? `${product.name} in ${selectedColor}` : product.imageAlt}
                    initial={{ opacity: 0.2, scale: 0.985 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.2 }}
                    transition={{ duration: 0.2 }}
                  />
                </AnimatePresence>
                <div className="product-media-overlay">
                  <span className="product-cat-pill">{product.categoryLabel}</span>
                  {selectedColor && <span className="product-badge-pill">{selectedColor}</span>}
                </div>
              </div>

              {gallerySwatches.length > 1 && (
                <div className="modal-thumb-strip" role="tablist" aria-label="Preview finishes">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={selectedColor === ""}
                    className={`modal-thumb ${selectedColor === "" ? "is-active" : ""}`}
                    onClick={() => setSelectedColor("")}
                    title="View full lineup"
                  >
                    <img src={product.image} alt={`${product.name} lineup`} />
                    <span>All</span>
                  </button>
                  {gallerySwatches.map(swatch => {
                    const isActive = selectedColor === swatch.name;
                    return (
                      <button
                        key={swatch.name}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        className={`modal-thumb ${isActive ? "is-active" : ""}`}
                        onClick={() => setSelectedColor(swatch.name)}
                        title={swatch.name}
                      >
                        <img src={swatch.image!} alt={`${product.name} in ${swatch.name}`} />
                        <span>{swatch.name}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="product-modal-content">
              <p className="eyebrow">{product.eyebrow}</p>
              <h2 id="product-modal-title">{product.name}</h2>
              <p className="product-modal-desc">{product.description}</p>

              {product.colors && product.colors.length > 0 && (
                <div className="product-modal-section">
                  <span className="product-modal-label">
                    Finish — <strong>{selectedColor || "All colours"}</strong>
                  </span>
                  <div className="color-swatch-dots color-swatch-dots-lg">
                    {product.colors.map(color => (
                      <button
                        key={color.name}
                        type="button"
                        title={color.name}
                        aria-label={color.name}
                        aria-pressed={selectedColor === color.name}
                        className={`color-swatch-dot color-swatch-dot-lg ${selectedColor === color.name ? "is-selected" : ""}`}
                        style={{ backgroundColor: color.hex }}
                        onClick={() => setSelectedColor(color.name)}
                      />
                    ))}
                  </div>
                </div>
              )}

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
