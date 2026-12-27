import { Hero } from "../components/home/Hero";
import { TrustStrip } from "../components/home/TrustStrip";
import { DeviceCarousel } from "../components/home/DeviceCarousel";
import { Products } from "../components/home/Products";
import { BrandEcosystem } from "../components/home/BrandEcosystem";
import { Solutions } from "../components/home/Solutions";
import { WhyChooseUs } from "../components/home/WhyChooseUs";
import { Process } from "../components/home/Process";
import { CTASection } from "../components/home/CTASection";

export function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <DeviceCarousel />
      <Products />
      <BrandEcosystem />
      <Solutions />
      <WhyChooseUs />
      <Process />
      <CTASection />
    </>
  );
}
