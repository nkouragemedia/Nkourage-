import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { workData } from "@/data/workData";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";

const WorkItem = ({ item, index }: { item: typeof workData[0]; index: number }) => {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <div
      ref={ref}
      className={`group relative overflow-hidden rounded-xl aspect-[3/2] cursor-pointer transition-all duration-500 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <img
        src={item.image}
        alt={item.title}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-background/75 opacity-0 group-hover:opacity-100 transition-all duration-400 flex flex-col items-center justify-center text-center p-6">
        <span className="text-primary text-xs font-semibold uppercase tracking-wider mb-2">{item.category}</span>
        <h3 className="text-foreground text-lg font-bold mb-3">{item.title}</h3>
        <span className="text-primary text-sm font-medium">{item.cta}</span>
      </div>
    </div>
  );
};

const Work = () => {
  const { ref, isVisible } = useScrollAnimation();
  const { scrollToSection } = useSmoothScroll();

  return (
    <section id="work" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className={`text-center mb-14 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="section-label">Our Portfolio</span>
          <h2 className="section-title">
            Featured <span className="text-gradient-gold">Projects</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {workData.map((item, index) => (
            <WorkItem key={item.id} item={item} index={index} />
          ))}
        </div>

        <div className="text-center">
          <button
            onClick={() => scrollToSection("contact")}
            className="px-8 py-3.5 bg-gradient-gold text-primary-foreground font-semibold rounded-xl hover:opacity-90 transition-all duration-300 hover:scale-[1.03] shadow-lg shadow-primary/20"
          >
            Start Your Project
          </button>
        </div>
      </div>
    </section>
  );
};

export default Work;
