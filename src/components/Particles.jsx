import { useEffect, useState } from "react";

const Particles = ({ 
  type = "dots", 
  color = "#20B2A6", 
  count = 30,
  size = 1.5,
  opacity = 0.6,
  minSpeed = 15,
  maxSpeed = 20,
  minDelay = 0,
  maxDelay = 5
}) => {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    const newParticles = Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      animationDuration: `${minSpeed + Math.random() * (maxSpeed - minSpeed)}s`,
      animationDelay: `${minDelay + Math.random() * (maxDelay - minDelay)}s`,
      size: size,
      opacity: opacity
    }));
    setParticles(newParticles);
  }, [count, size, opacity, minSpeed, maxSpeed, minDelay, maxDelay]);

  // Estilos para diferentes tipos de partículas
  const particleStyles = {
    dots: "rounded-full",
    squares: "rounded-none",
    triangles: "clip-path: polygon(50% 0%, 0% 100%, 100% 100%)",
    stars: "clip-path: polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)",
    lines: "w-px",
    circles: "rounded-full",
    diamonds: "rotate-45"
  };

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className={`absolute ${type === "lines" ? "h-8" : ""}`}
          style={{
            left: particle.left,
            top: particle.top,
            width: type === "lines" ? "1px" : `${particle.size * 4}px`,
            height: type === "lines" ? "16px" : `${particle.size * 4}px`,
            backgroundColor: color,
            opacity: particle.opacity,
            animation: `slow-drift ${particle.animationDuration} ease-in-out infinite`,
            animationDelay: particle.animationDelay,
            ...(type === "triangles" && { clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)" }),
            ...(type === "stars" && { clipPath: "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)" })
          }}
        >
          {type === "triangles" || type === "stars" ? null : (
            <div className={`w-full h-full ${particleStyles[type] || particleStyles.dots}`} />
          )}
        </div>
      ))}
    </div>
  );
};

export default Particles;