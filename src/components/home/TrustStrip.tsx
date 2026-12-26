import { trustItems } from "../../data/content";
export function TrustStrip() {
  return <section className="trust-strip" id="trust"><div className="trust-grid">
    {trustItems.map(({ title, text, icon: Icon }) => <div className="trust-item" key={title}><span className="trust-icon"><Icon size={20} strokeWidth={1.7} /></span><div><h3>{title}</h3><p>{text}</p></div></div>)}
  </div></section>;
}
