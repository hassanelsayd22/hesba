import FAQ from "@/components/landing/FAQ";
import FeaturesSection from "@/components/landing/FeaturesSection";
import Footer from "@/components/landing/Footer";
import HeroSection from "@/components/landing/HeroSection";
import HowItWorks from "@/components/landing/HowItWorks";
import Integrations from "@/components/landing/Integrations";
import Navbar from "@/components/landing/Navbar";
import Pricing from "@/components/landing/Pricing";
import ProductPreview from "@/components/landing/ProductPreview";
import StartJourney from "@/components/landing/StartJourney";
import Stats from "@/components/landing/Stats";
import WhyUs from "@/components/landing/WhyUs";

export default function Home() {
  return (
    <div className="bg-white">
      <Navbar />
      <HeroSection />
      <Stats />
      <FeaturesSection />
      <HowItWorks />
      <ProductPreview />
      <Integrations />
      <Pricing />
      <FAQ />
      <WhyUs />
      <StartJourney />
      <Footer />
    </div>
  );
}
