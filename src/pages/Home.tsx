import Header from "@/sections/Header";
import Hero from "@/sections/Hero";
import Categories from "@/sections/Categories";
import HowItWorks from "@/sections/HowItWorks";
import TrendingListings from "@/sections/TrendingListings";
import Safety from "@/sections/Safety";
import Testimonials from "@/sections/Testimonials";
import CTA from "@/sections/CTA";
import Footer from "@/sections/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="pt-16">
        <div className="overflow-hidden">
          <Hero />
          <Categories />
          <HowItWorks />
          <TrendingListings />
          <Safety />
          <Testimonials />
          <CTA />
        </div>
      </main>
      <Footer />
    </>
  );
}
