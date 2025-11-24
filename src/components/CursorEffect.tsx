import { useEffect, useState } from "react";

interface Star {
  id: number;
  x: number;
  y: number;
  opacity: number;
  size: number;
}

export const CursorEffect = () => {
  const [stars, setStars] = useState<Star[]>([]);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });

      // Create new star
      const newStar: Star = {
        id: Date.now() + Math.random(),
        x: e.clientX,
        y: e.clientY,
        opacity: 1,
        size: Math.random() * 3 + 2,
      };

      setStars((prev) => [...prev, newStar]);

      // Remove star after animation
      setTimeout(() => {
        setStars((prev) => prev.filter((star) => star.id !== newStar.id));
      }, 1000);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <>
      {/* Custom cursor */}
      <div
        className="fixed w-4 h-4 pointer-events-none z-50 transition-transform duration-100 ease-out"
        style={{
          left: `${cursorPos.x}px`,
          top: `${cursorPos.y}px`,
          transform: "translate(-50%, -50%)",
        }}
      >
        <div className="w-full h-full rounded-full bg-cosmic-orange opacity-80 cosmic-glow" />
      </div>

      {/* Star trail */}
      {stars.map((star) => (
        <div
          key={star.id}
          className="fixed pointer-events-none z-40 animate-fade-out"
          style={{
            left: `${star.x}px`,
            top: `${star.y}px`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            transform: "translate(-50%, -50%)",
            animation: "fade-out 1s ease-out forwards",
          }}
        >
          <div className="w-full h-full rounded-full bg-cosmic-orange opacity-60" />
        </div>
      ))}

      <style>{`
        @keyframes fade-out {
          0% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
          }
          100% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.3);
          }
        }
      `}</style>
    </>
  );
};
