import { navigationLinks } from "@/data/navigationData";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";

const Footer = () => {
  const { scrollToSection } = useSmoothScroll();

  const exploreLinks = navigationLinks.slice(0, 5);
  const connectLinks = [
    { label: "Testimonials", href: "#testimonials" },
    { label: "Contact", href: "#contact" },
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
  ];

  const mantras = [
    "From Prime-Time Stories to Digital Success",
    "We Turn Attention into Impact",
    "Built on Experience. Driven by Creativity.",
  ];

  return (
    <footer className="bg-[#050505] pt-24 pb-12 border-t border-white/5">
      <div className="container mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 mb-20">
          {/* Brand */}
          <div className="footer-brand flex flex-col items-center sm:items-start text-center sm:text-left">
            <img 
              src="/assets/logo-white.png" 
              alt="NKOURAGE MEDIA" 
              className="h-10 md:h-12 w-auto mb-6 transform hover:scale-105 transition-transform duration-300"
              onError={(e) => (e.currentTarget.style.display = 'none')}
            />
            <p className="text-[#E8E2D8]/50 text-[0.95rem] leading-relaxed max-w-[240px]">
              Encouraging Brands to Be Iconic. Through cinematic storytelling and digital excellence.
            </p>
          </div>

          {/* Explore */}
          <div className="footer-column text-center sm:text-left">
            <h4 className="text-[#C5A028] font-bold text-[0.9rem] uppercase tracking-[3px] mb-8">Explore</h4>
            <ul className="flex flex-col gap-4">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); scrollToSection(link.href.replace("#", "")); }}
                    className="text-white/60 text-[1rem] hover:text-[#C5A028] transition-all duration-300 inline-block hover:translate-x-1"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="footer-column text-center sm:text-left">
            <h4 className="text-[#C5A028] font-bold text-[0.9rem] uppercase tracking-[3px] mb-8">Connect</h4>
            <ul className="flex flex-col gap-4">
              {connectLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      if (link.href.startsWith("#") && link.href !== "#") {
                        e.preventDefault();
                        scrollToSection(link.href.replace("#", ""));
                      }
                    }}
                    className="text-white/60 text-[1rem] hover:text-[#C5A028] transition-all duration-300 inline-block hover:translate-x-1"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Mantra */}
          <div className="footer-column text-center sm:text-left">
            <h4 className="text-[#C5A028] font-bold text-[0.9rem] uppercase tracking-[3px] mb-8">Our Mantra</h4>
            <ul className="flex flex-col gap-5">
              {mantras.map((m) => (
                <li key={m} className="text-white/40 text-[0.9rem] leading-relaxed italic">"{m}"</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/30 text-[0.85rem] text-center md:text-left">
            &copy; {new Date().getFullYear()} NKOURAGE MEDIA. All rights reserved. <br className="md:hidden" />
            Designed with <span className="text-[#C5A028]">Passion</span> for Excellence.
          </p>
          <div className="flex gap-6 items-center">
             <p className="text-[#C5A028] text-[0.85rem] font-bold tracking-[1px] uppercase hidden sm:block">
               Seen. Heard. Remembered.
             </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
