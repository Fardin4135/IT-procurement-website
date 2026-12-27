import { Hero } from "../components/home/Hero";
import { TrustStrip } from "../components/home/TrustStrip";
import { BrandEcosystem } from "../components/home/BrandEcosystem";
import { Products } from "../components/home/Products";
import { Solutions } from "../components/home/Solutions";
import { WhyChooseUs } from "../components/home/WhyChooseUs";
import { Process } from "../components/home/Process";
import { CTASection } from "../components/home/CTASection";

export function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <Products />
      <BrandEcosystem />
      <Solutions />
      <WhyChooseUs />
      <Process />
      <CTASection />
    </>
  );
}
