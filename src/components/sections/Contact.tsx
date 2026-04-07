import { useState, FormEvent } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import emailjs from "@emailjs/browser";
import { Send, Loader2, CheckCircle, AlertCircle, Phone, Mail, MapPin } from "lucide-react";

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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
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

  const inputClasses = "w-full bg-surface-2 border border-border rounded-xl px-4 py-3.5 text-foreground text-sm placeholder:text-muted-foreground focus:border-primary/60 focus:outline-none focus:ring-1 focus:ring-primary/30 transition-all";

  return (
    <section id="contact" className="section-padding bg-surface-1">
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Info */}
            <div>
              <span className="section-label">Get in Touch</span>
              <h2 className="section-title mb-3">
                Let's Create <span className="text-gradient-gold">Together</span>
              </h2>
              <p className="text-muted-foreground text-sm mb-10">
                Your Story. Our Strategy. Real Growth.
              </p>

              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Phone className="text-primary" size={18} />
                  </div>
                  <div>
                    <span className="text-xs text-muted-foreground block mb-0.5">Phone</span>
                    <span className="text-foreground text-sm font-medium">+1 (123) 456-7890</span>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Mail className="text-primary" size={18} />
                  </div>
                  <div>
                    <span className="text-xs text-muted-foreground block mb-0.5">Email</span>
                    <a href="mailto:info@nkouragemedia.com" className="text-foreground text-sm font-medium hover:text-primary transition-colors">
                      info@nkouragemedia.com
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <MapPin className="text-primary" size={18} />
                  </div>
                  <div>
                    <span className="text-xs text-muted-foreground block mb-0.5">Address</span>
                    <span className="text-foreground text-sm font-medium">123 Creative Street, Media District, NY 10001</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Form */}
            <div>
              <h3 className="font-bold text-foreground text-lg mb-6">Send a Message</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input type="text" name="name" placeholder="Full Name *" value={formData.name} onChange={handleChange} required maxLength={100} className={inputClasses} />
                  <input type="email" name="email" placeholder="Email Address *" value={formData.email} onChange={handleChange} required maxLength={255} className={inputClasses} />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input type="text" name="company" placeholder="Company Name" value={formData.company} onChange={handleChange} maxLength={100} className={inputClasses} />
                  <select name="service" value={formData.service} onChange={handleChange} className={inputClasses}>
                    <option value="">Select Service</option>
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>
                <textarea name="message" placeholder="Your Message *" value={formData.message} onChange={handleChange} required maxLength={1000} rows={5} className={`${inputClasses} resize-none`} />

                {status === "success" && (
                  <div className="flex items-center gap-2 text-sm p-3 rounded-lg bg-primary/10 text-primary">
                    <CheckCircle size={16} />
                    Thank you! A confirmation email has been sent to your inbox.
                  </div>
                )}
                {status === "error" && (
                  <div className="flex items-center gap-2 text-sm p-3 rounded-lg bg-destructive/10 text-destructive">
                    <AlertCircle size={16} />
                    Something went wrong. Please try again.
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full px-8 py-4 bg-gradient-gold text-primary-foreground font-semibold rounded-xl hover:opacity-90 transition-all duration-300 disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {status === "loading" ? (
                    <><Loader2 size={18} className="animate-spin" /> Sending...</>
                  ) : (
                    <><Send size={18} /> Send Message</>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
