import { useState, useEffect } from "react";

const Preloader = ({ onComplete }: { onComplete: () => void }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onComplete, 500);
    }, 2000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  if (!isVisible) {
    return (
      <div className="fixed inset-0 z-[100] bg-background flex items-center justify-center transition-opacity duration-500 opacity-0 pointer-events-none">
        <div className="text-center">
          <h1 className="font-serif text-4xl font-bold">
            <span className="text-gradient-gold">NK</span>ourage
          </h1>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[100] bg-background flex items-center justify-center transition-opacity duration-500">
      <div className="text-center">
        <h1 className="font-serif text-5xl md:text-6xl font-bold mb-4 animate-fade-in">
          <span className="text-gradient-gold">NK</span>
          <span className="text-foreground">ourage</span>
        </h1>
        <div className="w-32 h-0.5 bg-gradient-gold mx-auto animate-scale-in" style={{ animationDelay: "0.3s" }} />
        <p className="text-muted-foreground text-sm mt-4 animate-fade-in" style={{ animationDelay: "0.5s" }}>
          Creative Media Agency
        </p>
      </div>
    </div>
  );
};

export default Preloader;
