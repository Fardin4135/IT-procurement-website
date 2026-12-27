import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Search, ShieldCheck, Sparkles, X } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import { productCategories, products, type Product, type ProductCategory } from "../data/products";
import { ProductCard } from "../components/ui/ProductCard";
import { ProductModal } from "../components/ui/ProductModal";
import { CTASection } from "../components/home/CTASection";

function parseCategory(value: string | null): "all" | ProductCategory {
  if (value === "mac" || value === "iphone" || value === "ipad" || value === "windows" || value === "accessories") {
    return value;
  }
  return "all";
}

export function Products() {
  const [params, setParams] = useSearchParams();
  const initialCat = parseCategory(params.get("category"));
  const [activeCategory, setActiveCategory] = useState<"all" | ProductCategory>(initialCat);
  const [query, setQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleCategoryChange = (id: "all" | ProductCategory) => {
    setActiveCategory(id);
    if (id === "all") {
      params.delete("category");
      setParams(params, { replace: true });
    } else {
      setParams({ category: id }, { replace: true });
    }
  };

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter(p => {
      const catMatch = activeCategory === "all" || p.category === activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.features.some(f => f.toLowerCase().includes(q)) ||
        p.variants.some(v => v.toLowerCase().includes(q))
      );
    });
  }, [activeCategory, query]);

  const activeMeta = productCategories.find(c => c.id === activeCategory);

  return (
    <>
      <section className="page-hero page-hero-products">
        <div className="container">
          <p className="eyebrow eyebrow-on-dark"><span className="eyebrow-dot" /> Complete Hardware Catalog</p>
          <h1>Devices &amp; accessories<br /><em>built for business.</em></h1>
          <p>
            Explore our Apple Mac lineup, iPhone series (all variants), Dell, HP &amp; Lenovo laptops, and genuine Apple accessories. Every item is quoted individually for your exact spec and quantity.
          </p>
          <div className="hero-chips">
            <span className="hero-chip"><Sparkles size={13} /> Click any card to inspect variants</span>
            <span className="hero-chip"><ShieldCheck size={13} /> Genuine hardware &amp; GST billing</span>
          </div>
        </div>
      </section>

      <section className="section products-catalog-section">
        <div className="container">
          <div className="catalog-toolbar">
            <div className="category-tabs" role="tablist" aria-label="Product categories">
              {productCategories.map(cat => {
                const isActive = activeCategory === cat.id;
                const count = cat.id === "all" ? products.length : products.filter(p => p.category === cat.id).length;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`category-tab ${isActive ? "is-active" : ""}`}
                    onClick={() => handleCategoryChange(cat.id)}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="catalogCategoryPill"
                        className="category-tab-indicator"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="category-tab-label">{cat.label}</span>
                    <span className="category-tab-count">{count}</span>
                  </button>
                );
              })}
            </div>

            <div className="catalog-search">
              <Search size={16} />
              <input
                type="search"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search MacBook Neo, iPhone 18, Dell, AirPods..."
                aria-label="Search products"
              />
              {query && (
                <button type="button" onClick={() => setQuery("")} aria-label="Clear search">
                  <X size={15} />
                </button>
              )}
            </div>
          </div>

          <div className="catalog-meta-bar">
            <div>
              <h2>{activeMeta?.label}</h2>
              <p>{activeMeta?.description}</p>
            </div>
            <span className="catalog-result-pill">
              Showing {filteredProducts.length} of {products.length} lines · Quote on request
            </span>
          </div>

          {filteredProducts.length > 0 ? (
            <motion.div layout className="products-grid-v2">
              {filteredProducts.map(product => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <ProductCard product={product} onInspect={setSelectedProduct} />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <div className="catalog-empty">
              <h3>No matching products found</h3>
              <p>We likely still source it! Clear your search or request a custom quote for any Apple, Dell, HP, or Lenovo model.</p>
              <div className="catalog-banner-actions">
                <button type="button" className="button button-secondary" onClick={() => { setQuery(""); handleCategoryChange("all"); }}>
                  Show all products
                </button>
                <Link to="/contact?intent=quote" className="button button-primary">
                  Request custom item <ArrowUpRight size={16} />
                </Link>
              </div>
            </div>
          )}

          <div className="catalog-banner catalog-banner-dark">
            <div>
              <p className="eyebrow eyebrow-on-dark">FULL MODEL &amp; ACCESSORY COVERAGE</p>
              <h3>Don&apos;t see a specific configuration or older model?</h3>
              <p>
                From custom-built Mac Studio / CTO MacBooks and every iPhone generation to niche Apple cables, docks, cases, and corporate laptop repair parts — share your requirement and our team will source it.
              </p>
            </div>
            <Link to="/contact?intent=quote" className="button button-light">
              Send your requirement <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
      <CTASection />
    </>
  );
}
