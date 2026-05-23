"use client";

import { motion } from "framer-motion";
import { EASE_OUT, fadeAt, revealAt } from "@/lib/animations";
import CoreSampleVisual from "@/components/visuals/CoreSampleVisual";
import MineCloudLogo from "@/components/atoms/MineCloudLogo";

export default function Slide1Cover() {
  return (
    <div className="slide paper-grain">
      {/* Top-left metadata */}
      <motion.div
        className="absolute top-8 left-8 z-20 text-mono-small text-navy"
        style={{ letterSpacing: "0.15em" }}
        {...fadeAt(200)}
      >
        MINECLOUD · A PARTNERSHIP PROPOSAL
      </motion.div>

      {/* Top-right logo */}
      <MineCloudLogo
        width={80}
        delay={400}
        className="absolute top-6 right-8 z-20"
      />

      {/* Main title block — left side, vertically centered */}
      <div className="absolute left-8 lg:left-32 top-1/2 -translate-y-1/2 z-10 w-[50%]">
        {/* "MineCloud" display title */}
        <div className="overflow-hidden">
          <motion.h1
            className="text-display text-navy whitespace-nowrap"
            style={{ fontSize: "clamp(64px, 9vw, 144px)" }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.6 }}
          >
            {"MineCloud".split("").map((char, i) => (
              <motion.span
                key={i}
                className="inline-block"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  ease: EASE_OUT,
                  delay: 0.6 + i * 0.05,
                }}
              >
                {char}
              </motion.span>
            ))}
          </motion.h1>
        </div>

        {/* Gold accent line */}
        <motion.div
          className="mt-6 mb-6 h-[2px] bg-gold origin-left"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.6, ease: EASE_OUT, delay: 1.0 }}
          style={{ width: 60 }}
        />

        {/* Tagline */}
        <motion.p
          className="text-subhead text-navy"
          style={{ fontSize: "clamp(20px, 2.5vw, 32px)" }}
          {...revealAt(1400)}
        >
          Portal{" "}
          <em className="text-gold not-italic font-medium">terpadu</em>{" "}
          belajar profesional
          <br />
          tambang Indonesia.
        </motion.p>
      </div>

      {/* Signature block — bottom left */}
      <motion.div
        className="absolute bottom-16 left-8 lg:left-32 z-10"
        {...revealAt(3700)}
      >
        <div className="text-mono-label text-gold mb-2">
          DIPRESENTASIKAN UNTUK
        </div>
        <div
          className="font-display text-navy font-medium"
          style={{ fontSize: "28px" }}
        >
          [Nama Senior]
        </div>

        <div className="mt-4" />

        <div className="text-mono-label text-gold mb-2">
          DIPRESENTASIKAN OLEH
        </div>
        <div
          className="font-display text-navy font-medium"
          style={{ fontSize: "24px" }}
        >
          Ir. Fransiscus Saferius, S.T.
        </div>
        <div className="text-mono-small text-tertiary mt-2">
          MEI 2026
        </div>
      </motion.div>

      {/* Right side hero — Core Sample */}
      <CoreSampleVisual />
    </div>
  );
}
