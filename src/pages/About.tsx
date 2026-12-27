import { motion } from "framer-motion";
import { ArrowUpRight, Building2, CheckCircle2, ShieldCheck, Wrench } from "lucide-react";
import { Link } from "react-router-dom";
import { partnerSectors, whatWeProvide } from "../data/content";
import { SectionHeading } from "../components/ui/SectionHeading";
import { CTASection } from "../components/home/CTASection";

import { brand } from "../config/brand";

const strengths = [
  {
    value: "50+",
    label: "Corporate Partners",
    text: "Trusted by over 50 corporate organisations across IT, finance, design & operations."
  },
  {
    value: "Authorized",
    label: "Apple Reseller",
    text: "Genuine Mac, iPhone 18 Pro / Air / 17 / 17e / 16, iPad lineup & Apple accessories."
  },
  {
    value: "Multi-Brand",
    label: "Apple, Dell, HP & Lenovo",
    text: "Single procurement partner for mixed Mac & Windows corporate fleets."
  },
  {
    value: "End-to-End",
    label: "Sales & Laptop Services",
    text: "From sourcing and GST invoicing to diagnostics, upgrades, and ongoing care."
  }
];

export function About() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="hero-badge-row">
            <span className="authorized-reseller-badge">
              <ShieldCheck size={14} /> {brand.authorizedBadge}
            </span>
            <span className="partner-stat-badge">
              {brand.partnerCount} Corporate Partners
            </span>
          </div>
          <h1>Your corporate partner for<br /><em>hardware &amp; services.</em></h1>
          <p>
            An <strong>Authorized Apple Reseller</strong> already partnered with <strong>50+ corporate companies</strong> to supply Apple Mac, iPhones, iPads, Dell, HP &amp; Lenovo laptops, genuine Apple accessories, and dependable laptop services.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container about-layout">
          <motion.div
            className="about-image about-image-elevated"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
          >
            <img
              src="/images/about-corporate-partnership.jpg"
              alt="Corporate team collaborating with modern laptops in a glass-walled office boardroom"
            />
            <div className="about-image-badge">
              <Building2 size={18} />
              <div>
                <strong>50+ Corporate Partners</strong>
                <span>Authorized Apple Reseller · Trusted across industries</span>
              </div>
            </div>
          </motion.div>

          <div className="about-copy">
            <SectionHeading
              eyebrow="WHO WE ARE"
              title="Built on trust, partnerships, and dependable IT sourcing"
              description="SANA ENTERPRISES is an Authorized Apple Reseller already partnered with 50+ corporate companies that rely on us for smooth, honest, and responsive technology procurement."
            />
            <p>
              Whether you are equipping a brand-new team with MacBook Air, MacBook Pro, MacBook Neo, iMac, or Mac mini units, upgrading leadership devices with iPhone 18 Pro (Burgundy, Glacier, Silver &amp; Black), iPhone Air, iPhone 17, 17e, or 16, supplying iPad Pro / Air / iPad / mini fleets, or rolling out Dell, HP, and Lenovo laptops across departments — we handle the sourcing, documentation, and coordination so your team stays productive.
            </p>
            <p>
              Beyond hardware sales, we supply almost the entire range of genuine Apple accessories and provide hands-on laptop services, diagnostics, upgrades, and maintenance to keep your fleet running reliably long after delivery.
            </p>
            <div className="about-check-list">
              <span><CheckCircle2 size={16} /> Authorized Apple Reseller — genuine warranty &amp; devices</span>
              <span><CheckCircle2 size={16} /> 50+ corporate partners &amp; repeat business clients</span>
              <span><CheckCircle2 size={16} /> GST-compliant quotations &amp; dedicated service support</span>
            </div>
            <div className="about-inline-actions">
              <Link to="/products" className="button button-primary">Explore our products <ArrowUpRight size={17} /></Link>
              <Link to="/contact?intent=quote" className="button button-secondary">Partner with us</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="about-strengths-strip">
        <div className="container">
          <div className="strengths-grid">
            {strengths.map(item => (
              <div className="strength-card" key={item.value}>
                <span className="strength-value">{item.value}</span>
                <h3>{item.label}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-provide">
        <div className="container">
          <SectionHeading
            eyebrow="WHAT WE SELL & PROVIDE"
            title="Everything your business needs under one roof"
            description="From flagship Apple devices and multi-brand Windows laptops to accessories and laptop services — discover how we support your organisation."
          />
          <div className="provide-bento">
            {whatWeProvide.map((item, idx) => (
              <article className={`provide-card provide-card-${idx + 1}`} key={item.id}>
                <div className="provide-media">
                  <img src={item.image} alt={item.title} loading="lazy" />
                </div>
                <div className="provide-copy">
                  <p className="eyebrow">{item.eyebrow}</p>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <Link to={item.link} className="inline-link">
                    {item.cta} <ArrowUpRight size={15} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-partners">
        <div className="container">
          <div className="partners-header">
            <SectionHeading
              eyebrow="CORPORATE PARTNERSHIPS"
              title="Trusted by 50+ corporate partners across industries"
              description="We have partnered with 50+ corporate companies across diverse sectors — helping founders, IT managers, and procurement teams source authorized hardware and keep fleets maintained."
              light
            />
            <div className="partner-trust-card">
              <ShieldCheck size={22} />
              <div>
                <strong>Verified B2B Approach</strong>
                <span>Confidential client list shared privately on corporate onboarding.</span>
              </div>
            </div>
          </div>
          <div className="partner-sectors-grid">
            {partnerSectors.map((sector, i) => (
              <article className="partner-sector-card" key={sector.title}>
                <span className="partner-sector-index">0{i + 1}</span>
                <h3>{sector.title}</h3>
                <p>{sector.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container about-layout about-layout-reverse">
          <div className="about-copy">
            <SectionHeading
              eyebrow="LAPTOP SERVICES & CARE"
              title="Hardware sales backed by dependable service support"
              description="Our relationship does not end at delivery. We help corporate partners keep laptops performing at their best with practical technical care."
            />
            <ul className="service-highlights-list">
              <li><Wrench size={17} /> <div><strong>Diagnostics &amp; Hardware Inspection</strong><span>Quick issue identification across MacBooks and Windows corporate laptops.</span></div></li>
              <li><Wrench size={17} /> <div><strong>Upgrades &amp; Repairs</strong><span>Support for battery, display, storage, memory, keyboard, and component servicing.</span></div></li>
              <li><Wrench size={17} /> <div><strong>Preventive Maintenance &amp; Rollouts</strong><span>Fleet readiness checks and ongoing servicing tailored to your business schedule.</span></div></li>
            </ul>
            <Link to="/services" className="button button-primary" style={{ marginTop: 22 }}>
              Explore all services <ArrowUpRight size={17} />
            </Link>
          </div>
          <div className="about-image about-image-elevated">
            <img
              src="/images/about-laptop-services.jpg"
              alt="IT technician servicing and inspecting corporate aluminum laptops on a modern workbench"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section className="section about-values">
        <div className="container">
          <SectionHeading eyebrow="OUR FOUNDATION" title="The principles behind our partnerships" />
          <div className="about-principles">
            <article><span>01</span><h3>Mission</h3><p>Make corporate IT procurement simpler, faster, and more dependable through curated sourcing, clear communication, and ongoing service support.</p></article>
            <article><span>02</span><h3>Vision</h3><p>Be the go-to technology partner for ambitious companies — combining Apple, Windows, mobile fleets, accessories, and laptop care under one roof.</p></article>
            <article><span>03</span><h3>Values</h3><p>Transparency, genuine sourcing, accountability, timely delivery, and long-term respect for every corporate partner we serve.</p></article>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
