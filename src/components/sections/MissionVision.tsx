import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Target, Eye } from "lucide-react";

const MissionVision = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="py-20 md:py-32 bg-[#0A0A0A] relative overflow-hidden">
      <div className="container mx-auto px-5 md:px-10">
        <div ref={ref} className={`grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
          {/* Mission */}
          <div className="group bg-[#111] p-10 md:p-12 rounded-[32px] border border-white/5 transition-all duration-500 hover:border-[#C5A028]/30 hover:shadow-[0_20px_40px_rgba(0,0,0,0.3)] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#C5A028]/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl group-hover:bg-[#C5A028]/10 transition-colors"></div>
            <div className="text-[#C5A028] mb-8 bg-[#C5A028]/10 w-16 h-16 rounded-2xl flex items-center justify-center transform group-hover:scale-110 group-hover:bg-[#C5A028] group-hover:text-[#1A1A1A] transition-all duration-300">
              <Target size={32} />
            </div>
            <h3 className="text-[1.75rem] font-extrabold text-white mb-2 tracking-tight">Our Mission</h3>
            <p className="text-[#C5A028] text-[1rem] font-bold mb-6 tracking-wide uppercase">To Encourage Brands to Rise</p>
            <div className="w-12 h-1 bg-[#C5A028] mb-8 group-hover:w-20 transition-all duration-500"></div>
            <p className="text-[#E8E2D8]/70 text-[1rem] md:text-[1.1rem] leading-relaxed mb-8">
              Our mission is to empower brands with clarity, creativity, and confidence. Through meaningful content and smart digital strategies, we turn attention into action — and action into growth.
            </p>
            <div className="flex flex-wrap gap-3 mt-auto">
              {["Elevate", "Connect", "Drive Results"].map((item) => (
                <span key={item} className="bg-white/5 border border-white/10 px-4 py-1.5 rounded-full text-[0.8rem] font-bold text-white/60 tracking-wider uppercase">
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Vision */}
          <div className="group bg-[#111] p-10 md:p-12 rounded-[32px] border border-white/5 transition-all duration-500 hover:border-[#C5A028]/30 hover:shadow-[0_20px_40px_rgba(0,0,0,0.3)] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#C5A028]/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl group-hover:bg-[#C5A028]/10 transition-colors"></div>
            <div className="text-[#C5A028] mb-8 bg-[#C5A028]/10 w-16 h-16 rounded-2xl flex items-center justify-center transform group-hover:scale-110 group-hover:bg-[#C5A028] group-hover:text-[#1A1A1A] transition-all duration-300">
              <Eye size={32} />
            </div>
            <h3 className="text-[1.75rem] font-extrabold text-white mb-2 tracking-tight">Our Vision</h3>
            <p className="text-[#C5A028] text-[1rem] font-bold mb-6 tracking-wide uppercase">To Become a Media Powerhouse</p>
            <div className="w-12 h-1 bg-[#C5A028] mb-8 group-hover:w-20 transition-all duration-500"></div>
            <p className="text-[#E8E2D8]/70 text-[1rem] md:text-[1.1rem] leading-relaxed mb-8">
              We envision NKOURAGE MEDIA as a trusted creative and marketing partner for brands that want more than visibility. We aim to build stories that carry authority and longevity across all platforms.
            </p>
            <div className="italic text-[#C5A028] mt-4 pt-6 border-t border-white/5 text-[1.1rem] font-medium">
              "Stories that inspire action."
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionVision;
