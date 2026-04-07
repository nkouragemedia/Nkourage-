import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const Experience = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="experience" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          {/* Content */}
          <div>
            <span className="section-label">From Prime-Time TV to Digital Growth</span>
            <h2 className="section-title mb-6">
              7+ Years of <span className="text-gradient-gold">Broadcast Excellence</span>
            </h2>

            <div className="space-y-4 text-muted-foreground text-sm leading-relaxed">
              <p>
                With 7 years of experience across India's top television networks, OTT platforms, and documentary productions, the founder of NKOURAGE MEDIA brings a deep understanding of what captures attention at scale.
              </p>
              <p>
                Having worked on reality shows, web series, documentaries, government projects, and branded content, the transition into digital marketing was natural.
              </p>
              <p className="text-foreground font-medium">
                Because at its core, great marketing is great storytelling.
              </p>
              <p>
                NKOURAGE MEDIA is built on that belief.
              </p>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-surface-2">
              <img
                src="https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=600&h=750&fit=crop"
                alt="Broadcast production experience"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-3 -right-3 w-24 h-24 border-2 border-primary/25 rounded-xl" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
