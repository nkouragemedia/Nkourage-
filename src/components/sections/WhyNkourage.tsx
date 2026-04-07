import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { whyNkourageData } from "@/data/navigationData";
import { CheckCircle } from "lucide-react";

const WhyNkourage = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="section-padding bg-surface-1">
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className={`max-w-3xl mx-auto transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="text-center mb-12">
            <span className="section-label">Why NKOURAGE Media</span>
            <h2 className="section-title">
              Because Your Brand Deserves <span className="text-gradient-gold">Encouragement</span>
            </h2>
          </div>

          <div className="space-y-4 mb-10">
            {whyNkourageData.map((item, i) => (
              <div
                key={i}
                className="card-base card-hover flex items-start gap-4"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle className="text-primary" size={18} />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground text-sm mb-0.5">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="text-center text-muted-foreground text-sm">
            We don't just help brands grow. We help them grow <span className="text-foreground font-medium">with purpose.</span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default WhyNkourage;
