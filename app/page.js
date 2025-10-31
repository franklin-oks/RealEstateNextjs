import Hero from "@/components/hero/Hero";
import About from "@/components/about/About";
import LandsPage from "@/components/landsPage/LandsPage";
import InvestmentTipsSection from "@/components/tips/Tips";
import TestimonialsCarousel from "@/components/testimonials/Testimonials";

export default function Home() {
  return (
    <div>
      <Hero />
      <About />
      <LandsPage />
      <InvestmentTipsSection />
      <TestimonialsCarousel />
    </div>
  );
}
