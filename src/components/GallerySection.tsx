import { useState } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

const GallerySection = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const galleryImages = [
    { src: "/propertyImg/club.png", alt: "Luxury Clubhouse", category: "Amenities" },
    { src: "/propertyImg/swimming.png", alt: "Swimming Pool", category: "Recreation" },
    { src: "/propertyImg/gym.png", alt: "Open-Air Gym", category: "Wellness" },
    { src: "/propertyImg/kidsplay.png", alt: "Kids Play Area", category: "Family" },
    { src: "/propertyImg/temple.png", alt: "On-Site Temple", category: "Spiritual" },
    { src: "/propertyImg/petgarden.png", alt: "Pet Garden", category: "Lifestyle" },
    { src: "/propertyImg/yogaarea.png", alt: "Yoga & Meditation Area", category: "Wellness" },
  ];

  return (
    <section id="gallery" className="section-padding bg-muted relative">
      <div className="container-luxury">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-gold text-sm font-semibold uppercase tracking-widest mb-4 block">Visual Journey</span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-6">
            Glimpses of
            <span className="text-primary block">Luxury Living</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Explore the beauty and elegance of Vista Greens through our curated gallery. 
            Every corner speaks of thoughtful design and premium quality.
          </p>
        </div>

        {/* Gallery Grid - Hidden on mobile */}
        <div className="hidden md:grid md:grid-cols-4 gap-4 md:gap-6">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className={`group relative overflow-hidden rounded-xl cursor-pointer ${
                index === 0 ? "md:col-span-2 md:row-span-2" : ""
              }`}
              onClick={() => setSelectedImage(image.src)}
            >
              <div className={`${index === 0 ? "aspect-square" : "aspect-[4/3]"}`}>
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
                  <span className="text-gold text-xs uppercase tracking-wider mb-1 block">{image.category}</span>
                  <h3 className="text-cream font-serif text-lg md:text-xl font-semibold">{image.alt}</h3>
                </div>
              </div>
              {/* Gold Border on Hover */}
              <div className="absolute inset-0 border-2 border-gold/0 group-hover:border-gold/50 rounded-xl transition-colors duration-500" />
            </div>
          ))}
        </div>

        {/* Visit Gallery Button */}
        <div className="mt-12 text-center">
            <Button asChild size="lg" variant="outline" className="font-serif text-lg tracking-wider border-gold text-gold hover:bg-gold/10 hover:text-gold">
                <a href="/gallery">Visit Gallery</a>
            </Button>
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-primary/95 flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-6 right-6 text-cream hover:text-gold transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X className="w-8 h-8" />
          </button>
          <img
            src={selectedImage}
            alt="Gallery fullscreen"
            className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
};

export default GallerySection;
