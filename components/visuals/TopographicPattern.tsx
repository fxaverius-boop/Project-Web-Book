"use client";

import { motion } from "framer-motion";
import { fadeAt } from "@/lib/animations";

export default function TopographicPattern() {
  return (
    <motion.div
      className="absolute inset-0 z-0 pointer-events-none"
      {...fadeAt(300)}
    >
      <svg
        className="w-full h-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g
          stroke="var(--accent-navy)"
          strokeWidth="0.5"
          fill="none"
          opacity="0.04"
        >
          {/* Contour set 1 — sweeping curves */}
          <path d="M-100,200 Q200,180 400,220 T800,190 T1200,230 T1600,200" />
          <path d="M-100,250 Q250,230 450,270 T850,240 T1250,280 T1600,250" />
          <path d="M-100,300 Q180,310 380,290 T780,320 T1180,290 T1600,310" />
          <path d="M-100,350 Q220,340 420,360 T820,330 T1220,370 T1600,350" />

          {/* Contour set 2 — mid-page */}
          <path d="M-100,450 Q300,430 500,470 T900,440 T1300,480 T1600,450" />
          <path d="M-100,500 Q250,510 450,490 T850,520 T1250,490 T1600,510" />
          <path d="M-100,550 Q200,540 400,560 T800,530 T1200,570 T1600,550" />

          {/* Contour set 3 — lower */}
          <path d="M-100,650 Q300,630 500,670 T900,640 T1300,680 T1600,650" />
          <path d="M-100,700 Q250,710 450,690 T850,720 T1250,690 T1600,710" />
          <path d="M-100,750 Q200,740 400,760 T800,730 T1200,770 T1600,750" />

          {/* Closed contour — elevation detail */}
          <ellipse cx="700" cy="400" rx="120" ry="40" />
          <ellipse cx="700" cy="400" rx="80" ry="25" />
          <ellipse cx="700" cy="400" rx="40" ry="12" />
        </g>
      </svg>
    </motion.div>
  );
}
