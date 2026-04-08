import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Tv, BarChart3, TrendingUp } from "lucide-react";
import BrandLogos from "./BrandLogos";

const points = [
  { icon: Tv, text: "Broadcast-level storytelling" },
  { icon: BarChart3, text: "Digital-first strategy" },
  { icon: TrendingUp, text: "Performance-driven marketing" },
];

const Philosophy = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="py-20 md:py-32 bg-[#050505] text-center relative overflow-hidden">
      {/* Logos Slider Integrated Here */}
      <div className="mb-16">
        <BrandLogos />
      </div>

      <div className="container mx-auto px-5 md:px-10">
        <div ref={ref} className={`max-w-[1000px] mx-auto transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
          <span className="text-[0.75rem] md:text-[0.85rem] uppercase tracking-[4px] font-bold text-[#C5A028] mb-6 inline-block relative">
            Creators. Strategists. Storytellers.
            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-12 h-1 bg-[#C5A028]"></span>
          </span>
          <h2 className="text-[clamp(2rem,6vw,3.5rem)] font-extrabold mb-12 leading-[1.1] text-white tracking-tight">
            Every brand deserves to be <span className="text-[#C5A028]">encouraged</span> to reach its full potential.
          </h2>

          <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-12">
            {points.map((p, i) => {
              const Icon = p.icon;
              return (
                <div key={i} className="flex items-center gap-4 bg-[#111] px-8 py-4 rounded-full border border-white/5 transition-all duration-300 hover:border-[#C5A028]/30 hover:scale-105">
                  <Icon className="text-[#C5A028]" size={24} />
                  <span className="text-white text-[1rem] font-bold tracking-wide">{p.text}</span>
                </div>
              );
            })}
          </div>

          <p className="text-[1.2rem] md:text-[1.5rem] italic text-[#C5A028] font-medium">
            "We don't chase trends. We focus on what lasts."
          </p>
        </div>
      </div>
      
      {/* Decorative background blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#C5A028]/5 rounded-full blur-[120px] -z-0 pointer-events-none"></div>
    </section>
  );
};

export default Philosophy;
