import { ArrowUpRight, Headphones, Laptop, Monitor, Smartphone, Tablet, Wrench } from "lucide-react";
import { Link } from "react-router-dom";

const ecosystem = [
  { icon: Laptop, title: "Apple Mac", detail: "MacBook Air, Pro, Neo, iMac & Mac mini", href: "/products?category=mac" },
  { icon: Smartphone, title: "iPhone Lineup", detail: "18 Pro, Air, 17, 17e & 16 Series", href: "/products?category=iphone" },
  { icon: Tablet, title: "iPad Lineup", detail: "iPad Pro, Air, iPad & iPad mini", href: "/products?category=ipad" },
  { icon: Monitor, title: "Windows Fleets", detail: "Dell, HP & Lenovo Business Laptops", href: "/products?category=windows" },
  { icon: Headphones, title: "Accessories", detail: "Magic Keyboard, AirPods, MagSafe & more", href: "/products?category=accessories" },
  { icon: Wrench, title: "Laptop Services", detail: "Diagnostics, Upgrades & Corporate Care", href: "/services" }
];

export function BrandEcosystem() {
  return (
    <section className="ecosystem-strip" aria-label="Our hardware and service categories">
      <div className="container">
        <div className="ecosystem-top">
          <span className="ecosystem-kicker">ONE PARTNER · COMPLETE CORPORATE IT</span>
          <Link to="/about" className="ecosystem-about-link">
            About our partnerships <ArrowUpRight size={14} />
          </Link>
        </div>
        <div className="ecosystem-grid">
          {ecosystem.map(({ icon: Icon, title, detail, href }) => (
            <Link key={title} to={href} className="ecosystem-card">
              <span className="ecosystem-icon"><Icon size={19} strokeWidth={1.7} /></span>
              <div>
                <strong>{title}</strong>
                <span>{detail}</span>
              </div>
              <ArrowUpRight size={15} className="ecosystem-arrow" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
