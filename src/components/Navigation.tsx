import { useState, useEffect } from "react";

const planets = ["Mercury", "Venus", "Earth", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune"];

export const Navigation = () => {
  const [activeSection, setActiveSection] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 2;
      const sections = document.querySelectorAll("section[data-planet]");

      sections.forEach((section, index) => {
        const element = section as HTMLElement;
        const top = element.offsetTop;
        const height = element.offsetHeight;

        if (scrollPosition >= top && scrollPosition < top + height) {
          setActiveSection(index);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToPlanet = (index: number) => {
    const section = document.querySelector(`section[data-planet="${planets[index]}"]`);
    section?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="fixed right-8 top-1/2 -translate-y-1/2 z-40 space-y-3">
      {planets.map((planet, index) => (
        <button
          key={planet}
          onClick={() => scrollToPlanet(index)}
          className="group flex items-center gap-3"
          aria-label={`Navigate to ${planet}`}
        >
          <span
            className={`text-xs font-medium transition-all duration-300 ${
              activeSection === index
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0"
            }`}
          >
            {planet}
          </span>
          <div
            className={`w-3 h-3 rounded-full border-2 border-cosmic-orange transition-all duration-300 ${
              activeSection === index
                ? "bg-cosmic-orange cosmic-glow scale-125"
                : "bg-transparent group-hover:bg-cosmic-orange/50"
            }`}
          />
        </button>
      ))}
    </nav>
  );
};
