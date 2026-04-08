import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { servicesData } from "@/data/servicesData";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";

const ServiceCard = ({ service, index }: { service: any; index: number }) => {
  const { ref, isVisible } = useScrollAnimation(0.1);
  const { scrollToSection } = useSmoothScroll();
  const Icon = service.icon;

  return (
    <div
      ref={ref}
      className={`group bg-[#111] rounded-[24px] overflow-hidden transition-all duration-500 border border-white/5 hover:border-[#C5A028]/30 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="relative h-[240px] overflow-hidden">
        <img 
          src={service.image} 
          alt={service.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-transparent to-transparent"></div>
        <div className="absolute bottom-4 right-4 bg-[#C5A028] p-3 rounded-xl text-[#1A1A1A] shadow-lg transform transition-transform group-hover:scale-110">
          <Icon size={24} />
        </div>
      </div>
      <div className="p-8">
        <h3 className="text-[1.25rem] font-bold mb-3 text-white group-hover:text-[#C5A028] transition-colors">{service.title}</h3>
        <p className="text-[0.95rem] text-[#E8E2D8]/70 mb-6 leading-relaxed">{service.description}</p>
        <button
          onClick={() => scrollToSection("contact")}
          className="inline-flex items-center gap-2 text-[#C5A028] text-[0.9rem] font-bold tracking-wider uppercase transition-all hover:gap-3"
        >
          {service.cta}
        </button>
      </div>
    </div>
  );
};

const Services = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="services" className="py-20 md:py-32 bg-[#0A0A0A]">
      <div className="container mx-auto px-5 md:px-10">
        <div ref={ref} className={`text-center mb-16 md:mb-24 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
          <span className="text-[0.75rem] md:text-[0.85rem] uppercase tracking-[4px] font-bold text-[#C5A028] mb-6 inline-block relative">
            What We Offer
            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-12 h-1 bg-[#C5A028]"></span>
          </span>
          <h2 className="text-[clamp(2rem,6vw,3.5rem)] font-extrabold mb-6 leading-[1.1] text-white tracking-tight">
            End-to-End Digital &<br />
            <span className="text-[#C5A028]">Creative Solutions</span>
          </h2>
          <p className="text-[#E8E2D8]/70 text-[1rem] md:text-[1.1rem] max-w-2xl mx-auto leading-relaxed">
            360° digital marketing services, powered by broadcast expertise. We don't just create content; we build influence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {servicesData.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>

        <div className="mt-20 text-center">
          <div className="inline-block p-1 rounded-full bg-gradient-to-r from-transparent via-[#C5A028]/20 to-transparent w-full max-w-2xl mb-6"></div>
          <p className="text-[#C5A028] italic text-[1.1rem] md:text-[1.25rem] font-medium">
            "If it needs to be seen, we know how to show it."
          </p>
        </div>
      </div>
    </section>
  );
};

export default Services;
