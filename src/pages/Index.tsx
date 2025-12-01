import { CursorEffect } from "@/components/CursorEffect";
import { StarField } from "@/components/StarField";
import { PlanetSection } from "@/components/PlanetSection";
import { Navigation } from "@/components/Navigation";
import heroBackground from "@/assets/hero-background.jpg";
import mercury from "@/assets/mercury.jpg";
import venus from "@/assets/venus.jpg";
import earth from "@/assets/earth.jpg";
import mars from "@/assets/mars.jpg";
import jupiter from "@/assets/jupiter.jpg";
import saturn from "@/assets/saturn.jpg";
import uranus from "@/assets/uranus.jpg";
import neptune from "@/assets/neptune.jpg";

const planetsData = [
  {
    name: "Mercury",
    image: mercury,
    description: "The smallest planet in our solar system and closest to the Sun, Mercury is a world of extremes with scorching days and freezing nights.",
    facts: [
      { label: "Distance from Sun", value: "58M km" },
      { label: "Diameter", value: "4,879 km" },
      { label: "Day Length", value: "59 Earth days" },
      { label: "Year Length", value: "88 Earth days" },
    ],
    color: "#9ca3af",
  },
  {
    name: "Venus",
    image: venus,
    description: "Often called Earth's twin, Venus is the hottest planet in our solar system due to its thick atmosphere that traps heat in a runaway greenhouse effect.",
    facts: [
      { label: "Distance from Sun", value: "108M km" },
      { label: "Diameter", value: "12,104 km" },
      { label: "Day Length", value: "243 Earth days" },
      { label: "Year Length", value: "225 Earth days" },
    ],
    color: "#fbbf24",
  },
  {
    name: "Earth",
    image: earth,
    description: "Our home planet is the only world known to harbor life. Earth's atmosphere and liquid water make it a unique oasis in the solar system.",
    facts: [
      { label: "Distance from Sun", value: "150M km" },
      { label: "Diameter", value: "12,742 km" },
      { label: "Day Length", value: "24 hours" },
      { label: "Year Length", value: "365.25 days" },
    ],
    color: "#3b82f6",
  },
  {
    name: "Mars",
    image: mars,
    description: "The Red Planet gets its color from iron oxide in its soil. Mars has the largest volcano and deepest canyon in the solar system.",
    facts: [
      { label: "Distance from Sun", value: "228M km" },
      { label: "Diameter", value: "6,779 km" },
      { label: "Day Length", value: "24.6 hours" },
      { label: "Year Length", value: "687 Earth days" },
    ],
    color: "#ef4444",
  },
  {
    name: "Jupiter",
    image: jupiter,
    description: "The largest planet in our solar system, Jupiter is a massive gas giant with a powerful magnetic field and dozens of moons.",
    facts: [
      { label: "Distance from Sun", value: "778M km" },
      { label: "Diameter", value: "139,820 km" },
      { label: "Day Length", value: "9.9 hours" },
      { label: "Year Length", value: "12 Earth years" },
    ],
    color: "#d97706",
  },
  {
    name: "Saturn",
    image: saturn,
    description: "Famous for its spectacular ring system, Saturn is a gas giant adorned with thousands of beautiful ringlets made of ice and rock.",
    facts: [
      { label: "Distance from Sun", value: "1.4B km" },
      { label: "Diameter", value: "116,460 km" },
      { label: "Day Length", value: "10.7 hours" },
      { label: "Year Length", value: "29 Earth years" },
    ],
    color: "#eab308",
  },
  {
    name: "Uranus",
    image: uranus,
    description: "This ice giant rotates on its side, making it unique among the planets. Its blue-green color comes from methane in its atmosphere.",
    facts: [
      { label: "Distance from Sun", value: "2.9B km" },
      { label: "Diameter", value: "50,724 km" },
      { label: "Day Length", value: "17.2 hours" },
      { label: "Year Length", value: "84 Earth years" },
    ],
    color: "#06b6d4",
  },
  {
    name: "Neptune",
    image: neptune,
    description: "The most distant planet from the Sun, Neptune is a dynamic world with the fastest winds in the solar system and a striking deep blue appearance.",
    facts: [
      { label: "Distance from Sun", value: "4.5B km" },
      { label: "Diameter", value: "49,244 km" },
      { label: "Day Length", value: "16 hours" },
      { label: "Year Length", value: "165 Earth years" },
    ],
    color: "#2563eb",
  },
];

const Index = () => {
  return (
    <div className="relative min-h-screen bg-background">
      <StarField />
      <CursorEffect />
      <Navigation />

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-60"
          style={{ backgroundImage: `url(${heroBackground})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background" />
        
        <div className="container mx-auto px-6 relative z-10 text-center perspective-container">
          <h1 className="text-6xl md:text-8xl font-space font-normal tracking-[0.3em] uppercase mb-6 text-foreground animate-fade-in drop-shadow-[0_0_30px_rgba(255,255,255,0.3)]">
            Solar System
          </h1>
          <p className="text-xl md:text-2xl font-body font-light tracking-wider text-muted-foreground max-w-2xl mx-auto mb-12 animate-fade-in">
            Journey through the cosmic neighborhood and explore the magnificent worlds that orbit our Sun
          </p>
          <div className="animate-bounce">
            <svg
              className="w-8 h-8 mx-auto text-cosmic-orange"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </section>

      {/* Planet Sections */}
      {planetsData.map((planet, index) => (
        <div key={planet.name} data-planet={planet.name}>
          <PlanetSection {...planet} />
        </div>
      ))}

      {/* Footer */}
      <footer className="relative py-12 text-center border-t border-border/50">
        <div className="container mx-auto px-6">
          <p className="text-muted-foreground">
            Explore the wonders of our cosmic neighborhood
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
