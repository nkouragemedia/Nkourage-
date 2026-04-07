import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Target, Eye, CheckCircle, Sparkles, ArrowUpRight, Star } from "lucide-react";

const MissionVision = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className={`grid grid-cols-1 md:grid-cols-2 gap-8 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          {/* Mission */}
          <div className="card-base card-hover">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
              <Target className="text-primary" size={22} />
            </div>
            <span className="text-primary text-xs font-bold tracking-[0.2em] uppercase block mb-2">Our Mission</span>
            <h3 className="text-xl font-bold text-foreground mb-1">To Encourage Brands to Rise</h3>
            <div className="gold-line my-4" />
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              Our mission is to empower brands with clarity, creativity, and confidence. Through meaningful content and smart digital strategies, we turn attention into action — and action into growth.
            </p>
            <div className="space-y-3">
              {["Elevate brand presence", "Build emotional connections", "Drive measurable results"].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle className="text-primary shrink-0" size={16} />
                  <span className="text-foreground text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Vision */}
          <div className="card-base card-hover">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
              <Eye className="text-primary" size={22} />
            </div>
            <span className="text-primary text-xs font-bold tracking-[0.2em] uppercase block mb-2">Our Vision</span>
            <h3 className="text-xl font-bold text-foreground mb-1">To Become a Media Powerhouse for the Digital Age</h3>
            <div className="gold-line my-4" />
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              We envision NKOURAGE MEDIA as a trusted creative and marketing partner for brands that want more than visibility. From startups to established businesses, we aim to build stories that carry authority, relevance, and longevity — across platforms, formats, and audiences.
            </p>
            <p className="text-primary italic text-sm font-medium flex items-center gap-2">
              <Sparkles size={16} />
              "Stories that inspire action."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionVision;
