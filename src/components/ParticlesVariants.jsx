// components/ParticlesVariants.jsx
import Particles from "@/components/Particles";

export const GreenDots = () => (
  <Particles 
    type="dots" 
    color="#20B2A6" 
    count={30}
    size={1.5}
    opacity={0.6}
  />
);

export const BlueStars = () => (
  <Particles 
    type="stars" 
    color="#4F46E5" 
    count={15}
    size={2}
    opacity={0.4}
  />
);

export const GoldTriangles = () => (
  <Particles 
    type="triangles" 
    color="#F59E0B" 
    count={20}
    size={2}
    opacity={0.5}
    minSpeed={20}
    maxSpeed={30}
  />
);

export const PurpleSquares = () => (
  <Particles 
    type="squares" 
    color="#8B5CF6" 
    count={25}
    size={1}
    opacity={0.3}
  />
);

export const RedLines = () => (
  <Particles 
    type="lines" 
    color="#EF4444" 
    count={20}
    size={1}
    opacity={0.4}
    minSpeed={25}
    maxSpeed={35}
  />
);

export const CyanCircles = () => (
  <Particles 
    type="circles" 
    color="#06B6D4" 
    count={40}
    size={0.8}
    opacity={0.2}
  />
);

export const WhiteDiamonds = () => (
  <Particles 
    type="diamonds" 
    color="#FFFFFF" 
    count={15}
    size={2}
    opacity={0.1}
  />
);

// Componente compuesto con múltiples capas
export const MultiLayerParticles = () => (
  <>
    <Particles type="dots" color="#20B2A6" count={20} size={1} opacity={0.1} />
    <Particles type="stars" color="#4F46E5" count={10} size={3} opacity={0.2} />
    <Particles type="triangles" color="#F59E0B" count={15} size={2} opacity={0.15} />
  </>
);