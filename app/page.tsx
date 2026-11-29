import Hero from "../components/Hero";
import Highlights from "../components/Highlights";
import ServicesSection from "../components/ServicesSection";
import SiteHeader from "../components/SiteHeader";
import WhyUsSection from "../components/WhyUsSection";
import TaxBanner from "../components/TaxBanner";
import TestimonialsSection from "../components/TestimonialsSection";
import DedicatedTeamSection from "../components/DedicatedTeamSection";
import OutsourceFeaturesSection from "../components/OutsourceFeaturesSection";
import IndustriesSection from "../components/IndustriesSection";
import ProcessSection from "../components/ProcessSection";
import HomeAboutSection from "../components/HomeAboutSection";
import HomeBlogSection from "../components/HomeBlogSection";
import BusinessServicesSection from "../components/BusinessServicesSection";
import HomeFAQSection from "../components/HomeFAQSection";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <div className="bg-cream">
          <Highlights />
          <ServicesSection />
        </div>
        <WhyUsSection />
        <TaxBanner />
        <TestimonialsSection />
        <DedicatedTeamSection />
        <OutsourceFeaturesSection />
        <IndustriesSection />
        <HomeAboutSection />
        <HomeBlogSection />
        <BusinessServicesSection />
        <ProcessSection />
        <HomeFAQSection />
      </main>
      <Footer />
    </>
  );
}
