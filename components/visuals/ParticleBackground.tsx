"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";

interface Particle {
  id: number;
  x: number;
  size: number;
  color: string;
  opacity: number;
  duration: number;
  delay: number;
}

const COLORS = [
  "var(--accent-gold)",
  "var(--accent-terracotta)",
  "var(--accent-blue)",
  "var(--accent-gold-bright)",
  "var(--accent-terracotta-soft)",
];

export default function ParticleBackground() {
  const particles = useMemo<Particle[]>(() => {
    return Array.from({ length: 18 }, (_, i) => ({
      id: i,
      x: (i * 5.8 + 3) % 100,
      size: 2 + (i % 3) * 1.5,
      color: COLORS[i % COLORS.length],
      opacity: 0.15 + (i % 4) * 0.03,
      duration: 12 + (i % 5) * 4,
      delay: (i * 0.7) % 5,
    }));
  }, []);

  return (
    <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
          }}
          initial={{ bottom: "-5%", opacity: 0 }}
          animate={{
            bottom: "105%",
            opacity: [0, p.opacity, p.opacity, 0],
          }}
          transition={{
            duration: p.duration,
            delay: 4 + p.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}
