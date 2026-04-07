import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { testimonialsData } from "@/data/testimonialsData";
import { Star, Quote } from "lucide-react";

const TestimonialCard = ({ testimonial, index }: { testimonial: typeof testimonialsData[0]; index: number }) => {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <div
      ref={ref}
      className={`card-base card-hover transition-all duration-500 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${index * 120}ms` }}
    >
      <Quote className="text-primary/25 mb-4" size={28} />
      <p className="text-muted-foreground leading-relaxed mb-6 text-sm italic">"{testimonial.text}"</p>
      <div className="flex gap-0.5 mb-4">
        {[...Array(5)].map((_, i) => (
          <Star key={i} size={13} className="fill-primary text-primary" />
        ))}
      </div>
      <div className="flex items-center gap-3 pt-4 border-t border-border">
        <img
          src={testimonial.avatar}
          alt={testimonial.name}
          className="w-10 h-10 rounded-full object-cover"
          loading="lazy"
        />
        <div>
          <h4 className="font-semibold text-foreground text-sm">{testimonial.name}</h4>
          <p className="text-muted-foreground text-xs">{testimonial.role}</p>
        </div>
      </div>
    </div>
  );
};

const Testimonials = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="testimonials" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className={`text-center mb-14 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="section-label">Client Love</span>
          <h2 className="section-title">
            What Our <span className="text-gradient-gold">Clients Say</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonialsData.map((testimonial, index) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
