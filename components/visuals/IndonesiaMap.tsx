"use client";

import { motion } from "framer-motion";
import { EASE_OUT } from "@/lib/animations";

const MINING_DOTS = [
  { x: 260, y: 82, label: "East Kalimantan", delay: 0 },
  { x: 235, y: 105, label: "South Kalimantan", delay: 0.3 },
  { x: 320, y: 78, label: "Central Sulawesi", delay: 0.6 },
  { x: 330, y: 100, label: "SE Sulawesi", delay: 0.9 },
  { x: 430, y: 90, label: "Papua", delay: 1.2 },
];

export default function IndonesiaMap() {
  return (
    <svg
      viewBox="0 0 500 200"
      className="w-full h-auto"
      preserveAspectRatio="xMidYMid meet"
    >
      {/* Simplified Indonesia archipelago outline */}
      <motion.g
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.6 }}
      >
        {/* Sumatra */}
        <path
          d="M60,75 L75,55 L90,50 L95,60 L85,85 L75,105 L60,115 L50,100 Z"
          fill="none"
          stroke="var(--accent-navy)"
          strokeWidth="1"
          opacity="0.2"
        />
        {/* Java */}
        <path
          d="M115,125 L145,120 L180,118 L210,122 L220,128 L200,132 L160,130 L120,130 Z"
          fill="none"
          stroke="var(--accent-navy)"
          strokeWidth="1"
          opacity="0.2"
        />
        {/* Kalimantan (Borneo) */}
        <path
          d="M190,55 L210,45 L240,40 L265,50 L275,70 L270,95 L255,110 L235,115 L215,105 L200,85 L190,70 Z"
          fill="none"
          stroke="var(--accent-navy)"
          strokeWidth="1"
          opacity="0.2"
        />
        {/* Sulawesi */}
        <path
          d="M305,55 L315,50 L325,55 L330,70 L325,85 L335,95 L330,110 L320,105 L315,90 L305,80 L300,65 Z"
          fill="none"
          stroke="var(--accent-navy)"
          strokeWidth="1"
          opacity="0.2"
        />
        {/* Papua */}
        <path
          d="M400,60 L420,55 L445,58 L460,70 L450,85 L435,100 L415,105 L400,95 L395,75 Z"
          fill="none"
          stroke="var(--accent-navy)"
          strokeWidth="1"
          opacity="0.2"
        />
        {/* Small islands — Bali, NTB, NTT */}
        <ellipse cx="230" cy="135" rx="6" ry="3" fill="none" stroke="var(--accent-navy)" strokeWidth="0.8" opacity="0.15" />
        <ellipse cx="250" cy="137" rx="8" ry="3" fill="none" stroke="var(--accent-navy)" strokeWidth="0.8" opacity="0.15" />
        <ellipse cx="275" cy="138" rx="10" ry="3" fill="none" stroke="var(--accent-navy)" strokeWidth="0.8" opacity="0.15" />
        {/* Maluku */}
        <ellipse cx="370" cy="85" rx="8" ry="12" fill="none" stroke="var(--accent-navy)" strokeWidth="0.8" opacity="0.15" />
      </motion.g>

      {/* Connection lines between mining dots */}
      {MINING_DOTS.slice(0, -1).map((dot, i) => {
        const next = MINING_DOTS[i + 1];
        return (
          <motion.line
            key={`conn-${i}`}
            x1={dot.x}
            y1={dot.y}
            x2={next.x}
            y2={next.y}
            stroke="var(--accent-gold)"
            strokeWidth="0.8"
            opacity="0.25"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{
              duration: 0.5,
              ease: EASE_OUT,
              delay: 1.6 + i * 0.2,
            }}
          />
        );
      })}

      {/* Mining location dots */}
      {MINING_DOTS.map((dot, i) => (
        <motion.g
          key={i}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 0.4,
            ease: EASE_OUT,
            delay: 1.2 + dot.delay,
          }}
          style={{ transformOrigin: `${dot.x}px ${dot.y}px` }}
        >
          {/* Glow ring */}
          <motion.circle
            cx={dot.x}
            cy={dot.y}
            r="8"
            fill="var(--accent-gold)"
            opacity="0.15"
            animate={{ r: [8, 12, 8], opacity: [0.15, 0.05, 0.15] }}
            transition={{
              duration: 2.5 + i * 0.3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2 + dot.delay,
            }}
          />
          {/* Dot */}
          <circle
            cx={dot.x}
            cy={dot.y}
            r="4"
            fill="var(--accent-gold)"
          />
        </motion.g>
      ))}
    </svg>
  );
}
