import { ArrowDown } from "lucide-react";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";

const Hero = () => {
  const { scrollToSection } = useSmoothScroll();

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background" />
      <div className="absolute inset-0 opacity-20" style={{
        backgroundImage: "radial-gradient(circle at 20% 50%, hsl(44 68% 46% / 0.15) 0%, transparent 50%), radial-gradient(circle at 80% 20%, hsl(44 68% 46% / 0.1) 0%, transparent 40%)"
      }} />

      <div className="relative z-10 container mx-auto px-4 text-center">
        <p className="text-primary font-medium tracking-[0.3em] uppercase text-sm mb-6 animate-fade-in">
          Creative Media Agency
        </p>
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6 animate-fade-in-up">
          We Create
          <br />
          <span className="text-gradient-gold">Bold Stories</span>
        </h1>
        <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-10 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          Transforming brands through innovative design, compelling video production, and strategic digital marketing.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
          <button
            onClick={() => scrollToSection("contact")}
            className="px-8 py-4 bg-gradient-gold text-primary-foreground font-semibold rounded-lg hover:opacity-90 transition-all duration-300 hover:scale-105 shadow-lg"
          >
            Start Your Project
          </button>
          <button
            onClick={() => scrollToSection("work")}
            className="px-8 py-4 border border-border text-foreground font-semibold rounded-lg hover:border-primary hover:text-primary transition-all duration-300"
          >
            View Our Work
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={() => scrollToSection("about")}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-primary transition-colors animate-bounce"
        aria-label="Scroll down"
      >
        <ArrowDown size={24} />
      </button>
    </section>
  );
};

export default Hero;
