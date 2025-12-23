import { 
  Building2, 
  Dumbbell, 
  Flower2,
  Award,      // Using for Badminton/Basketball as a generic sports icon
  Waves,      // For Swimming Pool
  ToyBrick,   // For Kids Play Area
  Landmark,   // For Temple
  Dog,        // For Pet Garden
} from "lucide-react";

const AmenitiesSection = () => {
  const amenities = [
    { icon: Building2, title: "Grand Clubhouse", description: "For community gatherings, celebrations, and leisure.", image: "/propertyImg/club.png" },
    { icon: Waves, title: "Swimming Pool", description: "A pristine pool for relaxation and recreation.", image: "/propertyImg/swimming.png" },
    { icon: Dumbbell, title: "Open-Air Gym", description: "State-of-the-art outdoor fitness equipment.", image: "/propertyImg/gym.png" },
    { icon: Flower2, title: "Yoga & Meditation Zone", description: "Serene spaces designed for mindfulness and wellness.", image: "/propertyImg/yogaarea.png" },
    { icon: ToyBrick, title: "Kids Play Area", description: "A safe and fun-filled zone for children.", image: "/propertyImg/kidsplay.png" },
    { icon: Award, title: "Sports Courts", description: "Including Tennis, Basketball, and Badminton courts.", image: "/propertyImg/tennis.png" },
    { icon: Dog, title: "Pet Garden", description: "A dedicated space for your furry companions to play.", image: "/propertyImg/petgarden.png" },
    { icon: Landmark, title: "On-site Temple", description: "A tranquil place for spiritual well-being within the campus.", image: "/propertyImg/temple.png" },
  ];

  return (
    <section 
      id="amenities" 
      className="section-padding relative bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/ui/bg1.png')" }}
    >
      <div className="absolute inset-0 bg-primary/90" />
      <div className="container-luxury relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-gold text-sm font-semibold uppercase tracking-widest mb-4 block">World-Class Amenities</span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-cream leading-tight mb-6">
            Living Beyond
            <span className="text-gold block">Ordinary</span>
          </h2>
          <p className="text-cream/70 text-lg">
            Every amenity at Vista Greens is crafted to enhance your lifestyle, 
            offering the perfect balance of luxury, wellness, and community.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {amenities.map((amenity, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-xl shadow-lg h-80"
            >
              <img 
                src={amenity.image} 
                alt={amenity.title} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent" />

              <div className="relative h-full flex flex-col justify-end text-left p-6 text-white">
                <div className="w-14 h-14 rounded-lg bg-gold/10 flex items-center justify-center mb-4 group-hover:bg-gold/20 transition-colors duration-300">
                  <amenity.icon className="w-7 h-7 text-gold" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-cream mb-2">{amenity.title}</h3>
                <p className="text-cream/70 text-sm leading-relaxed">{amenity.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AmenitiesSection;
