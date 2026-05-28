import { Navbar } from "@/components/layout/navbar";
import { HeroSlider } from "@/components/sections/hero-slider";
import { PerformanceSection } from "@/components/sections/performance-section";
import { AboutSection } from "@/components/sections/about-section";
import { ContactSection } from "@/components/sections/contact-section";
import { FooterSection } from "@/components/sections/footer-section";
import { PageLoader } from "@/components/layout/page-loader";

export default function Home() {
  return (
    <>
      <PageLoader />
      <main
      className="bg-black selection:bg-accent selection:text-black h-dvh overflow-y-scroll snap-y snap-mandatory"
      style={{ scrollBehavior: "smooth" }}
    >
      <Navbar />

      {/* Hero */}
      <div id="home" className="snap-start relative min-h-dvh overflow-hidden">
        <HeroSlider />
      </div>

      {/* Performance Section */}
      <div className="snap-start">
        <PerformanceSection />
      </div>

      {/* About Section */}
      <div className="snap-start">
        <AboutSection />
      </div>

      {/* Contact Section */}
      <div className="snap-start">
        <ContactSection />
      </div>

      {/* Footer */}
      <div className="snap-start">
        <FooterSection />
      </div>
    </main>
    </>
  );
}
