import { useState, useEffect } from "react";
import { navigationLinks } from "@/data/navigationData";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const { scrollToSection } = useSmoothScroll();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      const sections = navigationLinks.map((link) => link.href.replace("#", ""));
      let current = "home";
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 100) current = section;
        }
      }
      setActiveSection(current);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    scrollToSection(href.replace("#", ""));
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      id="header"
      className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-300 ${
        isScrolled
          ? "bg-[#0A0A0A]/95 backdrop-blur-md py-3 border-b border-white/5 shadow-lg"
          : "bg-transparent py-5 md:py-7"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between px-5 md:px-10">
        {/* LOGO */}
        <a
          href="#home"
          onClick={(e) => { e.preventDefault(); handleNavClick("#home"); }}
          className="flex items-center group"
        >
          <img 
            src="/assets/logo-white.png" 
            alt="NKOURAGE MEDIA" 
            className={`transition-all duration-500 object-contain group-hover:scale-105 ${
              isScrolled ? "h-[32px] md:h-[38px]" : "h-[40px] md:h-[52px]"
            }`}
          />
        </a>

        {/* NAVIGATION - DESKTOP */}
        <nav className="hidden lg:flex items-center gap-10">
          {navigationLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
              className={`text-[0.85rem] font-bold tracking-[2px] uppercase relative py-1 transition-all duration-300 hover:text-[#C5A028] ${
                activeSection === link.href.replace("#", "") 
                  ? "text-[#C5A028]" 
                  : "text-white/80"
              }`}
            >
              {link.label}
              <span className={`absolute bottom-0 left-0 h-[2px] bg-[#C5A028] transition-all duration-300 ${activeSection === link.href.replace("#", "") ? "w-full" : "w-0 group-hover:w-full"}`}></span>
            </a>
          ))}
        </nav>

        {/* MOBILE MENU BUTTON */}
        <button
          className="lg:hidden flex flex-col gap-[6px] p-2 bg-transparent border-none cursor-pointer z-[1001]"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`block w-[28px] h-[2px] bg-white transition-all duration-300 origin-center ${isMobileMenuOpen ? "rotate-45 translate-y-[8px]" : ""}`}></span>
          <span className={`block w-[28px] h-[2px] bg-white transition-all duration-300 ${isMobileMenuOpen ? "opacity-0 scale-0" : "opacity-100"}`}></span>
          <span className={`block w-[28px] h-[2px] bg-white transition-all duration-300 origin-center ${isMobileMenuOpen ? "-rotate-45 -translate-y-[8px]" : ""}`}></span>
        </button>
      </div>

      {/* Mobile Menu Overlay - Full Screen & Modern */}
      <div
        className={`fixed inset-0 w-full h-screen bg-[#0A0A0A] z-[999] flex flex-col items-center justify-center transition-all duration-500 lg:hidden ${
          isMobileMenuOpen ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"
        }`}
      >
        <nav className="flex flex-col gap-8 text-center">
          {navigationLinks.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
              className={`text-[1.5rem] font-bold tracking-[3px] uppercase transition-all duration-300 hover:text-[#C5A028] ${
                activeSection === link.href.replace("#", "") ? "text-[#C5A028] scale-110" : "text-white"
              }`}
              style={{ 
                transitionDelay: isMobileMenuOpen ? `${i * 100}ms` : '0ms',
                transform: isMobileMenuOpen ? 'translateY(0)' : 'translateY(20px)'
              }}
            >
              {link.label}
            </a>
          ))}
          <div className="mt-8 pt-8 border-t border-white/10 w-full max-w-[200px] flex justify-center gap-6">
            {/* Social Icons could go here */}
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
