import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import AppDownload from "../components/AppDownload";
import WhyChooseUs from "../components/WhyChooseUs";
import MoreSection from "../components/MoreSection";
import TestimonialsMap from "../components/TestimonialsMap";
import CityPickup from "../components/CityPickup";
import BrandStory from "../components/BrandStory";
import FaqSection from "../components/FaqSection";
import Footer from "../components/Footer";
export default function Home() {
  return (
    <div className="w-full bg-slate-50 text-slate-900">
      <Navbar />
      {/* HERO */}
      <Hero />
      {/* APP DOWNLOAD */}
      <AppDownload />
      {/* WHY CHOOSE US */}
      <WhyChooseUs />
      <MoreSection />
      <TestimonialsMap />
      <CityPickup />
      <BrandStory />
      <FaqSection />
      <Footer />
    </div>
  );
}
