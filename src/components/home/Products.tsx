import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { productCategories, products, type Product, type ProductCategory } from "../../data/products";
import { ProductCard } from "../ui/ProductCard";
import { ProductModal } from "../ui/ProductModal";
import { SectionHeading } from "../ui/SectionHeading";

export function Products() {
  const [activeCategory, setActiveCategory] = useState<"all" | ProductCategory>("all");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const visibleProducts = useMemo(() => {
    if (activeCategory === "all") {
      return products.filter(p => p.featured);
    }
    return products.filter(p => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section className="section section-products" id="products">
      <div className="container">
        <div className="products-header-row">
          <SectionHeading
            eyebrow="PRODUCTS / 01"
            title="Hardware & accessories for modern teams"
            description="Browse our full lineup across Apple Mac, iPhone, Dell, HP, Lenovo, and genuine Apple accessories. Commercial pricing is tailored to your requirement and shared on quote."
          />
          <Link to="/products" className="button button-secondary products-all-link">
            View all {products.length} lines <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="category-tabs" role="tablist" aria-label="Filter products by category">
          {productCategories.map(cat => {
            const isActive = activeCategory === cat.id;
            const count = cat.id === "all"
              ? products.filter(p => p.featured).length
              : products.filter(p => p.category === cat.id).length;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`category-tab ${isActive ? "is-active" : ""}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {isActive && (
                  <motion.span
                    layoutId="homeCategoryPill"
                    className="category-tab-indicator"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="category-tab-label">{cat.id === "all" ? "Featured" : cat.label}</span>
                <span className="category-tab-count">{count}</span>
              </button>
            );
          })}
        </div>

        <motion.div
          layout
          className="products-grid-v2"
          initial={false}
        >
          {visibleProducts.map(product => (
            <motion.div
              key={product.id}
              layout
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28 }}
            >
              <ProductCard product={product} onInspect={setSelectedProduct} />
            </motion.div>
          ))}
        </motion.div>

        <div className="catalog-banner">
          <div>
            <strong>Need another model, storage tier, or niche Apple accessory?</strong>
            <p>We source the complete Apple lineup (including earlier iPhone models &amp; custom Mac configs) plus Windows fleets and corporate accessories on request.</p>
          </div>
          <div className="catalog-banner-actions">
            <Link to="/products" className="button button-secondary">Full catalog</Link>
            <Link to="/contact?intent=quote" className="button button-primary">Ask for a model <ArrowUpRight size={16} /></Link>
          </div>
        </div>
      </div>

      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </section>
  );
}
