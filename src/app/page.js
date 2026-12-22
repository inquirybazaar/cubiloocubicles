import AboutSection from "@/components/home/AboutSection";
import Categories from "@/components/home/Categories";
import Certificates from "@/components/home/Certificates";
import ClientSlider from "@/components/home/ClientSlider";
import CTASection from "@/components/home/CTASection";
import CubicleDetails from "@/components/home/CubicleDetails";
import FAQSection from "@/components/home/FAQSection";
import FormSection from "@/components/home/FormSection";
import Hardware from "@/components/home/Hardware";
import HeroSection from "@/components/home/HeroSection";
import HowWeWork from "@/components/home/HowWeWork";
import IndustriesWeServe from "@/components/home/Industries";
import MobileHeroBanner from "@/components/home/MobileBanner";
import ParallaxCTA from "@/components/home/ParallaxCTA";
import Partners from "@/components/home/Partners";
import ProductShowcase from "@/components/home/ProductShowcase";
import ProductsSection from "@/components/home/ProductsSection";
import Projects from "@/components/home/Projects";
import SupplyNetwork from "@/components/home/SupplyNetwork";
import Testimonials from "@/components/home/Testimonials";
import WhyChooseUs from "@/components/home/WhyChooseUs";

export const metadata = {
  title: "Toilet Cubicle Manufacturers in India | Cubiloo Cubicles",
  description:
    "Cubiloo Cubicles is a toilet cubicle manufacturer in India since 2000. Explore Maxi, Duro, Neo and Kiddiez cubicles for offices. Get a free quote today.",
  alternates: {
    canonical: "https://www.cubiloocubicles.com/",
  },
};

export default function Home() {
  return (
    <div>
      <div className="hidden sm:block">
        <HeroSection />
      </div>

      <MobileHeroBanner />
      <Categories />
      <Partners />
      <AboutSection />
      <HowWeWork />
      <ProductShowcase />
      <ProductsSection />
      <FormSection />
      <Hardware />
      {/* <Certificates /> */}
      <ClientSlider />
      <ParallaxCTA />
      <IndustriesWeServe />
      <CubicleDetails />
      <WhyChooseUs />
      <Projects />
      <CTASection />
      <SupplyNetwork />
      <Testimonials />
      <FAQSection />
    </div>
  );
}
