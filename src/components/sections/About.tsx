import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useCounter } from "@/hooks/useCounter";
import { statsData } from "@/data/navigationData";

const StatItem = ({ label, value, suffix }: { label: string; value: number; suffix: string }) => {
  const { count, ref } = useCounter(value);
  return (
    <div ref={ref} className="text-center">
      <div className="text-3xl md:text-4xl font-bold text-gradient-gold mb-1">
        {count}{suffix}
      </div>
      <p className="text-muted-foreground text-xs uppercase tracking-wider">{label}</p>
    </div>
  );
};

const About = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="about" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Text Content */}
            <div>
              <span className="section-label">Who We Are</span>
              <h2 className="section-title mb-6">
                Where Broadcast Legacy
                <br />
                Meets <span className="text-gradient-gold">Digital Brilliance</span>
              </h2>

              <div className="space-y-4 text-muted-foreground text-sm leading-relaxed mb-10">
                <p>
                  NKOURAGE MEDIA may be young as an agency, but our roots run deep.
                </p>
                <p>
                  With over 7 years of hands-on experience across India's leading television networks, OTT platforms, and global channels, we understand one critical truth: <span className="text-foreground font-medium">attention is earned, not demanded.</span>
                </p>
                <p>
                  From prime-time reality shows and documentaries to ad films, government projects, fashion, travel, and entertainment — we've worked on content that people choose to watch.
                </p>
                <p>
                  Today, we apply that same thinking to digital — helping brands grow, connect, and lead with clarity.
                </p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 py-8 border-t border-b border-border">
                {statsData.map((stat) => (
                  <StatItem key={stat.label} {...stat} />
                ))}
              </div>
            </div>

            {/* Image */}
            <div className="relative">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-surface-2">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=750&fit=crop"
                  alt="NKOURAGE MEDIA team"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 w-28 h-28 border-2 border-primary/30 rounded-2xl" />
              <div className="absolute -top-4 -right-4 w-20 h-20 border-2 border-primary/20 rounded-xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
