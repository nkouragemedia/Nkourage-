import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Film, Compass, BarChart3 } from "lucide-react";

const points = [
  { icon: Film, text: "Broadcast-level storytelling" },
  { icon: Compass, text: "Digital-first strategy" },
  { icon: BarChart3, text: "Performance-driven marketing" },
];

const Philosophy = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="section-padding bg-surface-1">
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className={`max-w-3xl mx-auto text-center transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="section-label">Creators. Strategists. Storytellers.</span>
          <h2 className="section-title mb-10">
            Every brand deserves to be encouraged to reach its <span className="text-gradient-gold">full potential.</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
            {points.map((p, i) => {
              const Icon = p.icon;
              return (
                <div key={i} className="flex items-center gap-3 justify-center text-left">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Icon className="text-primary" size={18} />
                  </div>
                  <span className="text-foreground text-sm font-medium">{p.text}</span>
                </div>
              );
            })}
          </div>

          <p className="text-muted-foreground text-base">
            We don't chase trends. We focus on <span className="text-foreground font-medium">what lasts.</span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Philosophy;
