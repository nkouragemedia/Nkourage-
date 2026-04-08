import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { workData } from "@/data/workData";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";

const Work = () => {
  const { ref, isVisible } = useScrollAnimation();
  const { scrollToSection } = useSmoothScroll();

  return (
    <section id="work" className="py-20 md:py-32 bg-[#0A0A0A]">
      <div className="container mx-auto px-5 md:px-10">
        <div ref={ref} className={`text-center mb-16 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
          <span className="text-[0.75rem] md:text-[0.85rem] uppercase tracking-[4px] font-bold text-[#C5A028] mb-6 inline-block relative">
            Our Portfolio
            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-12 h-1 bg-[#C5A028]"></span>
          </span>
          <h2 className="text-[clamp(2rem,6vw,3.5rem)] font-extrabold leading-[1.1] text-white tracking-tight mb-8">
            Excited to see <span className="text-[#C5A028]">our works?</span>
          </h2>
          <p className="text-[#E8E2D8]/70 text-[1.1rem] md:text-[1.25rem] max-w-2xl mx-auto mb-12 leading-relaxed">
            Most of our featured projects are high-profile TV shows and broadcast productions. 
            Send us a message and we'll be happy to share our full portfolio link with you!
          </p>
          <button
            onClick={() => scrollToSection("contact")}
            className="group relative inline-flex items-center justify-center px-10 py-4 font-bold text-[#1A1A1A] transition-all duration-300 bg-[#C5A028] rounded-[12px] hover:bg-[#D4B45C] hover:scale-105 active:scale-95 overflow-hidden"
          >
            <span className="relative z-10 uppercase tracking-[2px] text-[0.9rem]">Request Portfolio Link</span>
            <div className="absolute inset-0 bg-white/20 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500"></div>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Work;
