import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { solutionGroups } from "../data/content";
import { SectionHeading } from "../components/ui/SectionHeading";
import { CTASection } from "../components/home/CTASection";

export function Solutions() {
  return <><section className="page-hero"><div className="container"><p className="eyebrow">SOLUTIONS FOR EVERY STAGE</p><h1>Procurement shaped<br /><em>around your business.</em></h1><p>From the first team devices to structured corporate rollouts, start with a clear understanding of your requirements.</p></div></section><section className="section"><div className="container"><SectionHeading eyebrow="WHO WE SUPPORT" title="A considered approach for every team" /><div className="solutions-grid">{solutionGroups.map(({ title, label, description, items, icon: Icon }, i) => <article className={`solution-card solution-card-${i + 1}`} key={title}><div className="solution-card-top"><span>{label}</span><Icon size={25} /></div><h3>{title}</h3><p>{description}</p><ul>{items.map(x => <li key={x}>{x}</li>)}</ul><Link className="solution-link" to="/contact?intent=quote">Discuss your requirements <ArrowUpRight size={16} /></Link></article>)}</div></div></section><CTASection /></>;
}
