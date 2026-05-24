"use client";

import { motion } from "framer-motion";
import { EASE_OUT } from "@/lib/animations";

interface FormatNode {
  label: string;
  desc: string;
  iconPath: string;
  angle: number;
}

const FORMATS: FormatNode[] = [
  {
    label: "Buku Fisik",
    desc: "Print-on-demand. Bacaan fisik.",
    iconPath: "M4,2 L4,18 L18,18 L18,2 Z M7,6 L15,6 M7,9 L15,9 M7,12 L13,12",
    angle: 0,
  },
  {
    label: "Ebook",
    desc: "PDF terstruktur. Mobile & desktop.",
    iconPath: "M5,2 L5,18 L17,18 L17,2 Z M8,6 L14,6 M8,9 L14,9 M8,14 L11,14",
    angle: 51.4,
  },
  {
    label: "Buku Interaktif",
    desc: "HTML interaktif. Simulator.",
    iconPath: "M4,3 L18,3 L18,17 L4,17 Z M8,10 L10,8 L12,12 L14,7",
    angle: 102.8,
  },
  {
    label: "Audiobook",
    desc: "Belajar sambil komuting.",
    iconPath: "M6,7 Q6,3 11,3 Q16,3 16,7 M6,7 L6,14 Q6,17 9,17 M16,7 L16,14 Q16,17 13,17 M9,17 L13,17",
    angle: 154.3,
  },
  {
    label: "Video Course",
    desc: "Cohort-based. Terstruktur.",
    iconPath: "M3,5 L19,5 L19,15 L3,15 Z M3,5 L11,10 L19,5 M7,18 L15,18",
    angle: 205.7,
  },
  {
    label: "Video Tutorial",
    desc: "Short-form. On-demand.",
    iconPath: "M4,4 L18,4 L18,16 L4,16 Z M9,8 L9,12 L14,10 Z",
    angle: 257.1,
  },
  {
    label: "Mining Apps",
    desc: "Kalkulator, reference.",
    iconPath: "M7,2 L15,2 L16,3 L16,18 L6,18 L6,3 Z M9,5 L13,5 M8,8 L14,8 M8,11 L11,11 M8,14 L14,14",
    angle: 308.6,
  },
];

const CENTER = { x: 250, y: 220 };
const RADIUS = 165;

export default function PortalConstellation() {
  return (
    <div className="w-full flex justify-center">
      <svg
        viewBox="0 0 500 440"
        className="w-full max-w-[560px] h-auto"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Subtle circuit background */}
        <g opacity="0.03">
          {Array.from({ length: 8 }, (_, i) => (
            <line
              key={`circuit-h-${i}`}
              x1="0"
              y1={50 + i * 50}
              x2="500"
              y2={50 + i * 50}
              stroke="var(--accent-blue-soft)"
              strokeWidth="0.5"
            />
          ))}
          {Array.from({ length: 10 }, (_, i) => (
            <line
              key={`circuit-v-${i}`}
              x1={50 + i * 50}
              y1="0"
              x2={50 + i * 50}
              y2="440"
              stroke="var(--accent-blue-soft)"
              strokeWidth="0.5"
            />
          ))}
        </g>

        {/* Lines from center to each format */}
        {FORMATS.map((f, i) => {
          const rad = (f.angle - 90) * (Math.PI / 180);
          const ex = CENTER.x + Math.cos(rad) * RADIUS;
          const ey = CENTER.y + Math.sin(rad) * RADIUS;

          return (
            <motion.line
              key={`line-${i}`}
              x1={CENTER.x}
              y1={CENTER.y}
              x2={ex}
              y2={ey}
              stroke="var(--accent-navy)"
              strokeWidth="1.5"
              opacity="0.2"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{
                duration: 0.5,
                ease: EASE_OUT,
                delay: 1.0 + i * 0.15,
              }}
            />
          );
        })}

        {/* Traveling dots along lines */}
        {FORMATS.map((f, i) => {
          const rad = (f.angle - 90) * (Math.PI / 180);
          const ex = CENTER.x + Math.cos(rad) * RADIUS;
          const ey = CENTER.y + Math.sin(rad) * RADIUS;

          return (
            <motion.circle
              key={`travel-${i}`}
              r="2.5"
              fill="var(--accent-gold)"
              opacity="0.6"
              initial={{ cx: CENTER.x, cy: CENTER.y }}
              animate={{
                cx: [CENTER.x, ex, CENTER.x],
                cy: [CENTER.y, ey, CENTER.y],
              }}
              transition={{
                duration: 4 + i * 0.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 3.0 + i * 0.3,
              }}
            />
          );
        })}

        {/* Center hub */}
        <motion.g
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.4 }}
          style={{ transformOrigin: `${CENTER.x}px ${CENTER.y}px` }}
        >
          {/* Glow */}
          <circle
            cx={CENTER.x}
            cy={CENTER.y}
            r="48"
            fill="var(--accent-gold)"
            opacity="0.08"
          />
          <circle
            cx={CENTER.x}
            cy={CENTER.y}
            r="38"
            fill="var(--bg-card)"
            stroke="var(--accent-navy)"
            strokeWidth="2"
          />
          {/* Pickaxe icon simplified */}
          <g transform={`translate(${CENTER.x - 12}, ${CENTER.y - 12})`}>
            <line
              x1="12"
              y1="8"
              x2="12"
              y2="22"
              stroke="var(--accent-navy)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M5,10 Q8,6 12,8 Q16,6 19,10"
              stroke="var(--accent-navy)"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
            />
            <circle cx="12" cy="8" r="3" fill="var(--accent-gold)" />
          </g>
        </motion.g>

        {/* Center label */}
        <motion.text
          x={CENTER.x}
          y={CENTER.y + 55}
          textAnchor="middle"
          fontFamily="var(--font-mono)"
          fontSize="8"
          fontWeight="500"
          letterSpacing="0.12em"
          fill="var(--text-primary)"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.4 }}
        >
          MINECLOUD PORTAL
        </motion.text>

        {/* Format nodes */}
        {FORMATS.map((f, i) => {
          const rad = (f.angle - 90) * (Math.PI / 180);
          const nx = CENTER.x + Math.cos(rad) * RADIUS;
          const ny = CENTER.y + Math.sin(rad) * RADIUS;

          return (
            <motion.g
              key={`node-${i}`}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 0.4,
                ease: EASE_OUT,
                delay: 1.5 + i * 0.15,
              }}
              style={{ transformOrigin: `${nx}px ${ny}px` }}
            >
              {/* Node circle */}
              <circle
                cx={nx}
                cy={ny}
                r="24"
                fill="var(--bg-card)"
                stroke="var(--accent-navy)"
                strokeWidth="1.2"
              />
              {/* Icon inside circle */}
              <g transform={`translate(${nx - 10}, ${ny - 10}) scale(0.9)`}>
                <path
                  d={f.iconPath}
                  stroke="var(--accent-navy)"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </g>

              {/* Label below circle */}
              <text
                x={nx}
                y={ny + 34}
                textAnchor="middle"
                fontFamily="var(--font-display)"
                fontSize="10"
                fontWeight="500"
                fill="var(--text-primary)"
              >
                {f.label}
              </text>
              <text
                x={nx}
                y={ny + 45}
                textAnchor="middle"
                fontFamily="var(--font-body)"
                fontSize="7.5"
                fill="var(--text-secondary)"
              >
                {f.desc}
              </text>
            </motion.g>
          );
        })}
      </svg>
    </div>
  );
}
