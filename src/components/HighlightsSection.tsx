import { useEffect, useState, useRef } from "react";
import { MapPin, Home, Maximize, BarChart3, IndianRupee } from "lucide-react";

interface StatCardProps {
  icon: React.ElementType;
  value: string;
  suffix?: string;
  label: string;
  delay: number;
}

const StatCard = ({ icon: Icon, value, suffix = "", label, delay }: StatCardProps) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const numericValue = parseInt(value.replace(/[^0-9]/g, ""));

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const timer = setTimeout(() => {
      const duration = 2000;
      const steps = 60;
      const increment = numericValue / steps;
      let current = 0;

      const interval = setInterval(() => {
        current += increment;
        if (current >= numericValue) {
          setCount(numericValue);
          clearInterval(interval);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);

      return () => clearInterval(interval);
    }, delay);

    return () => clearTimeout(timer);
  }, [isVisible, numericValue, delay]);

  return (
    <div
      ref={ref}
      className="luxury-card text-center group"
    >
      <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gold/10 flex items-center justify-center group-hover:bg-gold/20 transition-colors duration-300">
        <Icon className="w-8 h-8 text-gold" />
      </div>
      <p className="font-serif text-4xl md:text-5xl font-bold text-primary mb-2 break-words">
        {isVisible ? count : 0}{suffix}
      </p>
      <p className="text-muted-foreground uppercase tracking-wider text-sm">{label}</p>
    </div>
  );
};

const HighlightsSection = () => {
  const stats = [
    { icon: MapPin, value: "640000", suffix: " sq.ft", label: "Total Area" },
    { icon: Home, value: "250", suffix: "+", label: "Residential Plots" },
    { icon: Maximize, value: "750000", suffix: "+ sq.ft", label: "Phase-2 Coming Soon" },
    { icon: BarChart3, value: "9", suffix: "", label: "Gardens & Amenities" },
    { icon: IndianRupee, value: "100", suffix: "+ Cr", label: "Projected Sales" },
  ];

  return (
    <section id="highlights" className="section-padding bg-muted relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-0 w-full h-full" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, hsl(var(--primary) / 0.1) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="container-luxury relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-gold text-sm font-semibold uppercase tracking-widest mb-4 block">Project Highlights</span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-6">
            Numbers That Speak
            <span className="text-primary block">Excellence</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Vista Greens is designed to set new benchmarks in plotted development, 
            offering unmatched scale, quality, and investment potential.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {stats.map((stat, index) => (
            <StatCard
              key={index}
              icon={stat.icon}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              delay={index * 100}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default HighlightsSection;