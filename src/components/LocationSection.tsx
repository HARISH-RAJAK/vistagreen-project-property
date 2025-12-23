import { MapPin, GraduationCap, Stethoscope, Plane, ShoppingBag, TrendingUp } from "lucide-react";

const LocationSection = () => {
  const advantages = [
    {
      icon: GraduationCap,
      title: "Education Hub",
      description: "Close to premier schools, colleges, and universities"
    },
    {
      icon: Stethoscope,
      title: "Healthcare Access",
      description: "Near medical colleges and multi-specialty hospitals"
    },
    {
      icon: Plane,
      title: "Connectivity",
      description: "Easy access to airport, railway station & highways"
    },
    {
      icon: ShoppingBag,
      title: "Lifestyle Destinations",
      description: "Shopping malls, restaurants, and entertainment nearby"
    },
    {
      icon: TrendingUp,
      title: "High Appreciation",
      description: "Located in Gwalior's fastest-growing development zone"
    },
    {
      icon: MapPin,
      title: "Strategic Position",
      description: "Prime location with excellent future infrastructure plans"
    }
  ];

  return (
    <section id="location" className="section-padding bg-background relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl" />

      <div className="container-luxury relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <span className="text-gold text-sm font-semibold uppercase tracking-widest mb-4 block">Location Advantage</span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-6">
              Strategically Located for
              <span className="text-primary block">Maximum Value</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-10">
              Vista Greens enjoys a privileged location in one of Gwalior's most promising 
              development corridors. With excellent connectivity to key landmarks and 
              infrastructure projects on the horizon, this is where smart investors see opportunity.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {advantages.map((advantage, index) => (
                <div key={index} className="flex items-start gap-4 group">
                  <div className="w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center flex-shrink-0 group-hover:bg-gold/20 transition-colors duration-300">
                    <advantage.icon className="w-6 h-6 text-gold" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">{advantage.title}</h3>
                    <p className="text-muted-foreground text-sm">{advantage.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Map */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-elevated aspect-square">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14309.28293393438!2d78.26027504561234!3d26.28246377317378!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3976c1006efada5f%3A0xb175a4e2cee3c158!2sVista%20greens!5e1!3m2!1sen!2sin!4v1716383633816!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 w-full h-full"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;
