"use client";

import { motion } from "framer-motion";
import { EASE_OUT } from "@/lib/animations";

interface ProgressBarProps {
  current: number;
  total: number;
}

export default function ProgressBar({ current, total }: ProgressBarProps) {
  const progress = ((current + 1) / total) * 100;
  return (
    <div className="absolute top-0 left-0 right-0 z-40 h-[2px] bg-line-subtle">
      <motion.div
        className="h-full bg-gold"
        animate={{ width: `${progress}%` }}
        transition={{ duration: 0.6, ease: EASE_OUT }}
      />
    </div>
  );
}
