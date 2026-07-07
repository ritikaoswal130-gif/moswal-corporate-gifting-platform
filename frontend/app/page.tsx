import Hero from "@/components/home/Hero";
import ClientLogos from "@/components/home/ClientLogos";
import FeaturedCategories from "@/components/home/FeaturedCategories";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import CustomizationServices from "@/components/home/CustomizationServices";
import Testimonials from "@/components/home/Testimonials";
import FinalCTA from "@/components/home/FinalCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <ClientLogos />
      <FeaturedCategories />
      <WhyChooseUs />
      <CustomizationServices />
      <Testimonials />
      <FinalCTA />
    </>
  );
}