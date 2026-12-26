import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { services } from "../data/content";
import { SectionHeading } from "../components/ui/SectionHeading";
import { CTASection } from "../components/home/CTASection";

export function Services() {
  return <><section className="page-hero"><div className="container"><p className="eyebrow">CORPORATE SERVICES</p><h1>Procurement support<br /><em>from brief to handover.</em></h1><p>Practical sourcing and coordination services designed around the way your organisation purchases and deploys technology.</p></div></section><section className="section"><div className="container"><SectionHeading eyebrow="WHAT WE DO" title="Technology procurement, made more manageable" description="Service scope is agreed against each enquiry, including availability, delivery and any deployment requirements." /><div className="services-list">{services.map(({ title, text, benefits, icon: Icon }, i) => <article className="service-row" key={title}><div className="service-index">0{i + 1}</div><div className="service-icon"><Icon size={26} /></div><div className="service-copy"><h3>{title}</h3><p>{text}</p><ul>{benefits.map(b => <li key={b}>{b}</li>)}</ul></div><Link to={`/contact?intent=quote&product=${encodeURIComponent(title)}`} aria-label={`Enquire about ${title}`} className="service-arrow"><ArrowUpRight /></Link></article>)}</div></div></section><CTASection /></>;
}
