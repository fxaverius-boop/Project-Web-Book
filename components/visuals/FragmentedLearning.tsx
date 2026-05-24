"use client";

import { motion } from "framer-motion";
import { EASE_OUT } from "@/lib/animations";

interface SourceIcon {
  label: string;
  x: number;
  y: number;
  color: string;
  icon: string;
}

const SOURCES: SourceIcon[] = [
  { label: "YouTube", x: 80, y: 40, color: "var(--accent-terracotta)", icon: "▶" },
  { label: "Telegram", x: 320, y: 55, color: "var(--accent-blue)", icon: "✈" },
  { label: "PDF", x: 50, y: 140, color: "var(--accent-navy)", icon: "📄" },
  { label: "Blog", x: 360, y: 150, color: "var(--accent-terracotta-soft)", icon: "¶" },
  { label: "Buku", x: 30, y: 240, color: "var(--accent-gold)", icon: "📚" },
  { label: "Forum", x: 380, y: 240, color: "var(--accent-navy-bright)", icon: "💬" },
  { label: "Folder", x: 70, y: 330, color: "var(--accent-blue-soft)", icon: "📁" },
  { label: "PPT", x: 340, y: 330, color: "var(--accent-terracotta)", icon: "▦" },
  { label: "Excel", x: 120, y: 380, color: "var(--accent-gold)", icon: "▤" },
  { label: "Video", x: 290, y: 380, color: "var(--accent-blue)", icon: "⏵" },
  { label: "Voice", x: 160, y: 30, color: "var(--accent-gold-bright)", icon: "🎙" },
  { label: "Social", x: 260, y: 400, color: "var(--accent-navy)", icon: "⊛" },
];

const FIGURE_CENTER = { x: 205, y: 220 };

function ConnectionLine({
  x,
  y,
  index,
}: {
  x: number;
  y: number;
  index: number;
}) {
  const incomplete = index % 3 === 0;
  const dashed = index % 4 === 1;

  const endX = incomplete
    ? FIGURE_CENTER.x + (x - FIGURE_CENTER.x) * 0.3
    : FIGURE_CENTER.x;
  const endY = incomplete
    ? FIGURE_CENTER.y + (y - FIGURE_CENTER.y) * 0.3
    : FIGURE_CENTER.y;

  return (
    <motion.line
      x1={x + 10}
      y1={y + 10}
      x2={endX}
      y2={endY}
      stroke="var(--accent-navy)"
      strokeWidth="0.8"
      strokeDasharray={dashed ? "4 4" : undefined}
      opacity={incomplete ? 0.15 : 0.1}
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{
        duration: 0.6,
        ease: EASE_OUT,
        delay: 2.8 + index * 0.08,
      }}
    />
  );
}

export default function FragmentedLearning() {
  return (
    <div className="w-full flex justify-center">
      <svg
        viewBox="0 0 410 440"
        className="w-full max-w-[420px] h-auto"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Static scatter pattern background */}
        <g opacity="0.04">
          {Array.from({ length: 40 }, (_, i) => (
            <circle
              key={`scatter-${i}`}
              cx={(i * 47 + 13) % 400 + 5}
              cy={(i * 31 + 7) % 430 + 5}
              r="1"
              fill="var(--accent-navy)"
            />
          ))}
        </g>

        {/* Connection lines (drawn before icons so they appear behind) */}
        {SOURCES.map((s, i) => (
          <ConnectionLine key={`line-${i}`} x={s.x} y={s.y} index={i} />
        ))}

        {/* Central student figure */}
        <motion.g
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: EASE_OUT, delay: 1.5 }}
          style={{ transformOrigin: `${FIGURE_CENTER.x}px ${FIGURE_CENTER.y}px` }}
        >
          {/* Head */}
          <circle
            cx={FIGURE_CENTER.x}
            cy={FIGURE_CENTER.y - 30}
            r="12"
            fill="none"
            stroke="var(--accent-navy)"
            strokeWidth="2"
          />
          {/* Question mark on head */}
          <text
            x={FIGURE_CENTER.x}
            y={FIGURE_CENTER.y - 26}
            textAnchor="middle"
            fontSize="12"
            fontFamily="var(--font-display)"
            fontWeight="500"
            fill="var(--accent-terracotta)"
          >
            ?
          </text>
          {/* Body */}
          <line
            x1={FIGURE_CENTER.x}
            y1={FIGURE_CENTER.y - 18}
            x2={FIGURE_CENTER.x}
            y2={FIGURE_CENTER.y + 15}
            stroke="var(--accent-navy)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* Arms — holding books */}
          <line
            x1={FIGURE_CENTER.x - 18}
            y1={FIGURE_CENTER.y - 2}
            x2={FIGURE_CENTER.x}
            y2={FIGURE_CENTER.y - 8}
            stroke="var(--accent-navy)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <line
            x1={FIGURE_CENTER.x + 18}
            y1={FIGURE_CENTER.y - 2}
            x2={FIGURE_CENTER.x}
            y2={FIGURE_CENTER.y - 8}
            stroke="var(--accent-navy)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* Book in left hand */}
          <rect
            x={FIGURE_CENTER.x - 24}
            y={FIGURE_CENTER.y - 8}
            width="8"
            height="10"
            fill="none"
            stroke="var(--accent-gold)"
            strokeWidth="1.5"
            rx="1"
          />
          {/* Book in right hand */}
          <rect
            x={FIGURE_CENTER.x + 16}
            y={FIGURE_CENTER.y - 8}
            width="8"
            height="10"
            fill="none"
            stroke="var(--accent-terracotta)"
            strokeWidth="1.5"
            rx="1"
          />
          {/* Legs */}
          <line
            x1={FIGURE_CENTER.x - 10}
            y1={FIGURE_CENTER.y + 30}
            x2={FIGURE_CENTER.x}
            y2={FIGURE_CENTER.y + 15}
            stroke="var(--accent-navy)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <line
            x1={FIGURE_CENTER.x + 10}
            y1={FIGURE_CENTER.y + 30}
            x2={FIGURE_CENTER.x}
            y2={FIGURE_CENTER.y + 15}
            stroke="var(--accent-navy)"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </motion.g>

        {/* Source icons scattered around */}
        {SOURCES.map((s, i) => {
          const randomDelay = 1.8 + ((i * 7 + 3) % 12) * 0.12;
          return (
            <motion.g
              key={i}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 0.4,
                ease: EASE_OUT,
                delay: randomDelay,
              }}
              style={{ transformOrigin: `${s.x + 10}px ${s.y + 10}px` }}
            >
              <rect
                x={s.x}
                y={s.y}
                width="20"
                height="20"
                rx="4"
                fill="var(--bg-card)"
                stroke={s.color}
                strokeWidth="1.2"
              />
              <text
                x={s.x + 10}
                y={s.y + 15}
                textAnchor="middle"
                fontSize="11"
                fill={s.color}
              >
                {s.icon}
              </text>
              <text
                x={s.x + 10}
                y={s.y + 32}
                textAnchor="middle"
                fontFamily="var(--font-mono)"
                fontSize="6.5"
                letterSpacing="0.05em"
                fill="var(--text-tertiary)"
              >
                {s.label.toUpperCase()}
              </text>
            </motion.g>
          );
        })}
      </svg>
    </div>
  );
}
