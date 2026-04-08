import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { testimonialsData } from "@/data/testimonialsData";
import { Quote } from "lucide-react";

const TestimonialCard = ({ testimonial, index }: { testimonial: any; index: number }) => {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <div
      ref={ref}
      className={`group bg-[#111] p-10 rounded-[32px] transition-all duration-500 border border-white/5 hover:border-[#C5A028]/30 hover:bg-[#111]/80 hover:shadow-[0_20px_40px_rgba(0,0,0,0.3)] flex flex-col ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      <div className="text-[#C5A028] mb-8 bg-[#C5A028]/10 w-14 h-14 rounded-2xl flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-500">
        <Quote size={28} />
      </div>
      <p className="text-[#E8E2D8]/80 leading-relaxed mb-10 text-[1.05rem] italic flex-grow">
        "{testimonial.text}"
      </p>
      
      <div className="flex items-center gap-5 pt-8 border-t border-white/5">
        <div className="w-14 h-14 rounded-2xl overflow-hidden border-2 border-[#C5A028]/20 group-hover:border-[#C5A028] transition-colors duration-500">
          <img
            src={testimonial.avatar}
            alt={testimonial.name}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
        <div>
          <h4 className="font-extrabold text-white text-[1.1rem] tracking-tight">{testimonial.name}</h4>
          <p className="text-[#C5A028] text-[0.85rem] font-bold uppercase tracking-wider">{testimonial.role}</p>
        </div>
      </div>
    </div>
  );
};

const Testimonials = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="testimonials" className="py-20 md:py-32 bg-[#0A0A0A]">
      <div className="container mx-auto px-5 md:px-10">
        <div ref={ref} className={`text-center mb-16 md:mb-24 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
          <span className="text-[0.75rem] md:text-[0.85rem] uppercase tracking-[4px] font-bold text-[#C5A028] mb-6 inline-block relative">
            Client Love
            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-12 h-1 bg-[#C5A028]"></span>
          </span>
          <h2 className="text-[clamp(2rem,6vw,3.5rem)] font-extrabold leading-[1.1] text-white tracking-tight">
            What Our<br /><span className="text-[#C5A028]">Clients Say</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {testimonialsData.map((testimonial, index) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
