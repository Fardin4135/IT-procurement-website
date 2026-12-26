import { useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { Home } from "./pages/Home";
import { Products } from "./pages/Products";
import { Solutions } from "./pages/Solutions";
import { Services } from "./pages/Services";
import { About } from "./pages/About";
import { Contact } from "./pages/Contact";
import { Privacy, Terms } from "./pages/Legal";
import { brand } from "./config/brand";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: "auto" }); }, [pathname]);
  return null;
}

function AppShell() {
  return <><ScrollToTop /><Navbar /><main><Routes>
    <Route path="/" element={<Home />} />
    <Route path="/products" element={<Products />} />
    <Route path="/solutions" element={<Solutions />} />
    <Route path="/services" element={<Services />} />
    <Route path="/about" element={<About />} />
    <Route path="/contact" element={<Contact />} />
    <Route path="/privacy" element={<Privacy />} />
    <Route path="/terms" element={<Terms />} />
    <Route path="*" element={<div className="not-found"><p className="eyebrow">404 / PAGE NOT FOUND</p><h1>This page isn't here.</h1><a href="/">Return home</a></div>} />
  </Routes></main><Footer /></>;
}

export default function App() {
  useEffect(() => { document.title = `${brand.name} | Business Technology Procurement`; }, []);
  return <BrowserRouter><AppShell /></BrowserRouter>;
}
