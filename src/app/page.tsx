import { AboutTestimonialsSection } from "@/components/AboutTestimonialsSection";
import { CaseStudiesSection } from "@/components/CaseStudiesSection";
import { ContactSection } from "@/components/ContactSection";
import { CustomCursor } from "@/components/CustomCursor";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { MouseTracker } from "@/components/MouseTracker";
import { Navbar } from "@/components/Navbar";
import { ServicesToolsSection } from "@/components/ServicesToolsSection";

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col bg-[#050505] text-white">
      {/* Fixed background grid */}
      <div
        className="pointer-events-none fixed inset-0 bg-2d-grid opacity-70"
        aria-hidden="true"
      />

      {/* Green mouse-tracker glow — sits behind content */}
      <MouseTracker />

      <Navbar />

      <main className="relative z-10 flex-1">
        <HeroSection />
        <CaseStudiesSection />
        <ServicesToolsSection />
        <AboutTestimonialsSection />
        <ContactSection />
      </main>

      <Footer />

      {/* Green cursor + red trail, on top of everything */}
      <CustomCursor />
    </div>
  );
}
