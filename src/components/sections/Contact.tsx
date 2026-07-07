import { useState, FormEvent, useEffect } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import emailjs from "@emailjs/browser";
import { Phone, Mail, MapPin, Instagram, Linkedin, Twitter, Facebook, X, Navigation, Minimize2, Maximize2 } from "lucide-react";

const SERVICE_OPTIONS = [
  "Brand Strategy & Positioning",
  "Digital Marketing Campaigns",
  "Social Media Management",
  "Content Creation",
  "Ad Films & Commercials",
  "Creative Direction",
];

const EMAILJS_PUBLIC_KEY = "iJJksQhzNq0DqHqzp";
const EMAILJS_SERVICE_ID = "NKourage1234";
const EMAILJS_TEMPLATE_ID = "template_ivcdfjl";

// Location coordinates
const LOCATION = {
  lat: 19.1535835,
  lng: 72.8314088,
  address: "Goregoan -400104, Mumbai, Maharashtra",
  fullAddress: "Goregaon, Mumbai, Maharashtra 400104, India"
};

const Contact = () => {
  const { ref, isVisible } = useScrollAnimation();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    service: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [showMap, setShowMap] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setStatus("loading");
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          name: formData.name,
          email: formData.email,
          company: formData.company || "Not provided",
          service: formData.service,
          message: formData.message,
          time: new Date().toLocaleString("en-US", { dateStyle: "full", timeStyle: "medium" }),
          to_email: "nkouragemedia@gmail.com",
        },
        EMAILJS_PUBLIC_KEY
      );
      setStatus("success");
      setFormData({ name: "", email: "", company: "", service: "", message: "" });
      setTimeout(() => setStatus("idle"), 5000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  const handleLocationClick = () => {
    setShowMap(true);
    document.body.style.overflow = "hidden";
  };

  const closeMap = () => {
    setShowMap(false);
    document.body.style.overflow = "unset";
    setIsFullscreen(false);
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  const getDirections = () => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${LOCATION.lat},${LOCATION.lng}&destination_place_id=${encodeURIComponent(LOCATION.fullAddress)}`;
    window.open(url, '_blank');
  };

  const openInGoogleMaps = () => {
    if (isMobile) {
      // For mobile, use Google Maps app
      window.open(`https://www.google.com/maps/search/?api=1&query=${LOCATION.lat},${LOCATION.lng}`, '_blank');
    } else {
      // For desktop, use Google Maps web
      window.open(`https://www.google.com/maps/place/${encodeURIComponent(LOCATION.fullAddress)}/@${LOCATION.lat},${LOCATION.lng},15z`, '_blank');
    }
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && showMap) {
      closeMap();
    }
  };

  useEffect(() => {
    if (showMap) {
      document.addEventListener('keydown', handleKeyDown);
    } else {
      document.removeEventListener('keydown', handleKeyDown);
    }
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [showMap]);

  const inputClasses = "w-full bg-[#111] border border-white/10 rounded-[12px] px-5 py-4 text-white text-[0.95rem] placeholder:text-white/20 focus:border-[#C5A028] focus:outline-none transition-all duration-300 focus:shadow-[0_0_15px_rgba(197,160,40,0.1)]";

  // Generate Google Maps embed URL with dynamic parameters
  const getMapEmbedUrl = () => {
    const baseUrl = "https://www.google.com/maps/embed/v1/place";
    const params = new URLSearchParams({
      key: "AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8",
      q: `${LOCATION.lat},${LOCATION.lng}`,
      zoom: "15",
      maptype: "roadmap",
    });
    return `${baseUrl}?${params.toString()}`;
  };

  return (
    <section id="contact" className="py-20 md:py-32 bg-[#0A0A0A]">
      <div className="container mx-auto px-5 md:px-10">
        <div ref={ref} className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
            {/* Info */}
            <div className="contact-info">
              <span className="text-[0.75rem] md:text-[0.85rem] uppercase tracking-[4px] font-bold text-[#C5A028] mb-6 inline-block relative">
                Get in Touch
                <span className="absolute -bottom-2 left-0 w-12 h-1 bg-[#C5A028]"></span>
              </span>
              <h2 className="text-[clamp(2rem,6vw,3.5rem)] font-extrabold mb-6 leading-[1.1] text-white tracking-tight">
                Let's Create<br /><span className="text-[#C5A028]">Together</span>
              </h2>
              <p className="text-[#E8E2D8]/70 text-[1rem] md:text-[1.1rem] mb-12 max-w-md leading-relaxed">
                Your Story. Our Strategy. Real Growth. We're ready to take your brand to the next level.
              </p>

              <div className="space-y-8 mb-12">
                <div className="flex items-start gap-5 group">
                  <div className="w-14 h-14 rounded-[16px] bg-[#C5A028]/10 flex items-center justify-center shrink-0 border border-[#C5A028]/20 transition-all duration-300 group-hover:bg-[#C5A028] group-hover:text-[#1A1A1A]">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="text-[0.8rem] uppercase tracking-[2px] font-bold text-[#C5A028] mb-1">Phone</h4>
                    <a href="tel:+918369729746" className="text-white text-[1.1rem] font-medium hover:text-[#C5A028] transition-colors">+91 8369729746</a>
                  </div>
                </div>
                <div className="flex items-start gap-5 group">
                  <div className="w-14 h-14 rounded-[16px] bg-[#C5A028]/10 flex items-center justify-center shrink-0 border border-[#C5A028]/20 transition-all duration-300 group-hover:bg-[#C5A028] group-hover:text-[#1A1A1A]">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="text-[0.8rem] uppercase tracking-[2px] font-bold text-[#C5A028] mb-1">Email</h4>
                    <a href="mailto:nkouragemedia@gmail.com" className="text-white text-[1.1rem] font-medium hover:text-[#C5A028] transition-colors">nkouragemedia@gmail.com</a>
                  </div>
                </div>
                <div className="flex items-start gap-5 group cursor-pointer" onClick={handleLocationClick}>
                  <div className="w-14 h-14 rounded-[16px] bg-[#C5A028]/10 flex items-center justify-center shrink-0 border border-[#C5A028]/20 transition-all duration-300 group-hover:bg-[#C5A028] group-hover:text-[#1A1A1A]">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="text-[0.8rem] uppercase tracking-[2px] font-bold text-[#C5A028] mb-1">Address</h4>
                    <p className="text-white text-[1.1rem] font-medium hover:text-[#C5A028] transition-colors">
                      {LOCATION.address}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex gap-5">
                {[Instagram, Linkedin, Twitter, Facebook].map((Icon, i) => (
                  <a key={i} href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:bg-[#C5A028] hover:text-[#1A1A1A] hover:border-[#C5A028] transition-all duration-300 transform hover:scale-110">
                    <Icon size={20} />
                  </a>
                ))}
              </div>
            </div>

            {/* Form */}
            <div className="bg-[#111] p-8 md:p-12 rounded-[32px] border border-white/5 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#C5A028]/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
              <h3 className="text-[1.5rem] font-extrabold mb-8 text-white tracking-tight">Send a Message</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <input type="text" name="name" placeholder="Your Name" value={formData.name} onChange={handleChange} required className={inputClasses} />
                  <input type="email" name="email" placeholder="Your Email" value={formData.email} onChange={handleChange} required className={inputClasses} />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <input type="text" name="company" placeholder="Company Name" value={formData.company} onChange={handleChange} className={inputClasses} />
                  <select name="service" value={formData.service} onChange={handleChange} required className={`${inputClasses} appearance-none cursor-pointer`}>
                    <option value="" disabled>Select Service</option>
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>
                <textarea name="message" placeholder="Tell us about your project" value={formData.message} onChange={handleChange} required rows={5} className={`${inputClasses} resize-none`} />

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full px-10 py-5 text-[1rem] font-bold uppercase tracking-[2px] bg-[#C5A028] text-[#1A1A1A] rounded-[12px] transition-all duration-300 hover:bg-[#D4B45C] hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 shadow-lg shadow-[#C5A028]/20"
                >
                  {status === "loading" ? "Sending..." : "Send Message"}
                </button>
                
                {status === "success" && (
                  <p className="text-[#C5A028] font-bold text-center mt-6 animate-pulse">Thank you! Your message has been sent successfully.</p>
                )}
                {status === "error" && (
                  <p className="text-red-500 font-bold text-center mt-6">Something went wrong. Please try again.</p>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Map Modal */}
      {showMap && (
        <div 
          className={`fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-2 md:p-4 animate-fadeIn ${
            isFullscreen ? 'p-0' : ''
          }`}
          onClick={closeMap}
        >
          <div 
            className={`relative w-full bg-[#111] overflow-hidden border border-white/10 shadow-2xl transition-all duration-500 ${
              isFullscreen 
                ? 'h-screen w-screen rounded-none' 
                : 'max-w-4xl rounded-[32px]'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className={`flex items-center justify-between ${
              isFullscreen ? 'p-4 md:p-6' : 'p-6'
            } border-b border-white/10 bg-[#0A0A0A]`}>
              <div className="flex-1 min-w-0">
                <h3 className="text-white text-lg md:text-xl font-bold truncate">Our Location</h3>
                <p className="text-white/60 text-xs md:text-sm truncate">{LOCATION.address}</p>
              </div>
              <div className="flex items-center gap-2 ml-4">
                {/* Fullscreen Toggle Button */}
                <button 
                  onClick={toggleFullscreen}
                  className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-white/5 hover:bg-[#C5A028] text-white hover:text-[#1A1A1A] transition-all duration-300 flex items-center justify-center flex-shrink-0"
                  aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
                >
                  {isFullscreen ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
                </button>
                
                {/* Close Button */}
                <button 
                  onClick={closeMap}
                  className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-white/5 hover:bg-red-500 text-white hover:text-white transition-all duration-300 flex items-center justify-center flex-shrink-0"
                  aria-label="Close map"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Map Container */}
            <div className={`relative w-full ${
              isFullscreen 
                ? 'h-[calc(100vh-180px)]' 
                : 'h-[300px] sm:h-[400px] md:h-[500px]'
            }`}>
              <iframe
                src={getMapEmbedUrl()}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="NKourage Media Location"
                className="bg-[#1A1A1A]"
              ></iframe>

              {/* Overlay gradient at bottom */}
              <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-black/50 to-transparent pointer-events-none"></div>
            </div>

            {/* Action Buttons */}
            <div className={`${
              isFullscreen ? 'p-4 md:p-6' : 'p-6'
            } bg-[#0A0A0A] border-t border-white/10`}>
              <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
                {/* Get Directions Button */}
                <button
                  onClick={getDirections}
                  className="flex-1 px-4 md:px-6 py-3 md:py-3.5 bg-[#C5A028] text-[#1A1A1A] font-bold rounded-[12px] hover:bg-[#D4B45C] transition-all duration-300 flex items-center justify-center gap-2 text-sm md:text-base group"
                >
                  <Navigation size={18} className="group-hover:rotate-45 transition-transform duration-300" />
                  <span>Get Directions</span>
                </button>

                {/* Open in Google Maps Button */}
                <button
                  onClick={openInGoogleMaps}
                  className="flex-1 px-4 md:px-6 py-3 md:py-3.5 border border-white/20 text-white font-bold rounded-[12px] hover:bg-white/10 transition-all duration-300 flex items-center justify-center gap-2 text-sm md:text-base"
                >
                  <MapPin size={18} />
                  <span>{isMobile ? 'Open in Maps' : 'Open in Google Maps'}</span>
                </button>

                {/* Close Button (Mobile friendly) */}
                <button
                  onClick={closeMap}
                  className="sm:hidden px-4 py-3 border border-white/20 text-white font-bold rounded-[12px] hover:bg-white/5 transition-all duration-300 flex items-center justify-center gap-2 text-sm"
                >
                  <X size={18} />
                  <span>Close</span>
                </button>
              </div>

              {/* Keyboard shortcut hint */}
              <div className="hidden sm:block text-center mt-3 text-white/30 text-xs">
                Press <kbd className="px-2 py-1 bg-white/5 rounded border border-white/10 text-white/50">ESC</kbd> to close
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out forwards;
        }
        
        /* Custom scrollbar for modal */
        .fixed.inset-0::-webkit-scrollbar {
          width: 6px;
        }
        .fixed.inset-0::-webkit-scrollbar-track {
          background: transparent;
        }
        .fixed.inset-0::-webkit-scrollbar-thumb {
          background: #C5A028;
          border-radius: 3px;
        }
        
        /* Responsive improvements */
        @media (max-width: 640px) {
          .animate-fadeIn {
            animation: fadeIn 0.2s ease-out forwards;
          }
        }
      `}</style>
    </section>
  );
};

export default Contact;