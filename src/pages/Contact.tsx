import { Link, useSearchParams } from "react-router-dom";
import { Mail, MapPin, Phone} from "lucide-react";
import { brand } from "../config/brand";
import { QuoteForm } from "../components/forms/QuoteForm";
import { ContactForm } from "../components/forms/ContactForm";
import { SectionHeading } from "../components/ui/SectionHeading";

export function Contact() {
  const [params] = useSearchParams();
  const quoteMode = params.get("intent") === "quote" || Boolean(params.get("product"));
  return <>
    <section className="page-hero page-hero-compact page-hero-contact">
      <div className="page-hero-bg" aria-hidden="true">
        <img src="/images/contact-partnership-hero.jpg" alt="" />
        <div className="page-hero-scrim" />
      </div>
      <div className="container page-hero-content">
        <p className="eyebrow eyebrow-on-dark"><span className="eyebrow-dot" /> LET&apos;S TALK</p>
        <h1>Start with a<br /><em>conversation.</em></h1>
        <p>Tell us about your business technology requirements. We&apos;ll take it from there.</p>
      </div>
    </section>
    <section className="section contact-section"><div className="container contact-layout"><div className="contact-details"><SectionHeading eyebrow="CONTACT DETAILS" title="We're ready to understand your requirements." description="Use the details below or send a message. Contact information can be updated centrally in the brand configuration." />
      <div className="contact-detail"><Mail /><div><span>Email</span><a href={`mailto:${brand.email}`}>{brand.email}</a></div></div>
      <div className="contact-detail"><Phone /><div><span>Phone</span><p>{brand.phone}</p></div></div>
      <div className="contact-detail"><MapPin /><div><span>Location</span><p>{brand.location}</p></div></div>
      {/* <div className="contact-detail"><Clock /><div><span>Business hours</span><p>{brand.businessHours}</p></div></div> */}
    <div className="map-container">
  <iframe
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.7812476345584!2d77.59519497320885!3d12.921776615972462!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae150036dec777%3A0x977e7d8065993083!2sSana%20Enterprises!5e0!3m2!1sen!2sin!4v1798296987612!5m2!1sen!2sin"
    width="100%"
    height="400"
    style={{ border: 0 }}
    allowFullScreen
    loading="lazy"
    referrerPolicy="strict-origin-when-cross-origin"
    title="Sana Enterprises Google Maps Location"
  />
</div>
    </div>
    <div className="contact-form-panel">
      <div className="form-mode-tabs">
        <Link to="/contact" className={!quoteMode ? "selected" : ""}>General message</Link>
        <Link to="/contact?intent=quote" className={quoteMode ? "selected" : ""}>Request a quote</Link>
      </div>
      {quoteMode ? <><SectionHeading title="Tell us what your team needs." description="Complete the steps below. Required fields are marked through validation." /><QuoteForm /></> : <><SectionHeading title="How can we help?" description="Send a message and we'll follow up using your preferred contact details." /><ContactForm /></>}
    </div></div></section></>;
}
