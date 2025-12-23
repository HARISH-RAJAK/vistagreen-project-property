import { useState } from "react";
import { Phone, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import BookVisitForm from "@/components/BookVisitForm";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: "#about", label: "About" },
    { href: "#highlights", label: "Highlights" },
    { href: "#amenities", label: "Amenities" },
    { href: "#location", label: "Location" },
    { href: "#gallery", label: "Gallery" },
    { href: "#testimonials", label: "Testimonials" },
  ];

  return (
    <Dialog>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-primary/95 backdrop-blur-md border-b border-gold/20">
        <div className="container-luxury">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <a href="#" className="flex items-center gap-3">
              <img src="/logo.png" alt="Vista Greens" className="h-14" />
              <div className="flex flex-col">
                <span className="font-serif text-xl font-bold text-cream tracking-wide">
                  Vista Greens
                </span>
                <span className="text-xs text-gold tracking-widest uppercase">
                  Badagaon,Gwalior
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-cream/80 hover:text-gold transition-colors duration-300 text-sm font-medium tracking-wide uppercase"
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden lg:flex items-center gap-4">
              <a
                href="tel:+917880189700"
                className="flex items-center gap-2 text-gold hover:text-gold-light transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span className="text-sm font-medium">+91 78801 89700</span>
              </a>
              <DialogTrigger asChild>
                <Button variant="gold" size="default">
                  Book Site Visit
                </Button>
              </DialogTrigger>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden text-cream p-2"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isOpen && (
            <div className="lg:hidden py-6 border-t border-gold/20 animate-fade-in">
              <div className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="text-cream/80 hover:text-gold transition-colors duration-300 text-base font-medium py-2"
                    onClick={() => setIsOpen(false)}
                  >
                    {link.label}
                  </a>
                ))}
                <div className="pt-4 border-t border-gold/20 mt-2">
                  <a
                    href="tel:+917880189700"
                    className="flex items-center gap-2 text-gold mb-4"
                  >
                    <Phone className="w-4 h-4" />
                    <span className="font-medium">+91 78801 89700</span>
                  </a>
                  <DialogTrigger asChild>
                    <Button
                      variant="gold"
                      className="w-full"
                      onClick={() => setIsOpen(false)}
                    >
                      Book Site Visit
                    </Button>
                  </DialogTrigger>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl text-primary">
            Schedule a Site Visit
          </DialogTitle>
        </DialogHeader>
        <BookVisitForm />
      </DialogContent>
    </Dialog>
  );
};

export default Navbar;
