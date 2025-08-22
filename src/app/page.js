 
import HeroSection from "../components/home/HeroSection";
import WhyHire from "../components/home/WhyHire";
import TechCompetency from "../components/home/TechCompetency";
import HiringProcess from "../components/home/HiringProcess";
import Testimonials from "../components/home/Testimonials";
import HireDevelopersIndia from "@/components/home/HireDevelopers";
import TrustSection from "@/components/home/TrustSection";
import HiringGuide from "@/components/home/HiringGuide";

export default function Home() {
  return (
    <>
      <HeroSection />
      <WhyHire />
      <TechCompetency />
      <HireDevelopersIndia />
      <TrustSection />
      <HiringProcess />
      <HiringGuide />
      <Testimonials />
    </>
  );
}
