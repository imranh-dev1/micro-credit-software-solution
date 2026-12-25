import { FeaturesSection } from "@/components/landing/FeaturesSection";
import { Hero } from "@/components/landing/Hero";
import { Navbar } from "@/components/navbar/navbar";

export default function HomePage() {
  return (
    <>
      <nav className="container mx-auto">
        <Navbar />
      </nav>
      <Hero/>
      <FeaturesSection />
    </>
  );
}
