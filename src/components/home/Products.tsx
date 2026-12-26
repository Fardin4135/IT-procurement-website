import { products } from "../../data/products";
import { ProductCard } from "../ui/ProductCard";
import { SectionHeading } from "../ui/SectionHeading";

export function Products() {
  return <section className="section section-products" id="products"><div className="container">
    <SectionHeading eyebrow="PRODUCTS / 01" title="Premium technology for modern businesses" description="Explore business-ready Apple devices and technology products selected to support your organisation's requirements." />
    <div className="products-grid">{products.map(product => <ProductCard key={product.id} product={product} />)}</div>
  </div></section>;
}
