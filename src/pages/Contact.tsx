import { ContactBand } from "../components/layout/ContactBand";

export function Contact() {
  return (
    <>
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
      <ContactBand syncWithUrl />
    </>
  );
}
