import { ArrowUpRight, Layers3 } from "lucide-react";
import { Link } from "react-router-dom";
import type { Product } from "../../data/products";

type ProductCardProps = {
  product: Product;
  onInspect?: (product: Product) => void;
};

export function ProductCard({ product, onInspect }: ProductCardProps) {
  const quoteHref = `/contact?intent=quote&product=${encodeURIComponent(product.name)}`;

  return (
    <article className="product-card-v2">
      <div
        className="product-media"
        onClick={() => onInspect?.(product)}
        role={onInspect ? "button" : undefined}
        tabIndex={onInspect ? 0 : undefined}
        onKeyDown={e => {
          if (onInspect && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            onInspect(product);
          }
        }}
        aria-label={onInspect ? `View details and variants for ${product.name}` : undefined}
      >
        <img src={product.image} alt={product.imageAlt} loading="lazy" />
        <div className="product-media-overlay">
          <span className="product-cat-pill">{product.categoryLabel}</span>
          {product.badge && <span className="product-badge-pill">{product.badge}</span>}
        </div>
        {onInspect && (
          <span className="product-quickview-pill">
            <Layers3 size={13} />
            <span>{product.variants.length} variants</span>
          </span>
        )}
      </div>

      <div className="product-body">
        <p className="product-eyebrow">{product.eyebrow}</p>
        <h3>{product.name}</h3>
        <p className="product-desc">{product.description}</p>

        <ul className="product-feature-list">
          {product.features.map(feature => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>

        <div className="product-footer-row">
          <span className="product-price-note">Quote on request</span>
          <div className="product-actions">
            {onInspect && (
              <button
                type="button"
                className="product-details-btn"
                onClick={() => onInspect(product)}
              >
                Variants
              </button>
            )}
            <Link className="product-quote-btn" to={quoteHref}>
              {product.action} <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
