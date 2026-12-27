import { PreloaderGate } from "@/components/PreloaderGate";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { QualityProcess } from "@/components/QualityProcess";
import { About } from "@/components/About";
import { Projects } from "@/components/Projects";
import { VerifiedStats } from "@/components/VerifiedStats";
import { SQAJourney } from "@/components/SQAJourney";
import { Skills } from "@/components/Skills";
import { TestingLab } from "@/components/TestingLab";
import { Certifications } from "@/components/Certifications";
import { Achievements } from "@/components/Achievements";
import { Faq } from "@/components/Faq";
import { FinalCta } from "@/components/FinalCta";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";

export default function Home() {
  return (
    <PreloaderGate>
      <div className="relative min-h-screen overflow-x-clip bg-[#060608] text-[#f5f5f7]">
        <Navbar />
        <main>
          {/* Dark Chapter 1: Hero + Process */}
          <Hero />
          <QualityProcess />

          {/* Light Chapter 1: Manifesto + Projects */}
          <About />
          <Projects />

          {/* Dark Chapter 2: Verified Numbers + Editable SQA Journey */}
          <VerifiedStats />
          <SQAJourney />

          {/* Light Chapter 2: Skills + Nested Dark Testing Lab Island + Certs + Achievements + FAQ */}
          <Skills />
          <TestingLab />
          <Certifications />
          <Achievements />
          <Faq />

          {/* Dark Chapter 3: Final CTA Pixel Grid Dome + Monumental Footer */}
          <FinalCta />
        </main>
        <Footer />
        <BackToTop />
      </div>
    </PreloaderGate>
  );
}
