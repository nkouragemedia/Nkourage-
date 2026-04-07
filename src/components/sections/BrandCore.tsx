import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { Rocket, TrendingUp, Award } from "lucide-react";

const brandItems = [
  { icon: Rocket, label: "New Brands", desc: "Finding their first voice" },
  { icon: TrendingUp, label: "Growing Brands", desc: "Seeking clarity and momentum" },
  { icon: Award, label: "Established Brands", desc: "Looking for relevance and impact" },
];

const BrandCore = () => {
  const { ref, isVisible } = useScrollAnimation();
  const { scrollToSection } = useSmoothScroll();

  return (
    <section id="brand-core" className="section-padding bg-surface-1">
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="max-w-3xl mx-auto text-center">
            <span className="section-label">What NKOURAGE Really Means</span>
            <p className="text-foreground text-lg md:text-xl leading-relaxed mb-12">
              NKOURAGE is not about where a brand comes from.
              <br />
              It's about where a brand <span className="text-gradient-gold font-semibold">can go.</span>
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
              {brandItems.map((item, i) => {
                const Icon = item.icon;
                return (
                  <div
                    key={i}
                    className="card-base card-hover text-center"
                    style={{ transitionDelay: `${i * 100}ms` }}
                  >
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <Icon className="text-primary" size={22} />
                    </div>
                    <h3 className="font-semibold text-foreground mb-1">{item.label}</h3>
                    <p className="text-muted-foreground text-sm">{item.desc}</p>
                  </div>
                );
              })}
            </div>

            <p className="text-muted-foreground text-base mb-8">
              Encouragement, for us, means <span className="text-foreground font-medium">confidence backed by craft.</span>
            </p>

            <div className="card-base border-primary/20 bg-primary/5 max-w-xl mx-auto">
              <span className="text-primary text-xs font-bold tracking-[0.2em] uppercase block mb-2">POSITIONING STATEMENT</span>
              <p className="text-foreground text-sm leading-relaxed">
                NKOURAGE MEDIA is a storytelling-led digital marketing agency that helps brands create impact, authority and long-term relevance.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandCore;
