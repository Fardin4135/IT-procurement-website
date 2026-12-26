import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
export function CTASection() {
  return <section className="cta-section"><div className="container cta-inner"><div><p className="eyebrow eyebrow-on-dark">START A CONVERSATION</p><h2>Let's find the right technology for your team.</h2><p>Share your requirements and receive a considered response from our team.</p></div><Link to="/contact?intent=quote" className="button button-light">Request a quotation <ArrowUpRight size={17} /></Link></div></section>;
}
