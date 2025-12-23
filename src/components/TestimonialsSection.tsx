import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Quote, PlusCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import TestimonialForm from "@/components/TestimonialForm";

// Define the Testimonial interface
interface Testimonial {
  id: number;
  name: string;
  role: string;
  location: string;
  content: string;
  date: string;
}

const TestimonialsSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTestimonials = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("/testimonial.php");
      if (!response.ok) {
        throw new Error("Failed to fetch testimonials.");
      }
      const data = await response.json();
      setTestimonials(data);
    } catch (error: any) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTestimonials();
  }, []);

  useEffect(() => {
    if (testimonials.length > 1) {
      const interval = setInterval(() => {
        setActiveIndex((prev) => (prev + 1) % testimonials.length);
      }, 6000);
      return () => clearInterval(interval);
    }
  }, [testimonials.length]);

  const goToPrev = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <Dialog>
      <section id="testimonials" className="section-padding bg-background relative overflow-hidden">
        <div className="absolute top-0 left-0 w-64 h-64 bg-gold/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

        <div className="container-luxury relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-gold text-sm font-semibold uppercase tracking-widest mb-4 block">Testimonials</span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-6">
              Trusted by
              <span className="text-primary block">Discerning Investors</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Hear from our valued investors and future residents about their Vista Greens experience.
            </p>
          </div>

          <div className="max-w-4xl mx-auto relative">
            {loading ? (
              <div className="text-center p-12">Loading testimonials...</div>
            ) : error ? (
              <div className="text-center p-12 text-red-500">Error: {error}</div>
            ) : testimonials.length > 0 ? (
              <>
                <div className="relative bg-card rounded-2xl p-8 md:p-12 shadow-elevated border border-border min-h-[300px]">
                  <div className="absolute -top-6 left-8 w-12 h-12 rounded-full bg-gold flex items-center justify-center">
                    <Quote className="w-6 h-6 text-primary" />
                  </div>
                  <div className="mt-4">
                    <p className="text-foreground text-lg md:text-xl leading-relaxed mb-8 italic">
                      \"{testimonials[activeIndex].content}\"
                    </p>
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="font-serif text-xl font-bold text-primary">
                          {testimonials[activeIndex].name.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">{testimonials[activeIndex].name}</p>
                        <p className="text-muted-foreground text-sm">{testimonials[activeIndex].role}</p>
                        <p className="text-gold text-xs">{testimonials[activeIndex].location}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Navigation (only show if more than one testimonial) */}
                {testimonials.length > 1 && (
                    <div className="flex items-center justify-center gap-4 mt-8">
                    <button
                        onClick={goToPrev}
                        className="w-12 h-12 rounded-full border border-border bg-card hover:bg-gold/10 hover:border-gold transition-colors flex items-center justify-center"
                        aria-label="Previous testimonial"
                    >
                        <ChevronLeft className="w-5 h-5 text-foreground" />
                    </button>
                    
                    <div className="flex gap-2">
                        {testimonials.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setActiveIndex(index)}
                            className={`w-2 h-2 rounded-full transition-all duration-300 ${
                            index === activeIndex ? "w-8 bg-gold" : "bg-border hover:bg-gold/50"
                            }`}
                            aria-label={`Go to testimonial ${index + 1}`}
                        />
                        ))}
                    </div>

                    <button
                        onClick={goToNext}
                        className="w-12 h-12 rounded-full border border-border bg-card hover:bg-gold/10 hover:border-gold transition-colors flex items-center justify-center"
                        aria-label="Next testimonial"
                    >
                        <ChevronRight className="w-5 h-5 text-foreground" />
                    </button>
                    </div>
                )}
              </>
            ) : (
              <div className="text-center p-12 bg-card rounded-2xl">
                <p className="text-muted-foreground">No testimonials yet. Be the first to share your experience!</p>
              </div>
            )}
          </div>

          <div className="text-center mt-16">
            <DialogTrigger asChild>
              <Button variant="outline" className="group">
                <PlusCircle className="w-5 h-5 mr-2" />
                Share Your Experience
              </Button>
            </DialogTrigger>
          </div>
        </div>
      </section>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl text-primary">
            Share Your Testimonial
          </DialogTitle>
           <DialogDescription>
            We'd love to hear about your experience with Vista Greens. Please fill out the form below.
          </DialogDescription>
        </DialogHeader>
        <TestimonialForm />
      </DialogContent>
    </Dialog>
  );
};

export default TestimonialsSection;
