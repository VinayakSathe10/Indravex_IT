import { HeroSection } from "../components/home/HeroSection";
import { IntroSection } from "../components/home/IntroSection";
import { ServicesSection } from "../components/home/ServicesSection";
import { AIHighlightSection } from "../components/home/AIHighlightSection";
import { ContactSection } from "../components/home/ContactSection";

export function HomePage() {
  return (
    <div className="bg-[#050505]">
      <HeroSection />
      <IntroSection />
      <ServicesSection />
      <AIHighlightSection />
      <ContactSection />
    </div>
  );
}
