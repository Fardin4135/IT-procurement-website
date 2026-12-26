import { processSteps } from "../../data/content";
import { SectionHeading } from "../ui/SectionHeading";

export function Process() {
  return <section className="section section-process"><div className="container">
    <SectionHeading eyebrow="OUR PROCESS / 04" title="A clear path from requirement to delivery" description="A straightforward procurement journey, with communication at every stage." />
    <div className="process-grid">{processSteps.map(step => <article className="process-step" key={step.number}><span>{step.number}</span><div className="process-line" /><h3>{step.title}</h3><p>{step.text}</p></article>)}</div>
  </div></section>;
}
