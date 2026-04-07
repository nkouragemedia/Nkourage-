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
    <footer className="bg-surface-1 border-t border-border">
      <div className="max-w-7xl mx-auto py-16 px-5 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-lg bg-gradient-gold flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-xs">N</span>
              </div>
              <span className="font-bold text-lg text-gradient-gold">NKOURAGE</span>
            </div>
            <p className="text-muted-foreground text-sm">
              Encouraging Brands to Be Iconic.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h4 className="font-semibold text-foreground text-sm mb-4">Explore</h4>
            <nav className="flex flex-col gap-2.5">
              {exploreLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); scrollToSection(link.href.replace("#", "")); }}
                  className="text-muted-foreground text-sm hover:text-primary transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Connect */}
          <div>
            <h4 className="font-semibold text-foreground text-sm mb-4">Connect</h4>
            <nav className="flex flex-col gap-2.5">
              {connectLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => {
                    if (link.href.startsWith("#") && link.href !== "#") {
                      e.preventDefault();
                      scrollToSection(link.href.replace("#", ""));
                    }
                  }}
                  className="text-muted-foreground text-sm hover:text-primary transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Mantra */}
          <div>
            <h4 className="font-semibold text-foreground text-sm mb-4">Our Mantra</h4>
            <div className="space-y-2.5">
              {mantras.map((m) => (
                <p key={m} className="text-muted-foreground text-sm">{m}</p>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-border text-center space-y-1">
          <p className="text-muted-foreground text-xs">
            © {new Date().getFullYear()} NKOURAGE MEDIA. All rights reserved. Made with passion.
          </p>
          <p className="text-muted-foreground/60 text-xs">
            From Prime-Time Stories to Digital Success.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
