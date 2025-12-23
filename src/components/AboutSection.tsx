import { Leaf, Building, TrendingUp, Users } from "lucide-react";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";

const AboutSection = () => {
  const features = [
    {
      icon: Leaf,
      title: "Sustainable Living",
      description: "Underground power supply, nine distinct gardens, and nine exclusive amenities."
    },
    {
      icon: Building,
      title: "Strategic Location",
      description: "Next to the upcoming 95-bigha Gulab Garden, with Devraj Medical College in walking distance. Proximity to top schools makes it a prime choice for families."
    },
    {
      icon: TrendingUp,
      title: "Investment Value",
      description: "A community that stands as the best investment for both investors and end-users."
    },
    {
      icon: Users,
      title: "Community Focus",
      description: "Designed for families seeking a harmonious blend of privacy and community."
    }
  ];

  return (
    <section id="about" className="section-padding bg-primary relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2" />

      <div className="container-luxury relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="stagger-children">
            <span className="text-gold text-sm font-semibold uppercase tracking-widest mb-4 block">About Vista Greens</span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-cream leading-tight mb-6">
              Not Just an Address—
              <span className="text-gold block">A Bold New Chapter</span>
            </h2>
            <p className="text-cream/80 text-lg leading-relaxed mb-6">
              Nestled beside the upcoming 95-bigha Gulab Garden, this premium township offers the perfect blend of nature and convenience. With Devraj Super Speciality Hospital and top schools just a short walk away, it's a location that truly caters to your family's needs.
            </p>
            <p className="text-cream/80 leading-relaxed mb-8">
              Every plot at Vista Greens has been thoughtfully designed to offer Vastu-compliant orientations, 
              ensuring harmony and prosperity. Featuring underground power supply, nine distinct gardens, and nine exclusive amenities, we are creating a community that stands as the best investment for both investors and end-users.
            </p>

            {/* Feature Icons */}
            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start gap-4 group">
                  <div className="w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center flex-shrink-0 group-hover:bg-gold/20 transition-colors duration-300">
                    <feature.icon className="w-6 h-6 text-gold transition-colors duration-300" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-cream mb-1">{feature.title}</h3>
                    <p className="text-cream/70 text-sm">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Visual Element */}
          <div className="relative">
            <Dialog>
              <DialogTrigger asChild>
                <div className="cursor-pointer">
                  <img src="/propertyImg/map/m1.png" alt="Vista Greens Location Map" className="rounded-lg shadow-lg"/>
                </div>
              </DialogTrigger>
              <DialogContent className="max-w-4xl p-0">
                <img src="/propertyImg/map/m1.png" alt="Vista Greens Location Map" className="w-full h-full object-contain rounded-lg"/>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
