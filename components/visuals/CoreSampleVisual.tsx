"use client";

import { motion } from "framer-motion";
import { EASE_OUT } from "@/lib/animations";

const STRATA = [
  { color: "#EDE5D3", label: "OVERBURDEN", showLabel: true },
  { color: "#E0D4BB", label: null, showLabel: false },
  { color: "#D8895A", label: "WEATHERED ZONE", showLabel: true },
  { color: "#C77B45", label: null, showLabel: false },
  { color: "#D4A04A", label: "ORE BODY", showLabel: true, isOre: true },
  { color: "#A8853E", label: null, showLabel: false },
  { color: "#5C4A3E", label: null, showLabel: false },
  { color: "#1E3A5F", label: "BEDROCK", showLabel: true },
];

const SAMPLE_WIDTH = 200;
const SAMPLE_X = 50;
const LAYER_HEIGHT = 75;
const TOTAL_HEIGHT = STRATA.length * LAYER_HEIGHT;

export default function CoreSampleVisual() {
  return (
    <div className="absolute right-[3%] top-[8%] bottom-[8%] w-[42%] flex items-center justify-center">
      <svg
        viewBox={`20 0 380 ${TOTAL_HEIGHT + 40}`}
        className="h-full w-full"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          {/* Dot texture pattern */}
          <pattern
            id="dots"
            x="0"
            y="0"
            width="8"
            height="8"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="2" cy="2" r="0.6" fill="rgba(0,0,0,0.08)" />
            <circle cx="6" cy="6" r="0.4" fill="rgba(0,0,0,0.05)" />
          </pattern>

          {/* Line texture pattern */}
          <pattern
            id="lines"
            x="0"
            y="0"
            width="12"
            height="4"
            patternUnits="userSpaceOnUse"
          >
            <line
              x1="0"
              y1="2"
              x2="12"
              y2="2"
              stroke="rgba(0,0,0,0.05)"
              strokeWidth="0.5"
            />
          </pattern>

          {/* Ore body glow filter */}
          <filter id="ore-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feFlood floodColor="#D4A04A" floodOpacity="0.4" result="color" />
            <feComposite in="color" in2="blur" operator="in" result="glow" />
            <feMerge>
              <feMergeNode in="glow" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Strata layers */}
        {STRATA.map((layer, i) => {
          const y = i * LAYER_HEIGHT + 20;
          const isOre = layer.isOre;

          return (
            <g key={i}>
              {/* Main layer rectangle */}
              <motion.rect
                x={SAMPLE_X}
                y={y}
                width={SAMPLE_WIDTH}
                height={LAYER_HEIGHT}
                fill={layer.color}
                filter={isOre ? "url(#ore-glow)" : undefined}
                className={isOre ? "animate-ore-glow" : ""}
                initial={{ scaleY: 0, opacity: 0 }}
                animate={{ scaleY: 1, opacity: 1 }}
                transition={{
                  duration: 0.5,
                  ease: EASE_OUT,
                  delay: 1.5 + i * 0.2,
                }}
                style={{ transformOrigin: `${SAMPLE_X + SAMPLE_WIDTH / 2}px ${y}px` }}
              />

              {/* Internal texture overlay */}
              <motion.rect
                x={SAMPLE_X}
                y={y}
                width={SAMPLE_WIDTH}
                height={LAYER_HEIGHT}
                fill={i % 2 === 0 ? "url(#dots)" : "url(#lines)"}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3, delay: 1.8 + i * 0.2 }}
              />

              {/* Horizontal contour lines extending right */}
              <motion.line
                x1={SAMPLE_X + SAMPLE_WIDTH}
                y1={y + LAYER_HEIGHT / 2}
                x2={SAMPLE_X + SAMPLE_WIDTH + 100}
                y2={y + LAYER_HEIGHT / 2}
                stroke={layer.color}
                strokeWidth="0.5"
                opacity="0.3"
                strokeDasharray="4 4"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{
                  duration: 0.6,
                  ease: EASE_OUT,
                  delay: 2.0 + i * 0.2,
                }}
              />

              {/* Labels for specific layers */}
              {layer.showLabel && layer.label && (
                <motion.g
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.5,
                    ease: EASE_OUT,
                    delay: 3.2 + i * 0.08,
                  }}
                >
                  {/* Connector line from layer to label */}
                  <line
                    x1={SAMPLE_X + SAMPLE_WIDTH + 10}
                    y1={y + LAYER_HEIGHT / 2}
                    x2={SAMPLE_X + SAMPLE_WIDTH + 30}
                    y2={y + LAYER_HEIGHT / 2}
                    stroke={isOre ? "var(--accent-gold)" : "var(--text-tertiary)"}
                    strokeWidth="1"
                  />
                  {/* Small diamond marker */}
                  <polygon
                    points={`
                      ${SAMPLE_X + SAMPLE_WIDTH + 30},${y + LAYER_HEIGHT / 2 - 3}
                      ${SAMPLE_X + SAMPLE_WIDTH + 33},${y + LAYER_HEIGHT / 2}
                      ${SAMPLE_X + SAMPLE_WIDTH + 30},${y + LAYER_HEIGHT / 2 + 3}
                      ${SAMPLE_X + SAMPLE_WIDTH + 27},${y + LAYER_HEIGHT / 2}
                    `}
                    fill={isOre ? "var(--accent-gold)" : "var(--text-tertiary)"}
                  />
                  {/* Label text */}
                  <text
                    x={SAMPLE_X + SAMPLE_WIDTH + 40}
                    y={y + LAYER_HEIGHT / 2 + 3.5}
                    fontFamily="var(--font-mono)"
                    fontSize="9"
                    fontWeight="500"
                    letterSpacing="0.1em"
                    fill={isOre ? "var(--accent-gold)" : "var(--text-tertiary)"}
                  >
                    {layer.label}
                  </text>
                </motion.g>
              )}
            </g>
          );
        })}

        {/* Thin vertical border lines on sample edges */}
        <motion.line
          x1={SAMPLE_X}
          y1={20}
          x2={SAMPLE_X}
          y2={TOTAL_HEIGHT + 20}
          stroke="var(--text-primary)"
          strokeWidth="0.5"
          opacity="0.2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1, ease: EASE_OUT, delay: 1.5 }}
        />
        <motion.line
          x1={SAMPLE_X + SAMPLE_WIDTH}
          y1={20}
          x2={SAMPLE_X + SAMPLE_WIDTH}
          y2={TOTAL_HEIGHT + 20}
          stroke="var(--text-primary)"
          strokeWidth="0.5"
          opacity="0.2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1, ease: EASE_OUT, delay: 1.5 }}
        />
      </svg>
    </div>
  );
}
