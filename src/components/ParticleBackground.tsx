import { useEffect, useState } from "react";
import { motion } from "motion/react";

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
}

export default function ParticleBackground() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    // Generate static particle metadata on mount to prevent mismatch in server-side render or duplicate triggers
    const list: Particle[] = Array.from({ length: 35 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100, // percentage
      y: Math.random() * 100, // percentage
      size: Math.random() * 3 + 1, // 1px to 4px
      duration: Math.random() * 20 + 15, // 15 to 35 seconds
      delay: Math.random() * -20, // Negative delay so particles are already moving on mount
    }));
    setParticles(list);
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden z-0">
      {/* Absolute ambient glowing centers */}
      <div className="absolute top-1/4 left-1/4 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-royal-purple/15 blur-[120px]" />
      <div className="absolute top-3/4 right-1/4 h-[400px] w-[400px] translate-x-1/2 translate-y-1/2 rounded-full bg-rich-violet/15 blur-[150px]" />
      <div className="absolute top-1/2 left-2/3 h-[300px] w-[300px] rounded-full bg-lavender-glow/10 blur-[100px]" />

      {/* Grid Overlay for technical VFX structure look */}
      <div 
        className="absolute inset-0 bg-[radial-gradient(rgba(109,58,239,0.04)_1px,transparent_1px)] bg-[size:32px_32px]" 
        style={{ maskImage: "radial-gradient(ellipse at center, black, transparent 80%)" }}
      />

      {/* Floating particles animated with smooth CSS transitions or simple motion divs */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-lavender-glow/20"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
          }}
          animate={{
            y: ["0vh", "-100vh"],
            x: ["0vw", `${(Math.random() - 0.5) * 10}vw`],
            opacity: [0, 0.6, 0.6, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
