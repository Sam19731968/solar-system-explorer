import { useEffect, useRef, useState } from "react";
import { Card } from "@/components/ui/card";

interface PlanetSectionProps {
  name: string;
  image: string;
  description: string;
  facts: {
    label: string;
    value: string;
  }[];
  color: string;
}

export const PlanetSection = ({ name, image, description, facts, color }: PlanetSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="min-h-screen flex items-center justify-center relative py-20 px-6"
    >
      {/* Background gradient overlay */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          background: `radial-gradient(circle at center, ${color} 0%, transparent 70%)`,
        }}
      />

      <div
        className={`container mx-auto grid md:grid-cols-2 gap-12 items-center transition-all duration-1000 perspective-container ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
        }`}
      >
        {/* Planet image */}
        <div className="relative animate-float group" style={{ perspective: "800px" }}>
          <div className="absolute inset-0 blur-3xl opacity-40" style={{ background: color }} />
          <img
            src={image}
            alt={name}
            className="relative rounded-2xl w-full h-auto shadow-2xl animate-glow-pulse transition-transform duration-500 group-hover:scale-105"
            style={{ 
              boxShadow: `0 0 60px ${color}`,
              transform: "rotateY(-5deg) rotateX(2deg)",
            }}
          />
        </div>

        {/* Planet info */}
        <div className="space-y-6">
          <h2
            className="text-5xl md:text-6xl font-space font-normal tracking-[0.2em] uppercase mb-4"
            style={{ color: color }}
          >
            {name}
          </h2>
          
          <p className="text-lg font-body font-light tracking-wide text-muted-foreground leading-relaxed">
            {description}
          </p>

          <div className="grid gap-4 mt-8">
            {facts.map((fact, index) => (
              <Card
                key={index}
                className="bg-card/50 backdrop-blur-sm border-border/50 p-4 hover:bg-card/70 transition-all duration-300"
              >
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground font-medium">{fact.label}</span>
                  <span className="font-bold text-foreground">{fact.value}</span>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
