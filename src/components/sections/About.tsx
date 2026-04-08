import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useCounter } from "@/hooks/useCounter";

const StatItem = ({ label, value, suffix }: { label: string; value: number; suffix: string }) => {
  const { count, ref } = useCounter(value);
  return (
    <div ref={ref} className="text-center p-4 bg-[#2A2A2A]/50 rounded-[12px] transition-transform duration-300 hover:-translate-y-[3px]">
      <div className="text-[2rem] font-extrabold text-[#C5A028] mb-1">
        {count}{suffix}
      </div>
      <p className="text-[0.7rem] uppercase tracking-[1px] text-[#E8E2D8]/80">{label}</p>
    </div>
  );
};

const About = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="about" className="py-20 md:py-32 bg-[#0A0A0A]">
      <div className="container mx-auto px-5 md:px-10">
        <div ref={ref} className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            {/* Text Content */}
            <div className="order-2 lg:order-1">
              <span className="text-[0.75rem] md:text-[0.85rem] uppercase tracking-[4px] font-bold text-[#C5A028] mb-6 inline-block relative">
                Who We Are
                <span className="absolute -bottom-2 left-0 w-12 h-1 bg-[#C5A028]"></span>
              </span>
              <h2 className="text-[clamp(2rem,6vw,3.5rem)] font-extrabold mb-8 leading-[1.1] text-white tracking-tight">
                Where Broadcast Legacy<br />
                Meets <span className="text-[#C5A028]">Digital Brilliance</span>
              </h2>

              <div className="text-[1rem] md:text-[1.1rem] text-[#E8E2D8]/90 leading-relaxed space-y-6 mb-10">
                <p className="text-[1.2rem] md:text-[1.3rem] text-[#C5A028] font-semibold italic">
                  NKOURAGE MEDIA may be young as an agency, but our roots run deep.
                </p>
                <p>
                  With over 7 years of hands-on experience across India's leading television networks, OTT platforms, and global channels, we understand one critical truth: <span className="text-white font-bold">attention is earned, not demanded.</span>
                </p>
                <p>
                  From prime-time reality shows and documentaries to ad films, government projects, fashion, travel, and entertainment — we've worked on content that people choose to watch.
                </p>
                <p>
                  Today, we apply that same thinking to digital — helping brands grow, connect, and lead with clarity.
                </p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-10 border-t border-white/10">
                <StatItem label="Years Experience" value={7} suffix="+" />
                <StatItem label="Projects Delivered" value={500} suffix="+" />
                <StatItem label="Network Partners" value={22} suffix="+" />
              </div>
            </div>

            {/* Image Container with Decorative Elements */}
            <div className="order-1 lg:order-2 relative">
              <div className="relative z-10 rounded-[24px] overflow-hidden shadow-[0_30px_60px_rgba(0,0,0,0.5)] transform hover:scale-[1.02] transition-transform duration-500">
                <img
                  src="/assets/about-team.png"
                  alt="Creative Team Collaboration"
                  className="w-full h-auto object-cover min-h-[400px]"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/40 to-transparent"></div>
              </div>
              
              {/* Decorative background elements */}
              <div className="absolute -top-6 -right-6 w-32 h-32 border-2 border-[#C5A028]/20 rounded-[24px] -z-0 hidden md:block"></div>
              <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-[#C5A028]/5 rounded-[24px] -z-0 hidden md:block"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
