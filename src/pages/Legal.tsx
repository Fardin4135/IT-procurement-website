import { SectionHeading } from "../components/ui/SectionHeading";
export function Privacy() {
  return <section className="section legal-page"><div className="container"><SectionHeading eyebrow="LEGAL" title="Privacy policy" description="This is a launch placeholder, not a complete legal policy." /><p>Before launch, publish a reviewed policy explaining what personal information is collected through enquiry forms, why it is used, how long it is retained, who processes it, how users can exercise applicable rights, and how to contact the company about privacy concerns.</p></div></section>;
}
export function Terms() {
  return <section className="section legal-page"><div className="container"><SectionHeading eyebrow="LEGAL" title="Terms and conditions" description="This is a launch placeholder, not binding terms." /><p>Before launch, publish reviewed terms covering quotations, product availability, pricing and taxes, order acceptance, payment, delivery, returns, warranties, limitations and governing law.</p></div></section>;
}
