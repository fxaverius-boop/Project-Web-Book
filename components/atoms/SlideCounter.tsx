"use client";

import { motion } from "framer-motion";
import { fadeAt } from "@/lib/animations";

interface SlideCounterProps {
  current: number;
  total: number;
}

export default function SlideCounter({ current, total }: SlideCounterProps) {
  const cur = String(current + 1).padStart(2, "0");
  const tot = String(total).padStart(2, "0");
  return (
    <motion.div
      className="absolute bottom-8 right-8 z-30 text-mono-label text-tertiary"
      {...fadeAt(600)}
    >
      {cur} / {tot}
    </motion.div>
  );
}
