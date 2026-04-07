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
      className={`group bg-card border border-border rounded-lg p-8 hover:border-primary/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/5 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
        <Icon className="text-primary" size={28} />
      </div>
      <h3 className="font-serif text-xl font-semibold text-foreground mb-3">{service.title}</h3>
      <p className="text-muted-foreground text-sm leading-relaxed mb-6">{service.description}</p>
      <button
        onClick={() => scrollToSection("contact")}
        className="text-primary text-sm font-medium hover:underline underline-offset-4 transition-all"
      >
        {service.cta} →
      </button>
    </div>
  );
};

const Services = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="services" className="section-padding">
      <div className="container mx-auto">
        <div ref={ref} className={`text-center mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <p className="text-primary font-medium tracking-[0.2em] uppercase text-sm mb-3">What We Do</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
            Our <span className="text-gradient-gold">Services</span>
          </h2>
          <div className="w-16 h-0.5 bg-gradient-gold mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
