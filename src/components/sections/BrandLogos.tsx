import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const BrandLogos = () => {
  const { ref, isVisible } = useScrollAnimation();

  const logos = [
    {
      src: "/assets/Brand Logos/NewLogs/AO Smith Logo.png",
      name: "AO Smith",
    },
    {
      src: "/assets/Brand Logos/NewLogs/Bosch Logo.png",
      name: "Bosch",
    },
    {
      src: "/assets/Brand Logos/NewLogs/ErosNow.png",
      name: "Eros Now",
    },
    {
      src: "/assets/Brand Logos/NewLogs/Jeep Logo.png",
      name: "Jeep",
    },
    {
      src: "/assets/Brand Logos/NewLogs/Jolly-Rancher-Logo.png",
      name: "Jolly Rancher",
    },
    {
      src: "/assets/Brand Logos/NewLogs/Kia Logo.png",
      name: "Kia",
    },
    {
      src: "/assets/Brand Logos/NewLogs/Lenovo-Logo.png",
      name: "Lenovo",
    },
    {
      src: "/assets/Brand Logos/NewLogs/Lodha Logo.png",
      name: "Lodha",
    },
    {
      src: "/assets/Brand Logos/NewLogs/Myglamm Logo.png",
      name: "Myglamm",
    },
    {
      src: "/assets/Brand Logos/NewLogs/OnePlus-Logo.png",
      name: "OnePlus",
    },
    {
      src: "/assets/Brand Logos/NewLogs/Spotify_logo_with_text.svg.png",
      name: "Spotify",
    },
    {
      src: "/assets/Brand Logos/NewLogs/Swiggy-Logo.png",
      name: "Swiggy",
    },
    {
      src: "/assets/Brand Logos/NewLogs/Vivo_logo_2019.svg.png",
      name: "Vivo",
    },
    {
      src: "/assets/Brand Logos/NewLogs/Wacoal_logo.svg.png",
      name: "Wacoal",
    },
    {
      src: "/assets/Brand Logos/NewLogs/Whitehat-Jr.-Logo.png",
      name: "Whitehat Jr",
    },
    {
      src: "/assets/Brand Logos/NewLogs/Zomato_Logo.svg.png",
      name: "Zomato",
    },
    {
      src: "/assets/Brand Logos/NewLogs/enamorLoader.png",
      name: "Enamor",
    },
  ];

  const row1Logos = [...logos, ...logos, ...logos, ...logos];
  const row2Logos = [...[...logos].reverse(), ...[...logos].reverse(), ...[...logos].reverse(), ...[...logos].reverse()];

  return (
    <section className="w-full bg-[#050505] py-12 md:py-16 overflow-hidden relative border-y border-white/5">
      <div ref={ref} className="container mx-auto px-5 md:px-10 lg:px-20">
        <div
          className={`text-center mb-10 md:mb-12 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="inline-flex items-center gap-3 mb-3">
            <div className="h-px w-12 md:w-16 bg-gradient-to-r from-transparent to-[#C5A028]"></div>
            <span className="text-[#C5A028] text-xs md:text-sm font-semibold uppercase tracking-[3px] md:tracking-[4px]">
              Trusted By
            </span>
            <div className="h-px w-12 md:w-16 bg-gradient-to-l from-transparent to-[#C5A028]"></div>
          </div>
          <h2 className="text-2xl md:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
            Brands That{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#C5A028] via-[#D4B45C] to-[#C5A028]">
              Believe In Us
            </span>
          </h2>
          <p className="mt-4 text-[#E8E2D8]/70 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            We've had the privilege of partnering with industry-leading brands to create stories that resonate and strategies that scale.
          </p>
        </div>
      </div>

      <div className="relative mx-auto max-w-7xl px-4">
        <div
          className={`space-y-6 md:space-y-8 transition-opacity duration-1000 delay-300 ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="relative group">
            <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
              <div className="flex shrink-0 animate-scroll-left-slow gap-4 md:gap-6 pr-4 md:pr-6">
                {row1Logos.map((logo, i) => (
                  <div
                    key={`row1-${logo.name}-${i}`}
                    className="group/logo flex-shrink-0 w-40 sm:w-48 md:w-56 lg:w-64 h-24 sm:h-28 md:h-32 lg:h-36 flex items-center justify-center rounded-xl md:rounded-2xl bg-gradient-to-br from-[#0F0F0F] to-[#151515] border border-[#C5A028]/30 hover:border-[#C5A028]/60 transition-all duration-500 hover:-translate-y-1 shadow-[0_10px_40px_rgba(197,160,40,0.08)] hover:shadow-[0_10px_40px_rgba(197,160,40,0.18)] relative overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-[#C5A028]/6 via-[#C5A028]/3 to-[#C5A028]/8 group-hover/logo:from-[#C5A028]/10 group-hover/logo:via-[#C5A028]/6 group-hover/logo:to-[#C5A028]/12 transition-all duration-500"></div>
                    <div className="absolute -top-10 -right-10 w-24 h-24 rounded-full bg-[#C5A028]/10 blur-2xl group-hover/logo:bg-[#C5A028]/16 transition-all duration-700"></div>
                    <div className="absolute -bottom-8 -left-8 w-20 h-20 rounded-full bg-[#C5A028]/8 blur-2xl group-hover/logo:bg-[#C5A028]/14 transition-all duration-700"></div>
                    <img
                      src={logo.src}
                      alt={`${logo.name} Logo`}
                      className="relative z-10 h-12 sm:h-14 md:h-16 lg:h-20 w-auto object-contain filter grayscale-0 opacity-100 group-hover/logo:scale-105 transition-all duration-500 drop-shadow-[0_0_12px_rgba(197,160,40,0.22)] group-hover/logo:drop-shadow-[0_0_20px_rgba(197,160,40,0.4)]"
                      loading="lazy"
                      onError={(e) => {
                        console.error(`Failed to load logo: ${logo.name}`);
                        const parent = e.currentTarget.closest(".group\\/logo");
                        if (parent) parent.style.display = "none";
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="relative group">
            <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
              <div className="flex shrink-0 animate-scroll-right-slow gap-4 md:gap-6 pr-4 md:pr-6">
                {row2Logos.map((logo, i) => (
                  <div
                    key={`row2-${logo.name}-${i}`}
                    className="group/logo flex-shrink-0 w-40 sm:w-48 md:w-56 lg:w-64 h-24 sm:h-28 md:h-32 lg:h-36 flex items-center justify-center rounded-xl md:rounded-2xl bg-gradient-to-br from-[#151515] to-[#0F0F0F] border border-[#C5A028]/30 hover:border-[#C5A028]/60 transition-all duration-500 hover:-translate-y-1 shadow-[0_10px_40px_rgba(197,160,40,0.08)] hover:shadow-[0_10px_40px_rgba(197,160,40,0.18)] relative overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-tl from-[#C5A028]/6 via-[#C5A028]/3 to-[#C5A028]/8 group-hover/logo:from-[#C5A028]/10 group-hover/logo:via-[#C5A028]/6 group-hover/logo:to-[#C5A028]/12 transition-all duration-500"></div>
                    <div className="absolute -bottom-10 -left-10 w-24 h-24 rounded-full bg-[#C5A028]/10 blur-2xl group-hover/logo:bg-[#C5A028]/16 transition-all duration-700"></div>
                    <div className="absolute -top-8 -right-8 w-20 h-20 rounded-full bg-[#C5A028]/8 blur-2xl group-hover/logo:bg-[#C5A028]/14 transition-all duration-700"></div>
                    <img
                      src={logo.src}
                      alt={`${logo.name} Logo`}
                      className="relative z-10 h-12 sm:h-14 md:h-16 lg:h-20 w-auto object-contain filter grayscale-0 opacity-100 group-hover/logo:scale-105 transition-all duration-500 drop-shadow-[0_0_12px_rgba(197,160,40,0.22)] group-hover/logo:drop-shadow-[0_0_20px_rgba(197,160,40,0.4)]"
                      loading="lazy"
                      onError={(e) => {
                        console.error(`Failed to load logo: ${logo.name}`);
                        const parent = e.currentTarget.closest(".group\\/logo");
                        if (parent) parent.style.display = "none";
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 md:mt-14 text-center">
          <div
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C5A028]/8 border border-[#C5A028]/30 transition-all duration-1000 delay-500 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <div className="w-2 h-2 rounded-full bg-[#C5A028] animate-pulse shadow-[0_0_10px_rgba(197,160,40,0.6)]"></div>
            <span className="text-xs md:text-sm text-[#D4B45C] font-medium tracking-wide">
              And many more brands joining our journey
            </span>
          </div>
        </div>
      </div>

      <div className="absolute inset-y-0 left-0 w-16 md:w-32 bg-gradient-to-r from-[#050505] via-[#050505]/80 to-transparent z-20 pointer-events-none"></div>
      <div className="absolute inset-y-0 right-0 w-16 md:w-32 bg-gradient-to-l from-[#050505] via-[#050505]/80 to-transparent z-20 pointer-events-none"></div>
    </section>
  );
};

export default BrandLogos;
