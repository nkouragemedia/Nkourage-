import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { servicesData } from "@/data/servicesData";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";

const ServiceCard = ({ service, index }: { service: typeof servicesData[0]; index: number }) => {
  const { ref, isVisible } = useScrollAnimation(0.1);
  const { scrollToSection } = useSmoothScroll();
  const Icon = service.icon;

  return (
    <div
      ref={ref}
      className={`card-base card-hover group transition-all duration-500 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/15 transition-colors">
        <Icon className="text-primary" size={26} />
      </div>
      <h3 className="font-bold text-foreground text-lg mb-2">{service.title}</h3>
      <p className="text-muted-foreground text-sm leading-relaxed mb-5">{service.description}</p>
      <button
        onClick={() => scrollToSection("contact")}
        className="text-primary text-sm font-medium hover:underline underline-offset-4 transition-all"
      >
        {service.cta}
      </button>
    </div>
  );
};

const Services = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="services" className="section-padding bg-surface-1">
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className={`text-center mb-14 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="section-label">What We Offer</span>
          <h2 className="section-title mb-3">
            End-to-End Digital &<br />
            <span className="text-gradient-gold">Creative Solutions</span>
          </h2>
          <p className="text-muted-foreground text-sm max-w-md mx-auto">
            360° digital marketing services, powered by broadcast expertise.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesData.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground italic text-sm">
            If it needs to be seen, <span className="text-foreground font-medium">we know how to show it.</span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Services;
