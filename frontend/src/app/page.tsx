import { AudienceSection } from "@/components/landing/AudienceSection";
import { ContactSection } from "@/components/landing/ContactSection";
import { DashboardPreviewSection } from "@/components/landing/DashboardPreviewSection";
import { DeveloperSection } from "@/components/landing/DeveloperSection";
import { FeaturesSection } from "@/components/landing/FeaturesSection";
import { Footer } from "@/components/landing/Footer";
import { Hero } from "@/components/landing/Hero";
import { HowItWorksSection } from "@/components/landing/HowItWorksSection";
import { ProblemsSection } from "@/components/landing/ProblemsSection";
import { WhyChooseSection } from "@/components/landing/WhyChooseSection";
import { Navbar } from "@/components/navbar/navbar";

export default function HomePage() {
  return (
    <>
      <noscript>
        <style>{`.mc-reveal{opacity:1;transform:none}`}</style>
      </noscript>
      <Navbar />
      <main>
        <Hero />
        <ProblemsSection />
        <FeaturesSection />
        <DashboardPreviewSection />
        <HowItWorksSection />
        <AudienceSection />
        <DeveloperSection />
        <WhyChooseSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
