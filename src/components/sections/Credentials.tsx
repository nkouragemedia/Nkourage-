import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { credentialsData } from "@/data/navigationData";

const CredentialCard = ({ title, items, index }: { title: string; items: string[]; index: number }) => {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <div
      ref={ref}
      className={`card-base card-hover transition-all duration-500 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <h3 className="font-bold text-foreground text-base mb-4">{title}</h3>
      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2 text-muted-foreground text-sm">
            <span className="text-primary mt-1.5 shrink-0">•</span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
};

const Credentials = () => {
  const { ref, isVisible } = useScrollAnimation();
  const categories = Object.values(credentialsData);

  return (
    <section className="section-padding bg-surface-1">
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className={`text-center mb-14 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="section-label">Trusted by Iconic Shows & Channels</span>
          <h2 className="section-title">
            Experience That <span className="text-gradient-gold">Money Can't Buy</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {categories.map((cat, index) => (
            <CredentialCard key={cat.title} title={cat.title} items={cat.items} index={index} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground italic text-sm">
            Experience that money can't buy. <span className="text-foreground font-medium">Stories that algorithms can't ignore.</span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Credentials;
