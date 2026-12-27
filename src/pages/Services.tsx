import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { services } from "../data/content";
import { SectionHeading } from "../components/ui/SectionHeading";
import { CTASection } from "../components/home/CTASection";

export function Services() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow eyebrow-on-dark"><span className="eyebrow-dot" /> Corporate Hardware &amp; Services</p>
          <h1>Procurement &amp; laptop care<br /><em>from brief to handover.</em></h1>
          <p>
            End-to-end sourcing for Apple Mac, iPhone, Dell, HP, Lenovo, and Apple accessories — paired with practical laptop services, diagnostics, and maintenance for business teams.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="services-hero-card">
            <div className="services-hero-card-copy">
              <p className="eyebrow">FULL LIFECYCLE SUPPORT</p>
              <h2>One partner for devices, accessories, and ongoing laptop servicing</h2>
              <p>
                Whether you need a fresh batch of MacBook Pro or ThinkPad devices, an iPhone 18 corporate rollout, genuine Apple accessories, or diagnostics and upgrades for existing laptops — we keep your business moving.
              </p>
              <Link to="/contact?intent=quote&product=Laptop%20Service%20%26%20Repair" className="button button-primary">
                Request service quote <ArrowUpRight size={17} />
              </Link>
            </div>
            <div className="services-hero-card-media">
              <img src="/images/about-laptop-services.jpg" alt="IT technician inspecting and servicing corporate laptops" />
            </div>
          </div>

          <SectionHeading
            eyebrow="WHAT WE DO"
            title="Technology procurement & care, made manageable"
            description="Every engagement is scoped to your organisation's device mix, quantity, delivery schedule, and support requirements."
          />

          <div className="services-list">
            {services.map(({ title, text, benefits, icon: Icon }, i) => (
              <article className="service-row" key={title}>
                <div className="service-index">{String(i + 1).padStart(2, "0")}</div>
                <div className="service-icon"><Icon size={25} /></div>
                <div className="service-copy">
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <ul>{benefits.map(b => <li key={b}>{b}</li>)}</ul>
                </div>
                <Link
                  to={`/contact?intent=quote&product=${encodeURIComponent(title)}`}
                  aria-label={`Enquire about ${title}`}
                  className="service-arrow"
                >
                  <ArrowUpRight />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
