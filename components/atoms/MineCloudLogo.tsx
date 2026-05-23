"use client";

import { motion } from "framer-motion";
import { fadeAt } from "@/lib/animations";
import Image from "next/image";

interface MineCloudLogoProps {
  width?: number;
  delay?: number;
  className?: string;
}

export default function MineCloudLogo({
  width = 60,
  delay = 400,
  className = "",
}: MineCloudLogoProps) {
  return (
    <motion.div className={className} {...fadeAt(delay)}>
      {/* Swap src to /minecloud-logo.png when the real logo is provided */}
      <Image
        src="/minecloud-logo.svg"
        alt="MineCloud — Pustaka Digital Pertambangan Indonesia"
        width={width}
        height={width}
        className="object-contain"
        priority
      />
    </motion.div>
  );
}
