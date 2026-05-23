"use client";

import { motion } from "framer-motion";
import { EASE_OUT } from "@/lib/animations";

interface NavigationDotsProps {
  total: number;
  current: number;
  onNavigate: (index: number) => void;
}

export default function NavigationDots({
  total,
  current,
  onNavigate,
}: NavigationDotsProps) {
  return (
    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex gap-3">
      {Array.from({ length: total }, (_, i) => (
        <motion.button
          key={i}
          onClick={() => onNavigate(i)}
          className="relative w-2.5 h-2.5 rounded-full cursor-pointer"
          style={{
            backgroundColor:
              i === current
                ? "var(--accent-navy)"
                : "var(--line-medium)",
          }}
          whileHover={{ scale: 1.3 }}
          transition={{ duration: 0.2, ease: EASE_OUT }}
          aria-label={`Go to slide ${i + 1}`}
        >
          {i === current && (
            <motion.div
              layoutId="active-dot"
              className="absolute inset-[-2px] rounded-full border border-navy/30"
              transition={{ duration: 0.4, ease: EASE_OUT }}
            />
          )}
        </motion.button>
      ))}
    </div>
  );
}
