import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Tv, Briefcase, Lightbulb, Rocket, TrendingUp, Users } from "lucide-react";

const whyItems = [
  { icon: Tv, title: "Broadcast-level storytelling", description: "Prime-time quality for your brand" },
  { icon: Briefcase, title: "Real industry experience", description: "7+ years in top networks" },
  { icon: Lightbulb, title: "Creative + strategic thinking", description: "Ideas that work, strategies that scale" },
  { icon: Rocket, title: "Startup hunger with veteran wisdom", description: "Best of both worlds" },
  { icon: TrendingUp, title: "Results-driven mindset", description: "Measurable growth, real impact" },
  { icon: Users, title: "Dedicated Creative Team", description: "Passionate storytellers and strategists committed to your success" },
];

const WhyNkourage = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="py-20 md:py-32 bg-[#050505]">
      <div className="container mx-auto px-5 md:px-10">
        <div ref={ref} className={`max-w-[1200px] mx-auto transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
          <div className="text-center mb-16 md:mb-24">
            <span className="text-[0.75rem] md:text-[0.85rem] uppercase tracking-[4px] font-bold text-[#C5A028] mb-6 inline-block relative">
              Why NKOURAGE Media
              <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-12 h-1 bg-[#C5A028]"></span>
            </span>
            <h2 className="text-[clamp(2rem,6vw,3.5rem)] font-extrabold mb-6 leading-[1.1] text-white tracking-tight">
              Because Your Brand Deserves <span className="text-[#C5A028]">Encouragement</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-16">
            {whyItems.map((item, i) => {
              const Icon = item.icon;
              return (
                <div
                  key={i}
                  className="group bg-[#111] p-10 rounded-[32px] border border-white/5 transition-all duration-500 hover:border-[#C5A028]/30 hover:bg-[#111]/80"
                  style={{ transitionDelay: `${i * 100}ms` }}
                >
                  <div className="w-14 h-14 bg-[#C5A028]/10 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-[#C5A028] group-hover:text-[#1A1A1A] transition-all duration-300">
                    <Icon size={28} />
                  </div>
                  <h3 className="text-[1.25rem] font-bold mb-3 text-white">{item.title}</h3>
                  <p className="text-[0.95rem] text-[#E8E2D8]/70 leading-relaxed">{item.description}</p>
                </div>
              );
            })}
          </div>

          <p className="text-center text-[#C5A028] italic text-[1.2rem] md:text-[1.5rem] mt-12 font-medium">
            "We don't just help brands grow. We help them grow with purpose."
          </p>
        </div>
      </div>
    </section>
  );
};

export default WhyNkourage;
