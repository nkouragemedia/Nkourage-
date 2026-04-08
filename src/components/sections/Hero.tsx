import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { useState, useEffect } from "react";

const Hero = () => {
  const { scrollToSection } = useSmoothScroll();
  const [activeWord, setActiveWord] = useState(0);
  const words = ["Seen.", "Heard.", "Remembered."];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveWord((prev) => (prev + 1) % words.length);
    }, 3000); // 3 seconds per word
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="flex flex-col min-h-screen bg-[#0A0A0A]">
      {/* Video Container - Responsive Height & Brightness */}
      <div className="w-full relative bg-black overflow-hidden flex items-center justify-center">
        {/* Responsive aspect ratio for video container */}
        <div className="w-full aspect-video md:aspect-auto md:h-screen">
          <video 
            className="w-full h-full object-cover md:object-contain"
            autoPlay 
            muted 
            loop 
            playsInline
            poster="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 9'%3E%3Crect width='100%25' height='100%25' fill='%23000000'/%3E%3C/svg%3E"
          >
            <source src="/assets/hero-video.mp4" type="video/mp4" />
          </video>
        </div>
        
        {/* Subtle gradient overlay at the bottom of the video to blend with the content section */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#0A0A0A] to-transparent pointer-events-none"></div>
      </div>

      {/* Content Section - Fully Responsive & Centered */}
      <div className="container mx-auto px-5 md:px-10 lg:px-20 py-12 md:py-24 text-center">
        <div className="max-w-[1000px] mx-auto animate-in fade-in slide-in-from-bottom-6 duration-1000">
          <h1 className="text-[clamp(2.2rem,7vw,5rem)] font-extrabold leading-[1.1] mb-6 text-white tracking-tight">
            Encouraging Brands to Be
            <span className="h-[1.2em] relative flex justify-center items-center mt-2">
              {words.map((word, index) => (
                <span 
                  key={word}
                  className={`absolute text-[#C5A028] transition-all duration-1000 ${
                    activeWord === index 
                      ? "opacity-100 translate-y-0 scale-100" 
                      : "opacity-0 translate-y-4 scale-95 pointer-events-none"
                  }`}
                >
                  {word}
                </span>
              ))}
            </span>
          </h1>
          
          <p className="text-[1rem] md:text-[1.2rem] max-w-[800px] mx-auto mb-8 text-[#E8E2D8] leading-relaxed">
            We don’t just market brands. We build stories that move people and strategies that scale them.
          </p>

          <div className="mb-12 space-y-6">
            <p className="text-[#E8E2D8]/80 text-[0.9rem] md:text-[1.05rem] max-w-[900px] mx-auto leading-relaxed">
              NKOURAGE MEDIA is a next-generation digital marketing agency built at the intersection of storytelling, strategy and scale.
            </p>
            <p className="text-[#E8E2D8]/80 text-[0.9rem] md:text-[1.05rem] max-w-[850px] mx-auto leading-relaxed">
              Backed by years of broadcast and media experience, we bring the discipline of prime-time storytelling into the fast-moving digital world — helping brands cut through noise and create real impact.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-5 justify-center items-center py-6">
            <button
              onClick={() => scrollToSection("contact")}
              className="w-full sm:w-auto px-10 py-4 text-[0.9rem] font-bold uppercase tracking-[2px] bg-[#C5A028] text-[#1A1A1A] rounded-[8px] transition-all duration-300 hover:bg-[#D4B45C] hover:scale-105 hover:shadow-[0_12px_24px_rgba(197,160,40,0.4)] active:scale-95"
            >
              Start Your Story
            </button>
            <button
              onClick={() => scrollToSection("services")}
              className="w-full sm:w-auto px-10 py-4 text-[0.9rem] font-bold uppercase tracking-[2px] bg-transparent border-2 border-[#C5A028] text-[#C5A028] rounded-[8px] transition-all duration-300 hover:bg-[#C5A028] hover:text-[#1A1A1A] hover:scale-105 active:scale-95"
            >
              Explore Services
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
