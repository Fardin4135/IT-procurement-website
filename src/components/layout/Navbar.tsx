import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { brand } from "../../config/brand";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="nav-shell">
        <Link to="/" className="brand-lockup" aria-label={`${brand.name} home`}>
          <img src="/logo.png" alt={`${brand.name} logo`} className="brand-logo-img" />
          <span>{brand.name}</span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {brand.navigation.map(item => (
            <NavLink key={item.href} to={item.href} end={item.href === "/"}>{item.label}</NavLink>
          ))}
        </nav>
        <div className="nav-actions">
          <Link className="nav-quote" to="/contact?intent=quote">Request a quote <ArrowUpRight size={16} /></Link>
          <button className="menu-toggle" onClick={() => setOpen(v => !v)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      <div className={`mobile-menu ${open ? "mobile-menu-open" : ""}`}>
        <nav aria-label="Mobile navigation">
          {brand.navigation.map(item => (
            <NavLink key={item.href} to={item.href} end={item.href === "/"}>{item.label}</NavLink>
          ))}
          <Link to="/contact?intent=quote" className="mobile-quote">Request a quote <ArrowUpRight size={17} /></Link>
        </nav>
      </div>
    </header>
  );
}
