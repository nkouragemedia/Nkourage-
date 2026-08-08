import { useState, useCallback } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Preloader from "@/components/ui/Preloader";
import BackToTop from "@/components/ui/BackToTop";
import Hero from "@/components/sections/Hero";
import BrandCore from "@/components/sections/BrandCore";
import About from "@/components/sections/About";
import Philosophy from "@/components/sections/Philosophy";
import MissionVision from "@/components/sections/MissionVision";
import Services from "@/components/sections/Services";
import Experience from "@/components/sections/Experience";
import Credentials from "@/components/sections/Credentials";
import Work from "@/components/sections/Work";
import WhyNkourage from "@/components/sections/WhyNkourage";
import Testimonials from "@/components/sections/Testimonials";
import Contact from "@/components/sections/Contact";

const Index = () => {
  const [isLoading, setIsLoading] = useState(true);

  const handlePreloaderComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  return (
    <>
      {isLoading && <Preloader onComplete={handlePreloaderComplete} />}
      <div className={isLoading ? "opacity-0" : "opacity-100 transition-opacity duration-500"}>
        <Header />
        <main>
          <Hero isActive={!isLoading} />
          <BrandCore />
          <About />
          <Philosophy />
          <MissionVision />
          <Services />
          <Experience />
          <Credentials />
          <Work />
          <WhyNkourage />
          <Testimonials />
          <Contact />
        </main>
        <Footer />
        <BackToTop />
      </div>
    </>
  );
};

export default Index;
