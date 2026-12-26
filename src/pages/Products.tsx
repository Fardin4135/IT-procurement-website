import { products } from "../data/products";
import { ProductCard } from "../components/ui/ProductCard";
import { SectionHeading } from "../components/ui/SectionHeading";
import { CTASection } from "../components/home/CTASection";

export function Products() {
  return <><section className="page-hero"><div className="container"><p className="eyebrow">PRODUCT CATEGORIES</p><h1>Technology that moves<br /><em>business forward.</em></h1><p>Explore devices and equipment for modern teams, from individual professionals to larger business requirements.</p></div></section><section className="section"><div className="container"><SectionHeading eyebrow="OUR RANGE" title="Business-ready technology" description="Tell us what your team needs. Product configurations, availability and commercial terms are confirmed during the quotation process." /><div className="products-grid">{products.map(p => <ProductCard key={p.id} product={p} />)}</div></div></section><CTASection /></>;
}
