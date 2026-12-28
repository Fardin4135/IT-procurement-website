import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Mail, MapPin, Phone } from "lucide-react";
import { brand } from "../../config/brand";
import { QuoteForm } from "../forms/QuoteForm";
import { ContactForm } from "../forms/ContactForm";
import { SectionHeading } from "../ui/SectionHeading";

interface ContactBandProps {
  syncWithUrl?: boolean;
}

export function ContactBand({ syncWithUrl = false }: ContactBandProps) {
  const [params] = useSearchParams();
  const [localQuoteMode, setLocalQuoteMode] = useState(false);

  const quoteMode = syncWithUrl
    ? params.get("intent") === "quote" || Boolean(params.get("product"))
    : localQuoteMode;

  const phoneHref = brand.phone.startsWith("+91 000")
    ? undefined
    : `tel:${brand.phone.replace(/\s+/g, "")}`;

  return (
    <section className="section contact-section" id="contact-section" aria-label="Contact and location">
      <div className="container contact-layout">
        <div className="contact-details">
          <SectionHeading
            eyebrow="CONTACT DETAILS"
            title="We're ready to understand your requirements."
            description="Reach out for MacBook, iPhone, iPad, Dell, HP, or Lenovo enquiries, corporate quotes, or laptop servicing."
          />
          <div className="contact-detail">
            <Mail aria-hidden="true" />
            <div>
              <span>Email</span>
              <a href={`mailto:${brand.email}`}>{brand.email}</a>
            </div>
          </div>
          <div className="contact-detail">
            <Phone aria-hidden="true" />
            <div>
              <span>Phone</span>
              {phoneHref ? <a href={phoneHref}>{brand.phone}</a> : <p>{brand.phone}</p>}
            </div>
          </div>
          <div className="contact-detail">
            <MapPin aria-hidden="true" />
            <div>
              <span>Location</span>
              <p>{brand.location}</p>
            </div>
          </div>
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
          <div className="form-mode-tabs" role="tablist" aria-label="Enquiry type">
            {syncWithUrl ? (
              <>
                <Link to="/contact" className={!quoteMode ? "selected" : ""}>General message</Link>
                <Link to="/contact?intent=quote" className={quoteMode ? "selected" : ""}>Request a quote</Link>
              </>
            ) : (
              <>
                <button
                  type="button"
                  role="tab"
                  aria-selected={!quoteMode}
                  className={!quoteMode ? "selected" : ""}
                  onClick={() => setLocalQuoteMode(false)}
                >
                  General message
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={quoteMode}
                  className={quoteMode ? "selected" : ""}
                  onClick={() => setLocalQuoteMode(true)}
                >
                  Request a quote
                </button>
              </>
            )}
          </div>
          {quoteMode ? (
            <>
              <SectionHeading
                title="Tell us what your team needs."
                description="Complete the steps below. Required fields are marked through validation."
              />
              <QuoteForm />
            </>
          ) : (
            <>
              <SectionHeading
                title="How can we help?"
                description="Send a message and we'll follow up using your preferred contact details."
              />
              <ContactForm />
            </>
          )}
        </div>
      </div>
    </section>
  );
}
