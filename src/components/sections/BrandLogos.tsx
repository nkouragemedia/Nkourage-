import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const BrandLogos = () => {
  const { ref, isVisible } = useScrollAnimation();

  const logos = [
    "/assets/Brand Logos/Colorful/AO_Smith_logo.svg.png",
    "/assets/Brand Logos/Colorful/Bosch-logo.svg.png",
    "/assets/Brand Logos/Colorful/ErosNow.png",
    "/assets/Brand Logos/Colorful/Jeep_logo.svg.png",
    "/assets/Brand Logos/Colorful/Jolly-Rancher-Logo.png",
    "/assets/Brand Logos/Colorful/KIA-Logo.png",
    "/assets/Brand Logos/Colorful/Lenovo-Logo.png",
    "/assets/Brand Logos/Colorful/Lodha---New-LOgo.png",
    "/assets/Brand Logos/Colorful/MYGLMM.png",
    "/assets/Brand Logos/Colorful/OnePlus-Logo.png",
    "/assets/Brand Logos/Colorful/Spotify_logo_with_text.svg.png",
    "/assets/Brand Logos/Colorful/Swiggy-Logo.png",
    "/assets/Brand Logos/Colorful/Vivo_logo_2019.svg.png",
    "/assets/Brand Logos/Colorful/Wacoal_logo.svg.png",
    "/assets/Brand Logos/Colorful/Whitehat-Jr.-Logo.png",
    "/assets/Brand Logos/Colorful/Zomato_Logo.svg.png",
    "/assets/Brand Logos/Colorful/enamorLoader.png",
  ];

  // We need to double the logos to ensure a seamless infinite scroll
  const scrollingLogos = [...logos, ...logos, ...logos];

  return (
    <div className="w-full bg-[#050505] py-8 overflow-hidden relative border-y border-white/5">
      <div 
        ref={ref} 
        className={`flex whitespace-nowrap transition-opacity duration-1000 ${isVisible ? "opacity-100" : "opacity-0"}`}
      >
        <div className="flex animate-scroll-right">
          {scrollingLogos.map((logo, i) => (
            <div 
              key={`${logo}-${i}`} 
              className="flex-shrink-0 px-10 md:px-16 flex items-center justify-center"
            >
              <img 
                src={logo} 
                alt="Partner Brand" 
                className="h-10 md:h-14 w-auto object-contain filter brightness-100 transition-all duration-300 hover:scale-110"
                onError={(e) => {
                  console.error(`Failed to load logo: ${logo}`);
                  e.currentTarget.style.display = 'none';
                }}
              />
            </div>
          ))}
        </div>
      </div>
      
      {/* Gradient Overlays for smooth fade effect at edges */}
      <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#050505] to-transparent z-10 pointer-events-none"></div>
      <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#050505] to-transparent z-10 pointer-events-none"></div>
    </div>
  );
};

export default BrandLogos;
