import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { ArrowDown } from "lucide-react";

const Hero = () => {
  const { scrollToSection } = useSmoothScroll();

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background" />
        <div className="absolute top-0 left-0 w-[600px] h-[600px] rounded-full opacity-[0.07]" style={{ background: "radial-gradient(circle, hsl(44 68% 46%), transparent 70%)" }} />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full opacity-[0.05]" style={{ background: "radial-gradient(circle, hsl(44 68% 46%), transparent 70%)" }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-8 py-32 w-full">
        <div className="max-w-3xl">
          {/* Label */}
          <div className="flex items-center gap-3 mb-8" style={{ animation: "fadeIn 0.8s ease forwards" }}>
            <div className="gold-line" />
            <span className="text-primary text-xs font-semibold tracking-[0.25em] uppercase">NKOURAGE MEDIA</span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-[1.1] mb-6" style={{ animation: "fadeInUp 0.8s ease 0.1s forwards", opacity: 0 }}>
            Encouraging Brands to Be{" "}
            <br />
            <span className="text-gradient-gold">Seen. Heard. Remembered.</span>
          </h1>

          {/* Subtitle */}
          <p className="text-muted-foreground text-base md:text-lg max-w-xl leading-relaxed mb-4" style={{ animation: "fadeInUp 0.8s ease 0.25s forwards", opacity: 0 }}>
            We don't just market brands.{" "}
            <br className="hidden sm:block" />
            We build stories that move people and strategies that scale them.
          </p>

          {/* Descriptions */}
          <div className="space-y-3 mb-10" style={{ animation: "fadeInUp 0.8s ease 0.35s forwards", opacity: 0 }}>
            <p className="text-muted-foreground/80 text-sm leading-relaxed max-w-lg">
              NKOURAGE MEDIA is a next-generation digital marketing agency built at the intersection of storytelling, strategy and scale.
            </p>
            <p className="text-muted-foreground/80 text-sm leading-relaxed max-w-lg">
              Backed by years of broadcast and media experience, we bring the discipline of prime-time storytelling into the fast-moving digital world — helping brands cut through noise and create real impact.
            </p>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4" style={{ animation: "fadeInUp 0.8s ease 0.45s forwards", opacity: 0 }}>
            <button
              onClick={() => scrollToSection("contact")}
              className="px-8 py-4 bg-gradient-gold text-primary-foreground font-semibold rounded-xl hover:opacity-90 transition-all duration-300 hover:scale-[1.03] shadow-lg shadow-primary/20"
            >
              Start Your Story
            </button>
            <button
              onClick={() => scrollToSection("services")}
              className="px-8 py-4 border border-border text-foreground font-semibold rounded-xl hover:border-primary/60 hover:text-primary transition-all duration-300"
            >
              Explore Services
            </button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={() => scrollToSection("brand-core")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-primary transition-colors animate-bounce"
        aria-label="Scroll down"
      >
        <ArrowDown size={22} />
      </button>
    </section>
  );
};

export default Hero;
