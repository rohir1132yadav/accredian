import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { LeadCaptureSection } from "@/components/LeadCaptureSection";
import { Navbar } from "@/components/Navbar";
import { ProcessSection } from "@/components/ProcessSection";
import { ServicesSection } from "@/components/ServicesSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main id="solutions">
        <HeroSection />
        <ServicesSection />
        <ProcessSection />
        <TestimonialsSection />
        <LeadCaptureSection />
      </main>
      <Footer />
    </div>
  );
}
