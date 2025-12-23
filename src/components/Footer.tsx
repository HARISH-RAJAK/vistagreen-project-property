import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin, Twitter, MessageCircle } from "lucide-react";

const Footer = () => {
  const quickLinks = [
    { href: "/#about", label: "About Us" },
    { href: "/#highlights", label: "Project Highlights" },
    { href: "/#amenities", label: "Amenities" },
    { href: "/#location", label: "Location" },
    { href: "/#gallery", label: "Gallery" },
    { href: "/#testimonials", label: "Testimonials" },
  ];

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Twitter, href: "#", label: "Twitter" },
  ];

  return (
    <footer className="bg-primary pt-16 pb-8 relative overflow-hidden">
      {/* Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(135deg, hsl(var(--gold)) 25%, transparent 25%, transparent 50%, hsl(var(--gold)) 50%, hsl(var(--gold)) 75%, transparent 75%)`,
          backgroundSize: '20px 20px'
        }} />
      </div>

      <div className="container-luxury relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 pb-12 border-b border-cream/10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <img src="/logo.png" alt="Vista Greens" className="h-14" />
              <div>
                <h3 className="font-serif text-2xl font-bold text-cream">Vista Greens</h3>
                <p className="text-gold text-sm tracking-widest uppercase">Gwalior</p>
              </div>
            </div>
            <p className="text-cream/60 leading-relaxed max-w-md mb-6">
              Vista Greens represents the pinnacle of premium plotted development in Gwalior. 
              A thoughtfully planned township where modern living meets timeless elegance, 
              designed for those who seek nothing but the best.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full bg-cream/10 hover:bg-gold/20 flex items-center justify-center transition-colors group"
                >
                  <social.icon className="w-5 h-5 text-cream/60 group-hover:text-gold transition-colors" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg font-semibold text-cream mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-cream/60 hover:text-gold transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-lg font-semibold text-cream mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li>
                <a href="tel:+917880189700" className="flex items-start gap-3 text-cream/60 hover:text-gold transition-colors group">
                  <Phone className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                  <span className="text-sm">+91 78801 89700</span>
                </a>
              </li>
              <li>
                <a href="https://wa.me/917880189700" target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 text-cream/60 hover:text-gold transition-colors group">
                  <MessageCircle className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                  <span className="text-sm">WhatsApp Inquiry</span>
                </a>
              </li>
              <li>
                <a href="mailto:info@vistagreens.in" className="flex items-start gap-3 text-cream/60 hover:text-gold transition-colors group">
                  <Mail className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                  <span className="text-sm">info@vistagreens.in</span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-cream/60">
                  <MapPin className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Vista Greens Township,<br />Gwalior, Madhya Pradesh, India</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-cream/40 text-sm text-center md:text-left">
            © 2025 Vista Greens. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-cream/40 text-sm">
            <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-gold transition-colors">Disclaimer</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
