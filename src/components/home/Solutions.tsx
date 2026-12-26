import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { solutionGroups } from "../../data/content";
import { SectionHeading } from "../ui/SectionHeading";

export function Solutions() {
  return <section className="section section-solutions"><div className="container">
    <SectionHeading eyebrow="SOLUTIONS / 02" title="Technology solutions built around your business" description="Different teams have different requirements. Our procurement approach starts with understanding yours." />
    <div className="solutions-grid">{solutionGroups.map(({ title, label, description, items, icon: Icon }, index) => <article className={`solution-card solution-card-${index + 1}`} key={title}>
      <div className="solution-card-top"><span>{label}</span><Icon size={25} strokeWidth={1.5} /></div><h3>{title}</h3><p>{description}</p><ul>{items.map(item => <li key={item}>{item}</li>)}</ul>
      <Link to="/contact?intent=quote" className="solution-link">Discuss your requirements <ArrowUpRight size={16} /></Link>
    </article>)}</div>
  </div></section>;
}
