import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { workData } from "@/data/workData";

const WorkItem = ({ item, index }: { item: typeof workData[0]; index: number }) => {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <div
      ref={ref}
      className={`group relative overflow-hidden rounded-lg aspect-[3/2] cursor-pointer transition-all duration-500 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <img
        src={item.image}
        alt={item.title}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-background/70 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
        <div className="text-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
          <p className="text-primary text-sm font-medium uppercase tracking-wider mb-2">{item.category}</p>
          <h3 className="font-serif text-xl font-semibold text-foreground">{item.title}</h3>
        </div>
      </div>
    </div>
  );
};

const Work = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="work" className="section-padding bg-gradient-dark">
      <div className="container mx-auto">
        <div ref={ref} className={`text-center mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <p className="text-primary font-medium tracking-[0.2em] uppercase text-sm mb-3">Portfolio</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
            Our <span className="text-gradient-gold">Work</span>
          </h2>
          <div className="w-16 h-0.5 bg-gradient-gold mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {workData.map((item, index) => (
            <WorkItem key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;
