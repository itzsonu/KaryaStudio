import { AboutDeveloper } from "@/components/AboutDeveloper";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { InteractiveStudioSections } from "@/components/InteractiveStudioSections";
import { MarqueeStrip } from "@/components/MarqueeStrip";
import { MobileActionBar } from "@/components/MobileActionBar";
import { Navbar } from "@/components/Navbar";
import { ProcessSection } from "@/components/ProcessSection";
import { ScrollRevealInit } from "@/components/ScrollRevealInit";
import { SelectedWork } from "@/components/SelectedWork";
import { Technologies } from "@/components/Technologies";
import { WhyChooseUs } from "@/components/WhyChooseUs";

export default function HomePage() {
  return (
    <>
      <ScrollRevealInit />
      <Navbar />
      <main id="main-content">
        <Hero />
        <MarqueeStrip />
        <InteractiveStudioSections
          middleContent={
            <>
              <SelectedWork />
              <WhyChooseUs />
              <ProcessSection />
              <Technologies />
              <AboutDeveloper />
              <FinalCTA />
            </>
          }
        />
      </main>
      <Footer />
      <MobileActionBar />
    </>
  );
}
