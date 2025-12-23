import { Button } from "@/components/ui/button";
import { ArrowRight, Download, MapPin } from "lucide-react";
import heroImage from "@/assets/hero-township.jpg";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import BookVisitForm from "@/components/BookVisitForm";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Vista Greens Premium Township Aerial View"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/60 to-primary/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/40 to-transparent" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-1/4 right-10 w-64 h-64 bg-gold/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-1/4 left-10 w-48 h-48 bg-gold/5 rounded-full blur-2xl animate-float" style={{ animationDelay: "2s" }} />

      {/* Content */}
      <div className="relative z-10 container-luxury text-center pt-20">
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <br />
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gold/20 backdrop-blur-sm rounded-full border border-gold/30 mb-8 animate-fade-in">
            <MapPin className="w-4 h-4 text-gold" />
            <span className="text-cream text-sm font-medium tracking-wide">Premium Plots in Gwalior</span>
          </div>

          {/* Main Heading */}
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-cream leading-tight mb-6 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            Vista Greens
            <span className="block text-gold mt-2">A New Chapter in Gwalior</span>
          </h1>

          {/* Subheading */}
          <p className="text-cream/80 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in" style={{ animationDelay: "0.4s" }}>
            Premium residential plots in Gwalior's most promising real estate destination. 
            Where modern living meets timeless elegance.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in" style={{ animationDelay: "0.6s" }}>
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="hero" size="xl" className="group">
                  Book a Site Visit
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle className="font-serif text-2xl text-primary">Schedule a Site Visit</DialogTitle>
                </DialogHeader>
                <BookVisitForm />
              </DialogContent>
            </Dialog>
            <Button variant="heroSecondary" size="xl" className="group">
              <Download className="w-5 h-5" />
              Download Brochure
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap items-center justify-center gap-8 mt-16 pt-8 border-t border-cream/20 animate-fade-in" style={{ animationDelay: "0.8s" }}>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-serif font-bold text-gold">22</p>
              <p className="text-cream/60 text-sm uppercase tracking-wider">Bigha Township</p>
            </div>
            <div className="w-px h-12 bg-cream/20 hidden sm:block" />
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-serif font-bold text-gold">250+</p>
              <p className="text-cream/60 text-sm uppercase tracking-wider">Premium Plots</p>
            </div>
            <div className="w-px h-12 bg-cream/20 hidden sm:block" />
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-serif font-bold text-gold">100+</p>
              <p className="text-cream/60 text-sm uppercase tracking-wider">Cr Projected Value</p>
            </div>
          </div>
          <br /><br />
        </div>
      </div>

      {/* Scroll Indicator */}
    </section>
  );
};

export default HeroSection;
