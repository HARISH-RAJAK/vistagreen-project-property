import { Button } from "@/components/ui/button";
import { Phone, MessageCircle, Calendar, ArrowRight } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import BookVisitForm from "@/components/BookVisitForm";

const CTASection = () => {
  return (
    <section className="section-padding bg-primary relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, hsl(var(--gold)) 1px, transparent 0)`,
          backgroundSize: '60px 60px'
        }} />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-gold/5 rounded-full blur-2xl" />

      <div className="container-luxury relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-gold text-sm font-semibold uppercase tracking-widest mb-4 block">Start Your Journey</span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-cream leading-tight mb-6">
            Own a Piece of
            <span className="text-gold block">Gwalior's Future</span>
          </h2>
          <p className="text-cream/70 text-lg md:text-xl max-w-2xl mx-auto mb-10">
            Secure your premium plot today and become part of an exclusive community 
            that's shaping the future of modern living in Gwalior.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <a href="tel:+917880189700">
              <Button variant="gold" size="xl" className="group w-full sm:w-auto">
                <Phone className="w-5 h-5" />
                Call Now
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </a>
            <a href="https://wa.me/917880189700" target="_blank" rel="noopener noreferrer">
              <Button variant="goldOutline" size="xl" className="w-full sm:w-auto">
                <MessageCircle className="w-5 h-5" />
                WhatsApp Inquiry
              </Button>
            </a>
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="heroSecondary" size="xl" className="w-full sm:w-auto">
                  <Calendar className="w-5 h-5" />
                  Schedule Site Visit
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle className="font-serif text-2xl text-primary">Schedule a Site Visit</DialogTitle>
                </DialogHeader>
                <BookVisitForm />
              </DialogContent>
            </Dialog>
          </div>

          {/* Contact Info */}
          <div className="flex flex-wrap items-center justify-center gap-8 pt-8 border-t border-cream/20">
            <a href="tel:+917880189700" className="flex items-center gap-2 text-cream hover:text-gold transition-colors">
              <Phone className="w-5 h-5 text-gold" />
              <span className="font-medium">+91 78801 89700</span>
            </a>
            <a href="mailto:info@vistagreens.in" className="flex items-center gap-2 text-cream hover:text-gold transition-colors">
              <span className="text-gold">@</span>
              <span className="font-medium">info@vistagreens.in</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
