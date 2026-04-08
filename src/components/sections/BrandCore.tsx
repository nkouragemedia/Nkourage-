import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Mic, TrendingUp, Star } from "lucide-react";

const brandItems = [
  { icon: Mic, label: "New Brands", desc: "Finding their first voice" },
  { icon: TrendingUp, label: "Growing Brands", desc: "Seeking clarity and momentum" },
  { icon: Star, label: "Established Brands", desc: "Looking for relevance and impact" },
];

const BrandCore = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="brand-core" className="py-24 md:py-32 bg-[#0A0A0A] text-center">
      <div className="container mx-auto px-5 md:px-10">
        <div ref={ref} className={`max-w-[1000px] mx-auto transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
          <span className="text-[0.75rem] md:text-[0.85rem] uppercase tracking-[4px] font-bold text-[#C5A028] mb-8 inline-block relative">
            What NKOURAGE Really Means
            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-12 h-1 bg-[#C5A028]"></span>
          </span>
          
          <h2 className="text-[clamp(1.8rem,5vw,3.5rem)] font-extrabold mb-12 leading-[1.1] text-white tracking-tight">
            NKOURAGE is not about where a brand comes from. It's about <span className="text-[#C5A028]">where a brand can go.</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 mb-16">
            {brandItems.map((item, i) => {
              const Icon = item.icon;
              return (
                <div
                  key={i}
                  className="group bg-[#111] p-10 rounded-[32px] transition-all duration-500 border border-white/5 hover:border-[#C5A028]/30 hover:bg-[#111]/80 hover:shadow-[0_20px_40px_rgba(0,0,0,0.3)]"
                >
                  <div className="w-16 h-16 bg-[#C5A028]/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-[#C5A028] group-hover:text-[#1A1A1A] transition-all duration-300">
                    <Icon size={32} />
                  </div>
                  <h3 className="text-[1.25rem] font-bold mb-3 text-white">{item.label}</h3>
                  <p className="text-[0.95rem] text-[#E8E2D8]/70 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>

          <p className="text-[1.2rem] md:text-[1.5rem] italic text-[#C5A028] font-medium mb-12">
            "Encouragement, for us, means confidence backed by craft."
          </p>

          <div className="max-w-2xl mx-auto p-8 md:p-10 bg-[#111] rounded-[32px] border-l-4 border-[#C5A028] text-left shadow-2xl relative overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-[#C5A028]/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
            <p className="text-[1rem] md:text-[1.1rem] font-medium text-white leading-relaxed">
              NKOURAGE MEDIA is a storytelling-led digital marketing agency that helps brands create impact, authority and long-term relevance.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandCore;
