import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { statsData } from "@/data/navigationData";
import { useCounter } from "@/hooks/useCounter";

const StatItem = ({ label, value }: { label: string; value: number }) => {
  const { count, ref } = useCounter(value);
  return (
    <div ref={ref} className="text-center">
      <div className="font-serif text-4xl md:text-5xl font-bold text-gradient-gold mb-2">
        {count}+
      </div>
      <p className="text-muted-foreground text-sm uppercase tracking-wider">{label}</p>
    </div>
  );
};

const About = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="about" className="section-padding bg-gradient-dark">
      <div className="container mx-auto">
        <div ref={ref} className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <div className="text-center mb-16">
            <p className="text-primary font-medium tracking-[0.2em] uppercase text-sm mb-3">About Us</p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
              Crafting <span className="text-gradient-gold">Experiences</span>
            </h2>
            <div className="w-16 h-0.5 bg-gradient-gold mx-auto mb-8" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <p className="text-muted-foreground leading-relaxed mb-6">
                NKourage Media is a full-service creative agency passionate about helping brands tell their stories. With years of experience in video production, brand identity, web development, and digital marketing, we bring a unique blend of creativity and strategy to every project.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Our team of talented designers, developers, and storytellers work collaboratively to deliver results that exceed expectations. We believe every brand has a story worth telling, and we're here to help you tell it.
              </p>
              <div className="flex gap-4">
                <div className="w-1 bg-gradient-gold rounded-full" />
                <blockquote className="text-foreground italic font-serif text-lg">
                  "Courage is the foundation of every great story."
                </blockquote>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] rounded-lg overflow-hidden bg-surface-2">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=450&fit=crop"
                  alt="NKourage Media team collaborating"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-2 border-primary rounded-lg" />
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 border-t border-b border-border">
            {statsData.map((stat) => (
              <StatItem key={stat.label} {...stat} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
