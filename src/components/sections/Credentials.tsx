import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { credentialsData } from "@/data/navigationData";

const Credentials = () => {
  const { ref, isVisible } = useScrollAnimation();
  const categories = Object.values(credentialsData);

  return (
    <section id="experience" className="py-20 md:py-32 bg-[#050505]">
      <div className="container mx-auto px-5 md:px-10">
        <div ref={ref} className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
          <div className="text-center mb-16 md:mb-24">
            <span className="text-[0.75rem] md:text-[0.85rem] uppercase tracking-[4px] font-bold text-[#C5A028] mb-6 inline-block relative">
              Trusted by Iconic Shows & Channels
              <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-12 h-1 bg-[#C5A028]"></span>
            </span>
            <h2 className="text-[clamp(2rem,6vw,3.5rem)] font-extrabold mb-6 leading-[1.1] text-white tracking-tight">
              Experience That <span className="text-[#C5A028]">Money Can't Buy</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
            {categories.map((cat, idx) => (
              <div 
                key={cat.title}
                className="group bg-[#111] p-10 rounded-[32px] border border-white/5 transition-all duration-500 hover:border-[#C5A028]/30 hover:bg-[#111]/80 shadow-xl"
                style={{ transitionDelay: `${idx * 150}ms` }}
              >
                <h3 className="text-[1.25rem] text-[#C5A028] font-extrabold mb-8 tracking-tight flex items-center gap-3">
                  <span className="w-8 h-8 bg-[#C5A028]/10 rounded-lg flex items-center justify-center text-[#C5A028] text-[1rem]">
                    {idx + 1}
                  </span>
                  {cat.title}
                </h3>
                <div className="flex flex-wrap gap-3">
                  {cat.items.map((item) => (
                    <span key={item} className="bg-white/5 border border-white/10 px-5 py-2 rounded-full text-[0.85rem] font-bold text-white/70 hover:bg-[#C5A028] hover:text-[#1A1A1A] hover:border-[#C5A028] transition-all duration-300 cursor-default">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-20">
            <p className="text-[1.2rem] md:text-[1.5rem] italic text-[#C5A028] font-medium">
              "Experience that money can't buy. Stories that algorithms can't ignore."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Credentials;
