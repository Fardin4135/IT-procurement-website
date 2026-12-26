import { valueProps } from "../../data/content";
import { SectionHeading } from "../ui/SectionHeading";

export function WhyChooseUs() {
  return <section className="section section-values"><div className="container values-layout">
    <div className="values-intro"><SectionHeading eyebrow="THE DIFFERENCE / 03" title="Your business deserves better technology procurement." description="A considered, transparent process helps your team make informed technology purchasing decisions." /></div>
    <div className="values-grid">{valueProps.map(({ title, text, icon: Icon }, i) => <article className="value-item" key={title}><span className="value-number">0{i + 1}</span><Icon size={22} strokeWidth={1.6} /><h3>{title}</h3><p>{text}</p></article>)}</div>
  </div></section>;
}
