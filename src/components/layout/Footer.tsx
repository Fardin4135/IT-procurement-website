import { Link } from "react-router-dom";
import { ArrowUp, Linkedin, Instagram } from "lucide-react";
import { brand } from "../../config/brand";

export function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link to="/" className="brand-lockup"><img src="/logo.png" alt={`${brand.name} logo`} className="brand-logo-img brand-logo-img-footer" /><span>{brand.name}</span></Link>
          <p>{brand.description}</p>
        </div>
        <div className="footer-column"><h3>Explore</h3>
          <Link to="/">Home</Link><Link to="/products">Products</Link><Link to="/solutions">Solutions</Link><Link to="/services">Services</Link><Link to="/about">About</Link><Link to="/contact">Contact</Link>
        </div>
        <div className="footer-column"><h3>Business</h3>
          <Link to="/services">Corporate procurement</Link><Link to="/contact?intent=quote">Request a quote</Link><Link to="/privacy">Privacy policy</Link><Link to="/terms">Terms and conditions</Link>
        </div>
        <div className="footer-column"><h3>Contact</h3>
          <a href={`mailto:${brand.email}`}>{brand.email}</a><a href={brand.phone.startsWith("+91 000") ? undefined : `tel:${brand.phone.replace(/\s+/g, "")}`}>{brand.phone}</a><span>{brand.location}</span>
          <div className="social-links">
            {brand.social.linkedin && <a href={brand.social.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>}
            {brand.social.instagram && <a href={brand.social.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={18} /></a>}
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="footer-bottom-meta">
          <span>© {year} {brand.name}. All rights reserved.</span>
          <span>{brand.authorizedBadge} · {brand.partnerCount} Corporate Partners</span>
        </div>
        <button
          type="button"
          className="footer-to-top"
          onClick={scrollToTop}
          aria-label="Go to top"
          title="Go to top"
        >
          <ArrowUp size={18} aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
