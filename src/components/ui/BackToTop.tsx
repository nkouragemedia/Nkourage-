import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";

const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggle = () => setIsVisible(window.scrollY > 400);
    window.addEventListener("scroll", toggle, { passive: true });
    return () => window.removeEventListener("scroll", toggle);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <button
      id="backToTop"
      onClick={scrollToTop}
      className={`fixed bottom-8 right-8 z-[1000] w-12 h-12 rounded-full bg-[#C5A028] flex items-center justify-center text-[#1A1A1A] shadow-[0_10px_25px_rgba(0,0,0,0.3)] transition-all duration-300 hover:bg-[#D4B45C] hover:-translate-y-[5px] ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8 pointer-events-none"
      }`}
      aria-label="Back to top"
    >
      <ArrowUp size={24} />
    </button>
  );
};

export default BackToTop;
