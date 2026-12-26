import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { Product } from "../../data/products";

export function ProductCard({ product }: { product: Product }) {
  return <article className="product-card">
    <Link to={`/contact?intent=quote&product=${encodeURIComponent(product.name)}`} className="product-image-link" aria-label={`Enquire about ${product.name}`}>
      <img src={product.image} alt={product.imageAlt} loading="lazy" />
      <span className="product-image-arrow"><ArrowUpRight size={20} /></span>
    </Link>
    <div className="product-card-copy"><p className="eyebrow">{product.eyebrow}</p><h3>{product.name}</h3><p>{product.description}</p>
      <ul>{product.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
      <Link className="inline-link" to={`/contact?intent=quote&product=${encodeURIComponent(product.name)}`}>{product.action} <ArrowUpRight size={16} /></Link>
    </div>
  </article>;
}
