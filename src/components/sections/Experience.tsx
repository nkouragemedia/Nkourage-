import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const Experience = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="experience" className="py-20 md:py-32 bg-[#0A0A0A]">
      <div className="container mx-auto px-5 md:px-10">
        <div ref={ref} className={`grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
          {/* Content */}
          <div className="founder-content order-2 lg:order-1">
            <span className="text-[0.75rem] md:text-[0.85rem] uppercase tracking-[4px] font-bold text-[#C5A028] mb-6 inline-block relative">
              From Prime-Time TV to Digital Growth
              <span className="absolute -bottom-2 left-0 w-12 h-1 bg-[#C5A028]"></span>
            </span>
            <h2 className="text-[clamp(2rem,6vw,3.5rem)] font-extrabold mb-8 leading-[1.1] text-white tracking-tight">
              7+ Years of <span className="text-[#C5A028]">Broadcast Excellence</span>
            </h2>

            <div className="text-[#E8E2D8]/80 text-[1rem] md:text-[1.1rem] leading-relaxed space-y-6 mb-10">
              <p>
                With 7 years of experience across India's top television networks, 
                <span className="block mt-2">OTT platforms, and documentary productions,</span>
                the founder of NKOURAGE MEDIA brings a deep understanding of what captures attention at scale.
              </p>
              <p>
                Having worked on reality shows, web series, documentaries, government projects, and branded content, the transition into digital marketing was natural.
              </p>
              <p className="text-[1.2rem] md:text-[1.5rem] italic text-[#C5A028] py-6 font-medium">
                "Because at its core, great marketing is great storytelling."
              </p>
              <p className="font-bold text-[#C5A028]">
                NKOURAGE MEDIA is built on that belief.
              </p>
            </div>
          </div>

          {/* Image */}
          <div className="founder-image order-1 lg:order-2 relative">
             <div className="relative z-10 rounded-[32px] overflow-hidden shadow-[0_30px_60px_rgba(0,0,0,0.5)] transform hover:scale-[1.02] transition-transform duration-500">
              <img
                src="/assets/seven_Years_of.png"
                alt="Founder"
                className="w-full h-auto min-h-[400px] object-cover block"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/40 to-transparent"></div>
            </div>
            
            {/* Decorative background elements */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 border-2 border-[#C5A028]/20 rounded-[32px] -z-0 hidden md:block"></div>
            <div className="absolute -top-6 -left-6 w-48 h-48 bg-[#C5A028]/5 rounded-[32px] -z-0 hidden md:block"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
