"use client";

import { motion } from "framer-motion";
import { fadeAt } from "@/lib/animations";

interface FigureLabelProps {
  slideIndex: number;
  topic: string;
}

export default function FigureLabel({ slideIndex, topic }: FigureLabelProps) {
  const num = String(slideIndex + 1).padStart(1, "0");
  return (
    <motion.div
      className="absolute top-8 left-8 z-30 text-mono-label text-tertiary"
      {...fadeAt(500)}
    >
      FIG. M.{num} — {topic}
    </motion.div>
  );
}
