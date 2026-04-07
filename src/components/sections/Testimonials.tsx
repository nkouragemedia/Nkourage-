import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { testimonialsData } from "@/data/testimonialsData";
import { Star, Quote } from "lucide-react";

const TestimonialCard = ({ testimonial, index }: { testimonial: typeof testimonialsData[0]; index: number }) => {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <div
      ref={ref}
      className={`bg-card border border-border rounded-lg p-8 transition-all duration-500 hover:border-primary/30 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      <Quote className="text-primary/30 mb-4" size={32} />
      <p className="text-muted-foreground leading-relaxed mb-6 italic">"{testimonial.text}"</p>
      <div className="flex gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <Star key={i} size={14} className="fill-primary text-primary" />
        ))}
      </div>
      <div className="flex items-center gap-3">
        <img
          src={testimonial.avatar}
          alt={testimonial.name}
          className="w-12 h-12 rounded-full object-cover"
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
      <div className="container mx-auto">
        <div ref={ref} className={`text-center mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <p className="text-primary font-medium tracking-[0.2em] uppercase text-sm mb-3">Testimonials</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
            Client <span className="text-gradient-gold">Reviews</span>
          </h2>
          <div className="w-16 h-0.5 bg-gradient-gold mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonialsData.map((testimonial, index) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
